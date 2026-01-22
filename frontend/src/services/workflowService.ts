import apiClient from './apiClient';

export interface AuditTrailEntry {
  _id: string;
  entityType: string;
  entityId: string;
  action: string;
  performedBy: {
    _id: string;
    email: string;
    citizenId: string;
    profile: {
      firstName: string;
      lastName: string;
    };
  };
  performedByRole: string;
  details: {
    [key: string]: any;
  };
  timestamp: string;
}

export interface SLAStatus {
  estimatedDays: number;
  maxDays: number;
  startDate: string;
  estimatedCompletionDate: string;
  maxCompletionDate: string;
  daysElapsed: number;
  daysRemaining: number;
  daysDelayed: number;
  isOnTrack: boolean;
  isEscalated: boolean;
  escalatedAt?: string;
}

export const workflowService = {
  /**
   * Process application through workflow (admin/system)
   */
  processApplication: async (applicationId: string) => {
    const response = await apiClient.post(`/workflow/process/${applicationId}`);
    return response.data;
  },

  /**
   * Complete workflow step (department officer)
   */
  completeWorkflowStep: async (applicationId: string, stepName: string, comments?: string) => {
    const response = await apiClient.post(`/workflow/complete-step/${applicationId}`, {
      stepName,
      comments,
    });
    return response.data;
  },

  /**
   * Get audit trail for application
   */
  getApplicationAuditTrail: async (applicationId: string) => {
    const response = await apiClient.get(`/workflow/audit-trail/${applicationId}`);
    return response.data;
  },

  /**
   * Get SLA status for application
   */
  getSLAStatus: async (applicationId: string) => {
    const response = await apiClient.get(`/workflow/sla/${applicationId}`);
    return response.data;
  },

  /**
   * Trigger SLA check (admin)
   */
  triggerSLACheck: async () => {
    const response = await apiClient.post('/workflow/check-sla');
    return response.data;
  },
};

