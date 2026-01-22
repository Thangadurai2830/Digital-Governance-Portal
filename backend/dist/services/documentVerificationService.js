"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.verifyDocumentWithFallback = verifyDocumentWithFallback;
exports.extractOCRWithFallback = extractOCRWithFallback;
const circuitBreaker_1 = require("../utils/circuitBreaker");
const queueService_1 = require("./queueService");
const logger_1 = __importDefault(require("../config/logger"));
/**
 * Primary document verification service
 */
async function primaryVerifyDocument(documentId) {
    logger_1.default.info('Verifying document via primary service', { documentId });
    // In production, this would call actual verification service
    const response = await fetch(process.env.DOCUMENT_VERIFICATION_URL || '', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${process.env.DOCUMENT_VERIFICATION_KEY}`,
        },
        body: JSON.stringify({ documentId }),
    });
    if (!response.ok) {
        throw new Error(`Document verification error: ${response.statusText}`);
    }
    return await response.json();
}
/**
 * Fallback document verification (manual queue)
 */
async function fallbackVerifyDocument(documentId) {
    logger_1.default.warn('Using fallback document verification', { documentId });
    // Queue for manual verification
    await queueService_1.queueService.sendEmail('admin@example.gov.in', 'Document Verification Queued', 'document-verification-queued', { documentId });
    return {
        verified: false,
        status: 'queued',
        message: 'Document queued for manual verification',
    };
}
/**
 * Primary OCR service
 */
async function primaryOCRService(documentId) {
    logger_1.default.info('Extracting OCR data via primary service', { documentId });
    // In production, this would call actual OCR service
    const response = await fetch(process.env.OCR_SERVICE_URL || '', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${process.env.OCR_SERVICE_KEY}`,
        },
        body: JSON.stringify({ documentId }),
    });
    if (!response.ok) {
        throw new Error(`OCR service error: ${response.statusText}`);
    }
    return await response.json();
}
/**
 * Fallback OCR service (queue for processing)
 */
async function fallbackOCRService(documentId) {
    logger_1.default.warn('Using fallback OCR service', { documentId });
    // Queue for processing
    await queueService_1.queueService.processDocument(documentId, 'system');
    return {
        status: 'queued',
        message: 'Document queued for OCR processing',
    };
}
/**
 * Verify document with fallback
 */
async function verifyDocumentWithFallback(documentId) {
    return await (0, circuitBreaker_1.executeWithFallback)(() => primaryVerifyDocument(documentId), () => fallbackVerifyDocument(documentId), circuitBreaker_1.documentVerificationBreaker);
}
/**
 * Extract OCR data with fallback
 */
async function extractOCRWithFallback(documentId) {
    return await (0, circuitBreaker_1.executeWithFallback)(() => primaryOCRService(documentId), () => fallbackOCRService(documentId), circuitBreaker_1.ocrServiceBreaker);
}
//# sourceMappingURL=documentVerificationService.js.map