"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const serviceController_1 = require("../controllers/serviceController");
const router = (0, express_1.Router)();
/**
 * @route   GET /api/v1/services
 * @desc    Get all available services
 * @access  Public
 * @query   department - Filter by department
 * @query   search - Search by name or description
 */
router.get('/', serviceController_1.getAllServices);
/**
 * @route   GET /api/v1/services/:id
 * @desc    Get service details with requirements
 * @access  Public
 */
router.get('/:id', serviceController_1.getServiceById);
/**
 * @route   GET /api/v1/services/:id/application-form
 * @desc    Get dynamic application form schema
 * @access  Public
 */
router.get('/:id/application-form', serviceController_1.getApplicationFormSchema);
exports.default = router;
//# sourceMappingURL=serviceRoutes.js.map