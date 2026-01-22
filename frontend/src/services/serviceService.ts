import apiClient from './apiClient';

export interface Service {
  _id: string;
  serviceId: string;
  name: string;
  department: string;
  description?: string;
  requiredDocuments: Array<{
    docName: string;
    mandatory: boolean;
    description?: string;
  }>;
  workflowSteps: Array<{
    stepName: string;
    department: string;
    order: number;
    estimatedDays: number;
    requiredDocuments?: string[];
    autoApprove?: boolean;
  }>;
  fees: {
    amount: number;
    currency: string;
  };
  timeline: {
    estimatedDays: number;
    maxDays: number;
  };
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface FormSchema {
  serviceId: string;
  serviceName: string;
  department: string;
  fields: Array<{
    name: string;
    label: string;
    type: string;
    required: boolean;
    readOnly?: boolean;
    description?: string;
    value?: string;
    placeholder?: string;
    options?: Array<{ value: string; label: string }>;
    validation?: {
      pattern?: string;
      min?: number;
      max?: number;
    };
    documents?: Array<{
      name: string;
      label: string;
      mandatory: boolean;
      description?: string;
    }>;
  }>;
  workflow: Array<{
    stepName: string;
    department: string;
    order: number;
    estimatedDays: number;
    requiredDocuments: string[];
  }>;
  fees: {
    amount: number;
    currency: string;
  };
  timeline: {
    estimatedDays: number;
    maxDays: number;
  };
  validation: {
    requiredDocuments: string[];
    optionalDocuments: string[];
  };
}

export const serviceService = {
  /**
   * Get all services
   */
  getAllServices: async (department?: string, search?: string) => {
    const params: any = {};
    if (department) params.department = department;
    if (search) params.search = search;

    const response = await apiClient.get('/services', { params });
    return response.data;
  },

  /**
   * Get service by ID
   */
  getServiceById: async (serviceId: string) => {
    const response = await apiClient.get(`/services/${serviceId}`);
    return response.data;
  },

  /**
   * Get application form schema
   */
  getApplicationFormSchema: async (serviceId: string) => {
    const response = await apiClient.get(`/services/${serviceId}/application-form`);
    return response.data;
  },
};

