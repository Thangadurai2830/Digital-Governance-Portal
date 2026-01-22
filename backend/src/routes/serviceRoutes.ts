import { Router } from 'express';
import {
  getAllServices,
  getServiceById,
  getApplicationFormSchema,
} from '../controllers/serviceController';

const router = Router();

/**
 * @route   GET /api/v1/services
 * @desc    Get all available services
 * @access  Public
 * @query   department - Filter by department
 * @query   search - Search by name or description
 */
router.get('/', getAllServices);

/**
 * @route   GET /api/v1/services/:id
 * @desc    Get service details with requirements
 * @access  Public
 */
router.get('/:id', getServiceById);

/**
 * @route   GET /api/v1/services/:id/application-form
 * @desc    Get dynamic application form schema
 * @access  Public
 */
router.get('/:id/application-form', getApplicationFormSchema);

export default router;

