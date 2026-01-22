"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteDocument = exports.uploadDocument = exports.getDocuments = exports.updateProfile = exports.getProfile = exports.upload = void 0;
const User_1 = __importDefault(require("../models/User"));
const Document_1 = __importDefault(require("../models/Document"));
const auditService_1 = require("../services/auditService");
const multer_1 = __importDefault(require("multer"));
const path_1 = __importDefault(require("path"));
const fs_1 = __importDefault(require("fs"));
// Configure multer for file uploads
const storage = multer_1.default.diskStorage({
    destination: (_req, _file, cb) => {
        const uploadDir = 'uploads/documents';
        if (!fs_1.default.existsSync(uploadDir)) {
            fs_1.default.mkdirSync(uploadDir, { recursive: true });
        }
        cb(null, uploadDir);
    },
    filename: (_req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
        cb(null, file.fieldname + '-' + uniqueSuffix + path_1.default.extname(file.originalname));
    },
});
const fileFilter = (_req, file, cb) => {
    // Allow PDF and images
    const allowedTypes = /jpeg|jpg|png|pdf/;
    const extname = allowedTypes.test(path_1.default.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);
    if (mimetype && extname) {
        return cb(null, true);
    }
    else {
        cb(new Error('Only PDF and image files are allowed'));
    }
};
exports.upload = (0, multer_1.default)({
    storage,
    limits: {
        fileSize: 5 * 1024 * 1024, // 5MB
    },
    fileFilter,
});
/**
 * Get user profile
 */
const getProfile = async (req, res) => {
    try {
        if (!req.user) {
            res.status(401).json({
                error: {
                    code: 'UNAUTHORIZED',
                    message: 'Authentication required.',
                },
            });
            return;
        }
        const user = await User_1.default.findById(req.user.userId);
        if (!user) {
            res.status(404).json({
                error: {
                    code: 'USER_NOT_FOUND',
                    message: 'User not found.',
                },
            });
            return;
        }
        // Remove sensitive data
        const userResponse = user.toObject();
        delete userResponse.password;
        delete userResponse.refreshToken;
        res.json({
            message: 'Profile retrieved successfully',
            data: {
                user: userResponse,
            },
        });
    }
    catch (error) {
        res.status(500).json({
            error: {
                code: 'PROFILE_ERROR',
                message: error instanceof Error ? error.message : 'Failed to retrieve profile.',
            },
        });
    }
};
exports.getProfile = getProfile;
/**
 * Update user profile
 */
const updateProfile = async (req, res) => {
    try {
        if (!req.user) {
            res.status(401).json({
                error: {
                    code: 'UNAUTHORIZED',
                    message: 'Authentication required.',
                },
            });
            return;
        }
        const user = await User_1.default.findById(req.user.userId);
        if (!user) {
            res.status(404).json({
                error: {
                    code: 'USER_NOT_FOUND',
                    message: 'User not found.',
                },
            });
            return;
        }
        const { profile } = req.body;
        // Update profile fields
        if (profile) {
            if (profile.firstName)
                user.profile.firstName = profile.firstName;
            if (profile.lastName)
                user.profile.lastName = profile.lastName;
            if (profile.phone)
                user.profile.phone = profile.phone;
            if (profile.address) {
                if (profile.address.street)
                    user.profile.address.street = profile.address.street;
                if (profile.address.city)
                    user.profile.address.city = profile.address.city;
                if (profile.address.state)
                    user.profile.address.state = profile.address.state;
                if (profile.address.pincode)
                    user.profile.address.pincode = profile.address.pincode;
                if (profile.address.country)
                    user.profile.address.country = profile.address.country;
            }
        }
        await user.save();
        // Remove sensitive data
        const userResponse = user.toObject();
        delete userResponse.password;
        delete userResponse.refreshToken;
        res.json({
            message: 'Profile updated successfully',
            data: {
                user: userResponse,
            },
        });
    }
    catch (error) {
        res.status(500).json({
            error: {
                code: 'UPDATE_PROFILE_ERROR',
                message: error instanceof Error ? error.message : 'Failed to update profile.',
            },
        });
    }
};
exports.updateProfile = updateProfile;
/**
 * Get user's verified documents
 */
