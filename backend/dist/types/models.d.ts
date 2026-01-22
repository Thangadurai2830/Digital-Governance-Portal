import { Document } from 'mongoose';
export interface IProfile {
    firstName: string;
    lastName: string;
    dateOfBirth: Date;
    gender: 'male' | 'female' | 'other';
    email: string;
    phone: string;
    address: {
        street: string;
        city: string;
        state: string;
        pincode: string;
        country: string;
    };
}
export interface IVerifiedDocument {
    docId: string;
    verifiedAt: Date;
    verifiedBy: string;
}
export interface IPermission {
    serviceId: string;
    serviceName: string;
    grantedAt: Date;
    expiresAt?: Date;
    status: 'active' | 'expired' | 'revoked';
}
export type UserRole = 'citizen' | 'department_officer' | 'admin' | 'system';
export interface IUser extends Document {
    citizenId: string;
    aadhaarNumber: string;
    email: string;
    password: string;
    role: UserRole;
    profile: IProfile;
    verifiedDocuments: IVerifiedDocument[];
    permissions: IPermission[];
    isActive: boolean;
    lastLogin?: Date;
    refreshToken?: string;
    createdAt: Date;
    updatedAt: Date;
    comparePassword(candidatePassword: string): Promise<boolean>;
}
export type ServiceType = 'license' | 'permit' | 'registration';
export type ApplicationStatus = 'draft' | 'submitted' | 'in-review' | 'approved' | 'rejected';
export interface IWorkflowStep {
    stepName: string;
    department: string;
    status: 'pending' | 'in-progress' | 'completed' | 'rejected';
    assignedTo?: string;
    comments?: string;
    completedAt?: Date;
    startedAt?: Date;
}
export interface IPaymentDetails {
    amount: number;
    paymentId?: string;
    paymentMethod?: string;
    paymentStatus: 'pending' | 'completed' | 'failed' | 'refunded';
    paidAt?: Date;
    transactionId?: string;
}
export interface IApplication extends Document {
    applicationId: string;
    serviceType: ServiceType;
    status: ApplicationStatus;
    applicantId: string;
    serviceId: string;
    documents: string[];
    workflowHistory: IWorkflowStep[];
    paymentDetails: IPaymentDetails;
    submittedAt?: Date;
    approvedAt?: Date;
    rejectedAt?: Date;
    rejectionReason?: string;
    metadata?: {
        sla?: {
            estimatedDays: number;
            maxDays: number;
            startDate: Date;
            estimatedCompletionDate: Date;
            maxCompletionDate: Date;
        };
        slaEscalated?: boolean;
        slaEscalatedAt?: Date;
        slaDaysDelayed?: number;
        [key: string]: any;
    };
    createdAt: Date;
    updatedAt: Date;
}
export type DocumentType = 'pdf' | 'image';
export type DocumentName = 'birth_certificate' | 'pan_card' | 'aadhaar_card' | 'passport' | 'driving_license' | 'voter_id' | 'address_proof' | 'identity_proof' | 'other';
export interface IDocument extends Document {
    docId: string;
    name: DocumentName;
    type: DocumentType;
    verified: boolean;
    verificationDate?: Date;
    issuer: string;
    uploadedBy: string;
    fileUrl: string;
    fileSize: number;
    mimeType: string;
    metadata?: {
        [key: string]: any;
    };
    createdAt: Date;
    updatedAt: Date;
}
export interface IRequiredDocument {
    docName: DocumentName;
    mandatory: boolean;
    description?: string;
}
export interface IWorkflowStepDefinition {
    stepName: string;
    department: string;
    order: number;
    estimatedDays: number;
    requiredDocuments?: string[];
    autoApprove?: boolean;
}
export interface IService extends Document {
    serviceId: string;
    name: string;
    department: string;
    description?: string;
    requiredDocuments: IRequiredDocument[];
    workflowSteps: IWorkflowStepDefinition[];
    fees: {
        amount: number;
        currency: string;
    };
    timeline: {
        estimatedDays: number;
        maxDays: number;
    };
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
}
