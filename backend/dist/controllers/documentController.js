"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.downloadTemplate = exports.getFormTemplates = exports.extractDocumentData = exports.initiateVerification = void 0;
const Document_1 = __importDefault(require("../models/Document"));
const path_1 = __importDefault(require("path"));
const fs_1 = __importDefault(require("fs"));
/**
 * Initiate document verification
 */
const initiateVerification = async (req, res) => {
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
        const { documentId } = req.body;
        if (!documentId) {
            res.status(400).json({
                error: {
                    code: 'VALIDATION_ERROR',
                    message: 'Document ID is required.',
                },
            });
            return;
        }
        const document = await Document_1.default.findById(documentId);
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
                    message: 'You do not have permission to verify this document.',
                },
            });
            return;
        }
        // In a real system, this would trigger an automated verification process
        // For now, we'll just mark it as pending verification
        // The actual verification would be done by department officers or automated systems
        res.json({
            message: 'Document verification initiated successfully',
            data: {
                documentId: document.docId,
                status: 'pending_verification',
                message: 'Your document has been submitted for verification. You will be notified once verification is complete.',
            },
        });
    }
    catch (error) {
        res.status(500).json({
            error: {
                code: 'VERIFICATION_ERROR',
                message: error instanceof Error ? error.message : 'Failed to initiate verification.',
            },
        });
    }
};
exports.initiateVerification = initiateVerification;
/**
 * Extract data from uploaded document using OCR (basic structure)
 * Note: In production, integrate with actual OCR service like Tesseract, Google Vision API, etc.
 */
const extractDocumentData = async (req, res) => {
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
        const { documentId } = req.body;
        if (!documentId) {
            res.status(400).json({
                error: {
                    code: 'VALIDATION_ERROR',
                    message: 'Document ID is required.',
                },
            });
            return;
        }
        const document = await Document_1.default.findById(documentId);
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
                    message: 'You do not have permission to process this document.',
                },
            });
            return;
        }
        // Basic OCR structure - in production, integrate with actual OCR service
        // This is a placeholder that returns structured data based on document type
        let extractedData = {};
        switch (document.name) {
            case 'aadhaar_card':
                extractedData = {
                    aadhaarNumber: 'Extracted from OCR',
                    name: 'Extracted from OCR',
                    dateOfBirth: 'Extracted from OCR',
                    address: 'Extracted from OCR',
                };
                break;
            case 'pan_card':
                extractedData = {
                    panNumber: 'Extracted from OCR',
                    name: 'Extracted from OCR',
                    dateOfBirth: 'Extracted from OCR',
                    fatherName: 'Extracted from OCR',
                };
                break;
            case 'passport':
                extractedData = {
                    passportNumber: 'Extracted from OCR',
                    name: 'Extracted from OCR',
                    dateOfBirth: 'Extracted from OCR',
                    nationality: 'Extracted from OCR',
                    expiryDate: 'Extracted from OCR',
                };
                break;
            case 'driving_license':
                extractedData = {
                    licenseNumber: 'Extracted from OCR',
                    name: 'Extracted from OCR',
                    dateOfBirth: 'Extracted from OCR',
                    validity: 'Extracted from OCR',
                };
                break;
            default:
                extractedData = {
                    message: 'OCR extraction not available for this document type',
                };
        }
        // In production, store extracted data in document metadata
        if (!document.metadata) {
            document.metadata = {};
        }
        document.metadata.ocrData = extractedData;
        document.metadata.ocrExtractedAt = new Date();
        await document.save();
        res.json({
            message: 'Document data extracted successfully',
            data: {
                documentId: document.docId,
                documentName: document.name,
                extractedData,
                note: 'This is a placeholder. In production, actual OCR service would extract real data.',
            },
        });
    }
    catch (error) {
        res.status(500).json({
            error: {
                code: 'OCR_ERROR',
                message: error instanceof Error ? error.message : 'Failed to extract document data.',
            },
        });
    }
};
exports.extractDocumentData = extractDocumentData;
/**
 * Get application form templates
 */
const getFormTemplates = async (req, res) => {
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
        const { serviceId } = req.query;
        // In production, these would be actual PDF templates stored in the system
        // For now, return template information
        const templates = [
            {
                templateId: 'TEMP-001',
                name: 'Building Permit Application Form',
                serviceId: serviceId || 'all',
                description: 'Standard application form for building permits',
                format: 'PDF',
                downloadUrl: `/api/v1/documents/templates/download?templateId=TEMP-001`,
                size: '245 KB',
            },
            {
                templateId: 'TEMP-002',
                name: 'Trade License Application Form',
                serviceId: serviceId || 'all',
                description: 'Standard application form for trade licenses',
                format: 'PDF',
                downloadUrl: `/api/v1/documents/templates/download?templateId=TEMP-002`,
                size: '198 KB',
            },
            {
                templateId: 'TEMP-003',
                name: 'Vehicle Registration Form',
                serviceId: serviceId || 'all',
                description: 'Standard application form for vehicle registration',
                format: 'PDF',
                downloadUrl: `/api/v1/documents/templates/download?templateId=TEMP-003`,
                size: '312 KB',
            },
        ];
        res.json({
            message: 'Form templates retrieved successfully',
            data: {
                templates,
                count: templates.length,
            },
        });
    }
    catch (error) {
        res.status(500).json({
            error: {
                code: 'TEMPLATES_ERROR',
                message: error instanceof Error ? error.message : 'Failed to retrieve templates.',
            },
        });
    }
};
exports.getFormTemplates = getFormTemplates;
/**
 * Download application form template
 */
const downloadTemplate = async (req, res) => {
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
        const { templateId } = req.query;
        if (!templateId) {
            res.status(400).json({
                error: {
                    code: 'VALIDATION_ERROR',
                    message: 'Template ID is required.',
                },
            });
            return;
        }
        // In production, templates would be stored in a templates directory
        // For now, return a placeholder response
        const templateDir = path_1.default.join(__dirname, '../../templates');
        const templatePath = path_1.default.join(templateDir, `${templateId}.pdf`);
        // Check if template exists
        if (!fs_1.default.existsSync(templatePath)) {
            res.status(404).json({
                error: {
                    code: 'TEMPLATE_NOT_FOUND',
                    message: 'Template not found.',
                    note: 'In production, templates would be stored and served from the server.',
                },
            });
            return;
        }
        // Send file
        res.download(templatePath, (err) => {
            if (err) {
                res.status(500).json({
                    error: {
                        code: 'DOWNLOAD_ERROR',
                        message: 'Failed to download template.',
                    },
                });
            }
        });
    }
    catch (error) {
        res.status(500).json({
            error: {
                code: 'DOWNLOAD_ERROR',
                message: error instanceof Error ? error.message : 'Failed to download template.',
            },
        });
    }
};
exports.downloadTemplate = downloadTemplate;
//# sourceMappingURL=documentController.js.map