const getDocuments = async (req, res) => {
    try {
        if (!req.user) {
            res.status(401).json({
                error: {
                    code: 'UNAUTHORIZED',
                    message: 'Authentication required.',
                },
            });
            return;
        }
        const documents = await Document_1.default.find({
            uploadedBy: req.user.userId,
        }).sort({ createdAt: -1 });
        res.json({
            message: 'Documents retrieved successfully',
            data: {
                documents,
                count: documents.length,
            },
        });
    }
    catch (error) {
        res.status(500).json({
            error: {
                code: 'DOCUMENTS_ERROR',
                message: error instanceof Error ? error.message : 'Failed to retrieve documents.',
            },
        });
    }
};
exports.getDocuments = getDocuments;
/**
 * Upload document
 */
const uploadDocument = async (req, res) => {
    try {
        if (!req.user) {
            res.status(401).json({
                error: {
                    code: 'UNAUTHORIZED',
                    message: 'Authentication required.',
                },
            });
            return;
        }
        if (!req.file) {
            res.status(400).json({
                error: {
                    code: 'VALIDATION_ERROR',
                    message: 'No file uploaded.',
                },
            });
            return;
        }
        const { name, issuer } = req.body;
        if (!name || !issuer) {
            res.status(400).json({
                error: {
                    code: 'VALIDATION_ERROR',
                    message: 'Document name and issuer are required.',
                },
            });
            return;
        }
        // Determine document type
        const fileExtension = path_1.default.extname(req.file.originalname).toLowerCase();
        const type = fileExtension === '.pdf' ? 'pdf' : 'image';
        // Create document record
        const document = new Document_1.default({
            name,
            type,
            issuer,
            uploadedBy: req.user.userId,
            fileUrl: `/uploads/documents/${req.file.filename}`,
            fileSize: req.file.size,
            mimeType: req.file.mimetype,
            verified: false,
        });
        await document.save();
        // Log file upload
        await auditService_1.auditService.logFileUpload(req, req.user.userId, document._id.toString(), req.file.originalname, req.file.size);
        res.status(201).json({
            message: 'Document uploaded successfully',
            data: {
                document,
            },
        });
    }
    catch (error) {
        res.status(500).json({
            error: {
                code: 'UPLOAD_ERROR',
                message: error instanceof Error ? error.message : 'Failed to upload document.',
            },
        });
    }
};
exports.uploadDocument = uploadDocument;
/**
 * Delete document
 */
const deleteDocument = async (req, res) => {
    try {
        if (!req.user) {
            res.status(401).json({
                error: {
                    code: 'UNAUTHORIZED',
                    message: 'Authentication required.',
                },
            });
            return;
        }
        const { id } = req.params;
        const document = await Document_1.default.findById(id);
        if (!document) {
            res.status(404).json({
                error: {
                    code: 'DOCUMENT_NOT_FOUND',
                    message: 'Document not found.',
                },
            });
            return;
        }
        // Check if user owns the document
        if (document.uploadedBy.toString() !== req.user.userId) {
            res.status(403).json({
                error: {
                    code: 'FORBIDDEN',
                    message: 'You do not have permission to delete this document.',
                },
            });
            return;
        }
        // Delete file from filesystem
        if (document.fileUrl) {
            const filePath = path_1.default.join(process.cwd(), document.fileUrl);
            if (fs_1.default.existsSync(filePath)) {
                fs_1.default.unlinkSync(filePath);
            }
        }
        // Delete document record
        await Document_1.default.findByIdAndDelete(id);
        res.json({
            message: 'Document deleted successfully',
        });
    }
    catch (error) {
        res.status(500).json({
            error: {
                code: 'DELETE_ERROR',
                message: error instanceof Error ? error.message : 'Failed to delete document.',
            },
        });
    }
};
exports.deleteDocument = deleteDocument;
//# sourceMappingURL=userController.js.map