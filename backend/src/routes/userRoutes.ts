import { Router } from 'express';
import {
  getProfile,
  updateProfile,
  getDocuments,
  uploadDocument,
  deleteDocument,
  upload,
} from '../controllers/userController';
import { authenticate } from '../middleware/auth';
import { fileUploadLimiter } from '../middleware/security';
import { validate } from '../middleware/validation';
import { updateProfileSchema, uploadDocumentSchema } from '../validators/userValidators';

const router = Router();

// All routes require authentication
router.use(authenticate);

/**
 * @route   GET /api/v1/users/profile
 * @desc    Get user profile
 * @access  Private
 */
router.get('/profile', getProfile);

/**
 * @route   PUT /api/v1/users/profile
 * @desc    Update user profile
 * @access  Private
 */
router.put('/profile', validate(updateProfileSchema), updateProfile);

/**
 * @route   GET /api/v1/users/documents
 * @desc    Get user's verified documents
 * @access  Private
 */
router.get('/documents', getDocuments);

/**
 * @route   POST /api/v1/users/documents/upload
 * @desc    Upload document (DigiLocker equivalent)
 * @access  Private
 */
router.post('/documents/upload', fileUploadLimiter, upload.single('file'), validate(uploadDocumentSchema), uploadDocument);

/**
 * @route   DELETE /api/v1/users/documents/:id
 * @desc    Delete document
 * @access  Private
 */
router.delete('/documents/:id', deleteDocument);

export default router;

