export interface WorkflowContext {
    applicationId: string;
    userId: string;
    ipAddress?: string;
    userAgent?: string;
}
export declare class WorkflowEngine {
    /**
     * Process application through workflow
     */
    processApplication(appId: string, context: WorkflowContext): Promise<{
        success: boolean;
        message: string;
        data?: any;
    }>;
    /**
     * Check application completeness
     */
    private checkCompleteness;
    /**
     * Auto-validate documents
     */
    private autoValidateDocuments;
    /**
     * Route to appropriate department
     */
    private routeToDepartment;
    /**
     * Assign to department officer
     */
    private assignToDepartmentOfficer;
    /**
     * Check if application can be auto-approved
     */
    private checkAutoApproval;
    /**
     * Auto-approve application
     */
    private autoApprove;
    /**
     * Update application status
     */
    private updateStatus;
    /**
     * Start SLA tracking
     */
    private startSLATracking;
    /**
     * Check SLA and escalate if needed
     */
    checkSLAAndEscalate(): Promise<void>;
    /**
     * Process workflow step completion
     */
    completeWorkflowStep(applicationId: string, stepName: string, context: WorkflowContext, comments?: string): Promise<{
        success: boolean;
        message: string;
    }>;
}
export declare const workflowEngine: WorkflowEngine;
