import apiClient from './apiClient';

export interface Application {
  _id: string;
  applicationId: string;
  serviceType: 'license' | 'permit' | 'registration';
  status: 'draft' | 'submitted' | 'in-review' | 'approved' | 'rejected';
  applicantId: string;
  serviceId: string;
  documents: string[];
  workflowHistory: Array<{
    stepName: string;
    department: string;
    status: 'pending' | 'in-progress' | 'completed' | 'rejected';
    assignedTo?: string;
    comments?: string;
    completedAt?: string;
    startedAt?: string;
  }>;
  paymentDetails: {
    amount: number;
    paymentId?: string;
    paymentMethod?: string;
    paymentStatus: 'pending' | 'completed' | 'failed' | 'refunded';
    paidAt?: string;
    transactionId?: string;
  };
  submittedAt?: string;
  approvedAt?: string;
  rejectedAt?: string;
  rejectionReason?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ApplicationStatus {
  applicationId: string;
  status: string;
  serviceName: string;
  department: string;
  submittedAt?: string;
  approvedAt?: string;
  rejectedAt?: string;
  rejectionReason?: string;
  workflowHistory: any[];
  currentStep?: any;
  paymentStatus: string;
  documents: any[];
  timeline: {
    estimatedDays: number;
    maxDays: number;
    elapsedDays: number;
  };
}

export interface CreateApplicationData {
  serviceId: string;
  additionalInfo?: string;
}

export const applicationService = {
  /**
   * Create a new application
   */
  createApplication: async (data: CreateApplicationData) => {
    const response = await apiClient.post('/applications/create', data);
    return response.data;
  },

  /**
   * Get user's applications
   */
  getUserApplications: async (status?: string, serviceType?: string) => {
    const params: any = {};
    if (status) params.status = status;
    if (serviceType) params.serviceType = serviceType;

    const response = await apiClient.get('/applications', { params });
    return response.data;
  },

  /**
   * Get application by ID
   */
  getApplicationById: async (applicationId: string) => {
    const response = await apiClient.get(`/applications/${applicationId}`);
    return response.data;
  },

  /**
   * Submit application
   */
  submitApplication: async (applicationId: string) => {
    const response = await apiClient.put(`/applications/${applicationId}/submit`);
    return response.data;
  },

  /**
   * Attach documents to application
   */
  attachDocuments: async (applicationId: string, documentIds: string[]) => {
    const response = await apiClient.post(`/applications/${applicationId}/documents`, {
      documentIds,
    });
    return response.data;
  },

  /**
   * Get application status
   */
  getApplicationStatus: async (applicationId: string) => {
    const response = await apiClient.get(`/applications/${applicationId}/status`);
    return response.data;
  },

  /**
   * Initiate payment
   */
  initiatePayment: async (applicationId: string, paymentMethod?: string) => {
    const response = await apiClient.post(`/applications/${applicationId}/pay`, {
      paymentMethod: paymentMethod || 'online',
    });
    return response.data;
  },
};

