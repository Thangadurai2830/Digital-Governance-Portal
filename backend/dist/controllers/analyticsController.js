"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getDropOffAnalysis = exports.getAnalyticsDashboard = exports.trackDropOff = exports.trackEvent = void 0;
const Analytics_1 = __importDefault(require("../models/Analytics"));
const uuid_1 = require("uuid");
/**
 * Track analytics event
 */
const trackEvent = async (req, res) => {
    try {
        const { eventType, eventName, path, properties, sessionId, } = req.body;
        // Get or create session ID
        const session = sessionId || (0, uuid_1.v4)();
        // Create analytics record
        await Analytics_1.default.create({
            eventType: eventType || 'event',
            eventName,
            userId: req.user?.userId,
            sessionId: session,
            path: path || req.path,
            referrer: req.get('referer'),
            userAgent: req.get('user-agent'),
            ipAddress: req.ip || req.socket.remoteAddress,
            properties: properties || {},
            timestamp: new Date(),
        });
        res.status(200).json({
            message: 'Event tracked successfully',
            data: { sessionId: session },
        });
    }
    catch (error) {
        console.error('Analytics tracking error:', error);
        // Don't fail the request if analytics fails
        res.status(200).json({
            message: 'Event tracking attempted',
        });
    }
};
exports.trackEvent = trackEvent;
/**
 * Track drop-off point
 */
const trackDropOff = async (req, res) => {
    try {
        const { step, serviceId, path, sessionId, } = req.body;
        await Analytics_1.default.create({
            eventType: 'drop_off',
            eventName: 'user_drop_off',
            userId: req.user?.userId,
            sessionId: sessionId || (0, uuid_1.v4)(),
            path: path || req.path,
            referrer: req.get('referer'),
            userAgent: req.get('user-agent'),
            ipAddress: req.ip || req.socket.remoteAddress,
            properties: {
                step,
                serviceId,
            },
            timestamp: new Date(),
        });
        res.status(200).json({
            message: 'Drop-off tracked successfully',
        });
    }
    catch (error) {
        console.error('Drop-off tracking error:', error);
        res.status(200).json({
            message: 'Drop-off tracking attempted',
        });
    }
};
exports.trackDropOff = trackDropOff;
/**
 * Get analytics dashboard data
 */
const getAnalyticsDashboard = async (req, res) => {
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
        const { startDate, endDate } = req.query;
        const dateFilter = {};
        if (startDate || endDate) {
            dateFilter.timestamp = {};
            if (startDate) {
                dateFilter.timestamp.$gte = new Date(startDate);
            }
            if (endDate) {
                dateFilter.timestamp.$lte = new Date(endDate);
            }
        }
        // Get statistics
        const [totalEvents, pageViews, dropOffs, conversions, topPages, topEvents, userJourney,] = await Promise.all([
            // Total events
            Analytics_1.default.countDocuments(dateFilter),
            // Page views
            Analytics_1.default.countDocuments({
                ...dateFilter,
                eventType: 'page_view',
            }),
            // Drop-offs
            Analytics_1.default.countDocuments({
                ...dateFilter,
                eventType: 'drop_off',
            }),
            // Conversions (application submissions)
            Analytics_1.default.countDocuments({
                ...dateFilter,
                eventName: 'application_submit',
            }),
            // Top pages
            Analytics_1.default.aggregate([
                { $match: { ...dateFilter, eventType: 'page_view' } },
                { $group: { _id: '$path', count: { $sum: 1 } } },
                { $sort: { count: -1 } },
                { $limit: 10 },
            ]),
            // Top events
            Analytics_1.default.aggregate([
                { $match: { ...dateFilter, eventType: 'event' } },
                { $group: { _id: '$eventName', count: { $sum: 1 } } },
                { $sort: { count: -1 } },
                { $limit: 10 },
            ]),
            // User journey (funnel)
            Analytics_1.default.aggregate([
                { $match: { ...dateFilter } },
                {
                    $group: {
                        _id: '$sessionId',
                        events: { $push: { event: '$eventName', path: '$path', timestamp: '$timestamp' } },
                    },
                },
                { $limit: 100 },
            ]),
        ]);
        res.json({
            message: 'Analytics dashboard data retrieved',
            data: {
                summary: {
                    totalEvents,
                    pageViews,
                    dropOffs,
                    conversions,
                    conversionRate: pageViews > 0 ? ((conversions / pageViews) * 100).toFixed(2) : 0,
                },
                topPages,
                topEvents,
                userJourney: userJourney.slice(0, 20), // Limit to 20 sessions
            },
        });
    }
    catch (error) {
        res.status(500).json({
            error: {
                code: 'ANALYTICS_ERROR',
                message: error instanceof Error ? error.message : 'Failed to retrieve analytics',
            },
        });
    }
};
exports.getAnalyticsDashboard = getAnalyticsDashboard;
/**
 * Get drop-off analysis
 */
const getDropOffAnalysis = async (req, res) => {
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
        const dropOffPoints = await Analytics_1.default.aggregate([
            {
                $match: {
                    eventType: 'drop_off',
                },
            },
            {
                $group: {
                    _id: '$properties.step',
                    count: { $sum: 1 },
                    services: { $addToSet: '$properties.serviceId' },
                },
            },
            {
                $sort: { count: -1 },
            },
        ]);
        res.json({
            message: 'Drop-off analysis retrieved',
            data: {
                dropOffPoints,
            },
        });
    }
    catch (error) {
        res.status(500).json({
            error: {
                code: 'ANALYTICS_ERROR',
                message: error instanceof Error ? error.message : 'Failed to retrieve drop-off analysis',
            },
        });
    }
};
exports.getDropOffAnalysis = getDropOffAnalysis;
//# sourceMappingURL=analyticsController.js.map