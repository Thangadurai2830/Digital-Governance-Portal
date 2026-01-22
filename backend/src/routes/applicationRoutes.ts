import { Router } from 'express';
import {
  createApplication,
  getUserApplications,
  getApplicationById,
  submitApplication,
  attachDocuments,
  getApplicationStatus,
  initiatePayment,
} from '../controllers/applicationController';
import { authenticate } from '../middleware/auth';
import { validate } from '../middleware/validation';
import { createApplicationSchema, attachDocumentsSchema, initiatePaymentSchema } from '../validators/applicationValidators';

const router = Router();

// All routes require authentication
router.use(authenticate);

/**
 * @route   POST /api/v1/applications/create
 * @desc    Create a new application
 * @access  Private
 */
router.post('/create', validate(createApplicationSchema), createApplication);

/**
 * @route   GET /api/v1/applications
 * @desc    Get user's applications
 * @access  Private
 * @query   status - Filter by status
 * @query   serviceType - Filter by service type
 */
router.get('/', getUserApplications);

/**
 * @route   GET /api/v1/applications/:id
 * @desc    Get application details
 * @access  Private
 */
router.get('/:id', getApplicationById);

/**
 * @route   PUT /api/v1/applications/:id/submit
 * @desc    Submit application for processing
 * @access  Private
 */
router.put('/:id/submit', submitApplication);

/**
 * @route   POST /api/v1/applications/:id/documents
 * @desc    Attach documents to application
 * @access  Private
 */
router.post('/:id/documents', validate(attachDocumentsSchema), attachDocuments);

/**
 * @route   GET /api/v1/applications/:id/status
 * @desc    Get application status and tracking info
 * @access  Private
 */
router.get('/:id/status', getApplicationStatus);

/**
 * @route   POST /api/v1/applications/:id/pay
 * @desc    Initiate payment for application
 * @access  Private
 */
router.post('/:id/pay', validate(initiatePaymentSchema), initiatePayment);

export default router;

