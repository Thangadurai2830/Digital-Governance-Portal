import { documentVerificationBreaker, ocrServiceBreaker, executeWithFallback } from '../utils/circuitBreaker';
import { queueService } from './queueService';
import logger from '../config/logger';

/**
 * Primary document verification service
 */
async function primaryVerifyDocument(documentId: string): Promise<any> {
  logger.info('Verifying document via primary service', { documentId });
  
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
async function fallbackVerifyDocument(documentId: string): Promise<any> {
  logger.warn('Using fallback document verification', { documentId });
  
  // Queue for manual verification
  await queueService.sendEmail(
    'admin@example.gov.in',
    'Document Verification Queued',
    'document-verification-queued',
    { documentId }
  );

  return {
    verified: false,
    status: 'queued',
    message: 'Document queued for manual verification',
  };
}

/**
 * Primary OCR service
 */
async function primaryOCRService(documentId: string): Promise<any> {
  logger.info('Extracting OCR data via primary service', { documentId });
  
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
async function fallbackOCRService(documentId: string): Promise<any> {
  logger.warn('Using fallback OCR service', { documentId });
  
  // Queue for processing
  await queueService.processDocument(documentId, 'system');

  return {
    status: 'queued',
    message: 'Document queued for OCR processing',
  };
}

/**
 * Verify document with fallback
 */
export async function verifyDocumentWithFallback(documentId: string): Promise<any> {
  return await executeWithFallback(
    () => primaryVerifyDocument(documentId),
    () => fallbackVerifyDocument(documentId),
    documentVerificationBreaker
  );
}

/**
 * Extract OCR data with fallback
 */
export async function extractOCRWithFallback(documentId: string): Promise<any> {
  return await executeWithFallback(
    () => primaryOCRService(documentId),
    () => fallbackOCRService(documentId),
    ocrServiceBreaker
  );
}

