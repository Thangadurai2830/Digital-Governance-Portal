"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const userController_1 = require("../controllers/userController");
const auth_1 = require("../middleware/auth");
const security_1 = require("../middleware/security");
const validation_1 = require("../middleware/validation");
const userValidators_1 = require("../validators/userValidators");
const router = (0, express_1.Router)();
// All routes require authentication
router.use(auth_1.authenticate);
/**
 * @route   GET /api/v1/users/profile
 * @desc    Get user profile
 * @access  Private
 */
router.get('/profile', userController_1.getProfile);
/**
 * @route   PUT /api/v1/users/profile
 * @desc    Update user profile
 * @access  Private
 */
router.put('/profile', (0, validation_1.validate)(userValidators_1.updateProfileSchema), userController_1.updateProfile);
/**
 * @route   GET /api/v1/users/documents
 * @desc    Get user's verified documents
 * @access  Private
 */
router.get('/documents', userController_1.getDocuments);
/**
 * @route   POST /api/v1/users/documents/upload
 * @desc    Upload document (DigiLocker equivalent)
 * @access  Private
 */
router.post('/documents/upload', security_1.fileUploadLimiter, userController_1.upload.single('file'), (0, validation_1.validate)(userValidators_1.uploadDocumentSchema), userController_1.uploadDocument);
/**
 * @route   DELETE /api/v1/users/documents/:id
 * @desc    Delete document
 * @access  Private
 */
router.delete('/documents/:id', userController_1.deleteDocument);
exports.default = router;
//# sourceMappingURL=userRoutes.js.map