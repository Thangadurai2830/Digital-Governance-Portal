import mongoose, { Schema } from 'mongoose';
import {
  IApplication,
  IWorkflowStep,
  IPaymentDetails,
} from '../types/models';

const WorkflowStepSchema = new Schema<IWorkflowStep>(
  {
    stepName: {
      type: String,
      required: true,
    },
    department: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ['pending', 'in-progress', 'completed', 'rejected'],
      required: true,
      default: 'pending',
    },
    assignedTo: {
      type: String,
    },
    comments: {
      type: String,
    },
    completedAt: {
      type: Date,
    },
    startedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { _id: false, timestamps: false }
);

const PaymentDetailsSchema = new Schema<IPaymentDetails>(
  {
    amount: {
      type: Number,
      required: true,
      min: 0,
    },
    paymentId: {
      type: String,
    },
    paymentMethod: {
      type: String,
      enum: ['online', 'cash', 'cheque', 'bank_transfer'],
    },
    paymentStatus: {
      type: String,
      enum: ['pending', 'completed', 'failed', 'refunded'],
      required: true,
      default: 'pending',
    },
    paidAt: {
      type: Date,
    },
    transactionId: {
      type: String,
    },
  },
  { _id: false }
);

const ApplicationSchema = new Schema<IApplication>(
  {
    applicationId: {
      type: String,
      required: true,
      unique: true,
    },
    serviceType: {
      type: String,
      enum: ['license', 'permit', 'registration'],
      required: true,
    },
    status: {
      type: String,
      enum: ['draft', 'submitted', 'in-review', 'approved', 'rejected'],
      required: true,
      default: 'draft',
    },
    applicantId: {
      type: String,
      required: true,
      ref: 'User',
    },
    serviceId: {
      type: String,
      required: true,
      ref: 'Service',
    },
    documents: {
      type: [String],
      default: [],
      ref: 'Document',
    },
    workflowHistory: {
      type: [WorkflowStepSchema],
      default: [],
    },
    paymentDetails: {
      type: PaymentDetailsSchema,
      required: true,
    },
    submittedAt: {
      type: Date,
    },
    approvedAt: {
      type: Date,
    },
    rejectedAt: {
      type: Date,
    },
    rejectionReason: {
      type: String,
    },
    metadata: {
      type: Schema.Types.Mixed,
      default: {},
    },
  },
  {
    timestamps: true,
    collection: 'applications',
  }
);

// Indexes for better query performance
// Note: applicationId already has a unique index via unique: true
ApplicationSchema.index({ applicantId: 1 });
ApplicationSchema.index({ serviceId: 1 });
ApplicationSchema.index({ status: 1 });
ApplicationSchema.index({ serviceType: 1 });
ApplicationSchema.index({ createdAt: -1 });
ApplicationSchema.index({ submittedAt: -1 });

// Pre-save hook to generate applicationId
ApplicationSchema.pre('save', async function () {
  if (!this.isNew || this.applicationId) {
    return;
  }

  const year = new Date().getFullYear();
  const month = String(new Date().getMonth() + 1).padStart(2, '0');
  
  // Get count of applications this month
  const count = await mongoose.model('Application').countDocuments({
    applicationId: new RegExp(`^APP-${year}-${month}-`),
  });

  const sequence = String(count + 1).padStart(4, '0');
  this.applicationId = `APP-${year}-${month}-${sequence}`;
});

// Method to update workflow step
ApplicationSchema.methods.updateWorkflowStep = function (
  stepName: string,
  updates: Partial<IWorkflowStep>
) {
  const step = this.workflowHistory.find(
    (s: IWorkflowStep) => s.stepName === stepName
  );
  
  if (step) {
    Object.assign(step, updates);
    if (updates.status === 'completed' && !step.completedAt) {
      step.completedAt = new Date();
    }
  } else {
    // Add new step
    const newStep: IWorkflowStep = {
      stepName,
      department: updates.department || '',
      status: updates.status || 'pending',
      ...updates,
      startedAt: new Date(),
    };
    this.workflowHistory.push(newStep);
  }
  
  return this.save();
};

// Method to approve application
ApplicationSchema.methods.approve = function () {
  this.status = 'approved';
  this.approvedAt = new Date();
  // Mark all workflow steps as completed
  this.workflowHistory.forEach((step: IWorkflowStep) => {
    if (step.status !== 'rejected') {
      step.status = 'completed';
      if (!step.completedAt) {
        step.completedAt = new Date();
      }
    }
  });
  return this.save();
};

// Method to reject application
ApplicationSchema.methods.reject = function (reason: string) {
  this.status = 'rejected';
  this.rejectedAt = new Date();
  this.rejectionReason = reason;
  // Mark current workflow step as rejected
  const currentStep = this.workflowHistory.find(
    (s: IWorkflowStep) => s.status === 'in-progress' || s.status === 'pending'
  );
  if (currentStep) {
    currentStep.status = 'rejected';
    currentStep.completedAt = new Date();
  }
  return this.save();
};

// Method to submit application
ApplicationSchema.methods.submit = function () {
  if (this.status === 'draft') {
    this.status = 'submitted';
    this.submittedAt = new Date();
    // Initialize first workflow step if not exists
    if (this.workflowHistory.length === 0) {
      // This will be populated from service workflow steps
    }
  }
  return this.save();
};

const Application = mongoose.model<IApplication>('Application', ApplicationSchema);

export default Application;

