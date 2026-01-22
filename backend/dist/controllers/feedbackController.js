"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getFeedbackStats = exports.updateFeedbackStatus = exports.getAllFeedback = exports.getUserFeedback = exports.submitFeedback = void 0;
const Feedback_1 = __importDefault(require("../models/Feedback"));
const auditService_1 = require("../services/auditService");
/**
 * Submit feedback
 */
const submitFeedback = async (req, res) => {
    try {
        const { type, category, title, description, rating, page, } = req.body;
        // Validate required fields
        if (!type || !category || !title || !description) {
            res.status(400).json({
                error: {
                    code: 'VALIDATION_ERROR',
                    message: 'Type, category, title, and description are required',
                },
            });
            return;
        }
        // Create feedback
        const feedback = await Feedback_1.default.create({
            userId: req.user?.userId,
            type,
            category,
            title,
            description,
            rating,
            page: page || req.path,
            userAgent: req.get('user-agent'),
            ipAddress: req.ip || req.socket.remoteAddress,
            status: 'new',
        });
        // Log feedback submission
        if (req.user) {
            await auditService_1.auditService.logSensitiveOperation(req, req.user.userId, 'FEEDBACK_SUBMIT', 'FEEDBACK', feedback._id.toString(), { type, category });
        }
        res.status(201).json({
            message: 'Feedback submitted successfully',
            data: {
                feedback: {
                    id: feedback._id,
                    status: feedback.status,
                },
            },
        });
    }
    catch (error) {
        res.status(500).json({
            error: {
                code: 'FEEDBACK_ERROR',
                message: error instanceof Error ? error.message : 'Failed to submit feedback',
            },
        });
    }
};
exports.submitFeedback = submitFeedback;
/**
 * Get user's feedback
 */
const getUserFeedback = async (req, res) => {
    try {
        if (!req.user) {
            res.status(401).json({
                error: {
                    code: 'UNAUTHORIZED',
                    message: 'Authentication required',
                },
            });
            return;
        }
        const feedback = await Feedback_1.default.find({
            userId: req.user.userId,
        })
            .sort({ createdAt: -1 })
            .limit(50);
        res.json({
            message: 'Feedback retrieved successfully',
            data: {
                feedback,
                count: feedback.length,
            },
        });
    }
    catch (error) {
        res.status(500).json({
            error: {
                code: 'FEEDBACK_ERROR',
                message: error instanceof Error ? error.message : 'Failed to retrieve feedback',
            },
        });
    }
};
exports.getUserFeedback = getUserFeedback;
/**
 * Get all feedback (Admin only)
 */
const getAllFeedback = async (req, res) => {
    try {
        if (!req.user || req.user.role !== 'admin') {
            res.status(403).json({
                error: {
                    code: 'FORBIDDEN',
                    message: 'Admin access required',
                },
            });
            return;
        }
        const { type, category, status, page = 1, limit = 50 } = req.query;
        const query = {};
        if (type)
            query.type = type;
        if (category)
            query.category = category;
        if (status)
            query.status = status;
        const skip = (Number(page) - 1) * Number(limit);
        const [feedback, total] = await Promise.all([
            Feedback_1.default.find(query)
                .sort({ createdAt: -1 })
                .skip(skip)
                .limit(Number(limit))
                .populate('userId', 'email citizenId')
                .populate('assignedTo', 'email'),
            Feedback_1.default.countDocuments(query),
        ]);
        res.json({
            message: 'Feedback retrieved successfully',
            data: {
                feedback,
                pagination: {
                    page: Number(page),
                    limit: Number(limit),
                    total,
                    pages: Math.ceil(total / Number(limit)),
                },
            },
        });
    }
    catch (error) {
        res.status(500).json({
            error: {
                code: 'FEEDBACK_ERROR',
                message: error instanceof Error ? error.message : 'Failed to retrieve feedback',
            },
        });
    }
};
exports.getAllFeedback = getAllFeedback;
/**
 * Update feedback status (Admin only)
 */
const updateFeedbackStatus = async (req, res) => {
    try {
        if (!req.user || req.user.role !== 'admin') {
            res.status(403).json({
                error: {
                    code: 'FORBIDDEN',
                    message: 'Admin access required',
                },
            });
            return;
        }
        const { id } = req.params;
        const { status, priority, assignedTo, resolution } = req.body;
        const feedback = await Feedback_1.default.findById(id);
        if (!feedback) {
            res.status(404).json({
                error: {
                    code: 'FEEDBACK_NOT_FOUND',
                    message: 'Feedback not found',
                },
            });
            return;
        }
        if (status)
            feedback.status = status;
        if (priority)
            feedback.priority = priority;
        if (assignedTo)
            feedback.assignedTo = assignedTo;
        if (resolution)
            feedback.resolution = resolution;
        await feedback.save();
        // Log status update
        await auditService_1.auditService.logSensitiveOperation(req, req.user.userId, 'FEEDBACK_UPDATE', 'FEEDBACK', id, { status, priority });
        res.json({
            message: 'Feedback updated successfully',
            data: {
                feedback,
            },
        });
    }
    catch (error) {
        res.status(500).json({
            error: {
                code: 'FEEDBACK_ERROR',
                message: error instanceof Error ? error.message : 'Failed to update feedback',
            },
        });
    }
};
exports.updateFeedbackStatus = updateFeedbackStatus;
/**
 * Get feedback statistics
 */
const getFeedbackStats = async (req, res) => {
    try {
        if (!req.user || req.user.role !== 'admin') {
            res.status(403).json({
                error: {
                    code: 'FORBIDDEN',
                    message: 'Admin access required',
                },
            });
            return;
        }
        const stats = await Feedback_1.default.aggregate([
            {
                $group: {
                    _id: null,
                    total: { $sum: 1 },
                    byType: {
                        $push: '$type',
                    },
                    byCategory: {
                        $push: '$category',
                    },
                    byStatus: {
                        $push: '$status',
                    },
                    avgRating: {
                        $avg: '$rating',
                    },
                },
            },
        ]);
        // Process statistics
        const typeCounts = {};
        const categoryCounts = {};
        const statusCounts = {};
        if (stats.length > 0) {
            stats[0].byType.forEach((type) => {
                typeCounts[type] = (typeCounts[type] || 0) + 1;
            });
            stats[0].byCategory.forEach((category) => {
                categoryCounts[category] = (categoryCounts[category] || 0) + 1;
            });
            stats[0].byStatus.forEach((status) => {
                statusCounts[status] = (statusCounts[status] || 0) + 1;
            });
        }
        res.json({
            message: 'Feedback statistics retrieved',
            data: {
                total: stats[0]?.total || 0,
                averageRating: stats[0]?.avgRating ? Math.round(stats[0].avgRating * 10) / 10 : 0,
                byType: typeCounts,
                byCategory: categoryCounts,
                byStatus: statusCounts,
            },
        });
    }
    catch (error) {
        res.status(500).json({
            error: {
                code: 'FEEDBACK_ERROR',
                message: error instanceof Error ? error.message : 'Failed to retrieve statistics',
            },
        });
    }
};
exports.getFeedbackStats = getFeedbackStats;
//# sourceMappingURL=feedbackController.js.map