"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const documentController_1 = require("../controllers/documentController");
const auth_1 = require("../middleware/auth");
const router = (0, express_1.Router)();
// All routes require authentication
router.use(auth_1.authenticate);
/**
 * @route   POST /api/v1/documents/verify
 * @desc    Initiate document verification
 * @access  Private
 */
router.post('/verify', documentController_1.initiateVerification);
/**
 * @route   POST /api/v1/documents/ocr
 * @desc    Extract data from uploaded document using OCR
 * @access  Private
 */
router.post('/ocr', documentController_1.extractDocumentData);
/**
 * @route   GET /api/v1/documents/templates
 * @desc    Get available application form templates
 * @access  Private
 * @query   serviceId - Filter by service ID
 */
router.get('/templates', documentController_1.getFormTemplates);
/**
 * @route   GET /api/v1/documents/templates/download
 * @desc    Download application form template
 * @access  Private
 * @query   templateId - Template ID to download
 */
router.get('/templates/download', documentController_1.downloadTemplate);
exports.default = router;
//# sourceMappingURL=documentRoutes.js.map