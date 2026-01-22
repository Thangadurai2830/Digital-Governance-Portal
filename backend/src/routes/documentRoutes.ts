import { Router } from 'express';
import {
  initiateVerification,
  extractDocumentData,
  getFormTemplates,
  downloadTemplate,
} from '../controllers/documentController';
import { authenticate } from '../middleware/auth';

const router = Router();

// All routes require authentication
router.use(authenticate);

/**
 * @route   POST /api/v1/documents/verify
 * @desc    Initiate document verification
 * @access  Private
 */
router.post('/verify', initiateVerification);

/**
 * @route   POST /api/v1/documents/ocr
 * @desc    Extract data from uploaded document using OCR
 * @access  Private
 */
router.post('/ocr', extractDocumentData);

/**
 * @route   GET /api/v1/documents/templates
 * @desc    Get available application form templates
 * @access  Private
 * @query   serviceId - Filter by service ID
 */
router.get('/templates', getFormTemplates);

/**
 * @route   GET /api/v1/documents/templates/download
 * @desc    Download application form template
 * @access  Private
 * @query   templateId - Template ID to download
 */
router.get('/templates/download', downloadTemplate);

export default router;

