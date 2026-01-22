import apiClient from './apiClient';

export interface OCRData {
  documentId: string;
  documentName: string;
  extractedData: {
    [key: string]: any;
  };
  note?: string;
}

export interface FormTemplate {
  templateId: string;
  name: string;
  serviceId: string;
  description: string;
  format: string;
  downloadUrl: string;
  size: string;
}

export const documentService = {
  /**
   * Initiate document verification
   */
  initiateVerification: async (documentId: string) => {
    const response = await apiClient.post('/documents/verify', { documentId });
    return response.data;
  },

  /**
   * Extract data from document using OCR
   */
  extractDocumentData: async (documentId: string): Promise<OCRData> => {
    const response = await apiClient.post('/documents/ocr', { documentId });
    return response.data.data;
  },

  /**
   * Get available form templates
   */
  getFormTemplates: async (serviceId?: string) => {
    const params: any = {};
    if (serviceId) params.serviceId = serviceId;

    const response = await apiClient.get('/documents/templates', { params });
    return response.data;
  },

  /**
   * Download form template
   */
  downloadTemplate: async (templateId: string) => {
    const response = await apiClient.get('/documents/templates/download', {
      params: { templateId },
      responseType: 'blob',
    });
    return response.data;
  },
};

