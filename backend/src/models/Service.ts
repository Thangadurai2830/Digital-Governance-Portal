import mongoose, { Schema } from 'mongoose';
import {
  IService,
  IRequiredDocument,
  IWorkflowStepDefinition,
  DocumentName,
} from '../types/models';

const RequiredDocumentSchema = new Schema<IRequiredDocument>(
  {
    docName: {
      type: String,
      enum: [
        'birth_certificate',
        'pan_card',
        'aadhaar_card',
        'passport',
        'driving_license',
        'voter_id',
        'address_proof',
        'identity_proof',
        'other',
      ],
      required: true,
    },
    mandatory: {
      type: Boolean,
      required: true,
      default: true,
    },
    description: {
      type: String,
    },
  },
  { _id: false }
);

const WorkflowStepDefinitionSchema = new Schema<IWorkflowStepDefinition>(
  {
    stepName: {
      type: String,
      required: true,
    },
    department: {
      type: String,
      required: true,
    },
    order: {
      type: Number,
      required: true,
      min: 1,
    },
    estimatedDays: {
      type: Number,
      required: true,
      min: 0,
    },
    requiredDocuments: {
      type: [String],
      default: [],
    },
    autoApprove: {
      type: Boolean,
      default: false,
    },
  },
  { _id: false }
);

const ServiceSchema = new Schema<IService>(
  {
    serviceId: {
      type: String,
      required: false, // Will be auto-generated in pre-save hook
      unique: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    serviceType: {
      type: String,
      enum: ['license', 'permit', 'registration', 'certificate', 'other'],
      required: false,
      default: 'other',
    },
    department: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
    requiredDocuments: {
      type: [RequiredDocumentSchema],
      default: [],
    },
    workflowSteps: {
      type: [WorkflowStepDefinitionSchema],
      required: true,
      validate: {
        validator: function (steps: IWorkflowStepDefinition[]) {
          return steps.length > 0;
        },
        message: 'At least one workflow step is required',
      },
    },
    fees: {
      amount: {
        type: Number,
        required: true,
        min: 0,
      },
      currency: {
        type: String,
        required: true,
        default: 'INR',
        uppercase: true,
      },
    },
    timeline: {
      estimatedDays: {
        type: Number,
        required: true,
        min: 1,
      },
      maxDays: {
        type: Number,
        required: true,
        min: 1,
        validate: {
          validator: function (this: IService, maxDays: number) {
            return maxDays >= this.timeline.estimatedDays;
          },
          message: 'Max days must be greater than or equal to estimated days',
        },
      },
    },
    isActive: {
      type: Boolean,
      required: true,
      default: true,
    },
  },
  {
    timestamps: true,
    collection: 'services',
  }
);

// Indexes for better query performance
// Note: serviceId already has a unique index via unique: true
ServiceSchema.index({ name: 1 });
ServiceSchema.index({ department: 1 });
ServiceSchema.index({ isActive: 1 });
ServiceSchema.index({ name: 'text', description: 'text' }); // Text search index

// Pre-save hook to generate serviceId and validate workflow steps
ServiceSchema.pre('save', async function () {
  // Generate serviceId if new
  if (this.isNew && !this.serviceId) {
    const count = await mongoose.model('Service').countDocuments();
    this.serviceId = `SRV-${String(count + 1).padStart(6, '0')}`;
  }

  // Sort workflow steps by order
  if (this.workflowSteps && this.workflowSteps.length > 0) {
    this.workflowSteps.sort((a, b) => a.order - b.order);
    
    // Update timeline based on workflow steps
    const totalEstimatedDays = this.workflowSteps.reduce(
      (sum, step) => sum + step.estimatedDays,
      0
    );
    if (!this.timeline.estimatedDays || this.timeline.estimatedDays < totalEstimatedDays) {
      this.timeline.estimatedDays = totalEstimatedDays;
    }
  }
});

// Method to get mandatory documents
ServiceSchema.methods.getMandatoryDocuments = function (): DocumentName[] {
  return this.requiredDocuments
    .filter((doc: IRequiredDocument) => doc.mandatory)
    .map((doc: IRequiredDocument) => doc.docName);
};

// Method to get optional documents
ServiceSchema.methods.getOptionalDocuments = function (): DocumentName[] {
  return this.requiredDocuments
    .filter((doc: IRequiredDocument) => !doc.mandatory)
    .map((doc: IRequiredDocument) => doc.docName);
};

// Method to check if service requires document
ServiceSchema.methods.requiresDocument = function (docName: DocumentName): boolean {
  return this.requiredDocuments.some(
    (doc: IRequiredDocument) => doc.docName === docName
  );
};

// Method to get next workflow step
ServiceSchema.methods.getNextWorkflowStep = function (
  completedSteps: string[]
): IWorkflowStepDefinition | null {
  return (
    this.workflowSteps.find(
      (step: IWorkflowStepDefinition) => !completedSteps.includes(step.stepName)
    ) || null
  );
};

// Method to calculate total estimated timeline
ServiceSchema.methods.getTotalEstimatedDays = function (): number {
  return this.workflowSteps.reduce(
    (sum: number, step: IWorkflowStepDefinition) => sum + step.estimatedDays,
    0
  );
};

// Static method to find active services
ServiceSchema.statics.findActive = function () {
  return this.find({ isActive: true });
};

// Static method to find services by department
ServiceSchema.statics.findByDepartment = function (department: string) {
  return this.find({ department, isActive: true });
};

const Service = mongoose.model<IService>('Service', ServiceSchema);

export default Service;

