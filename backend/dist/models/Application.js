"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importStar(require("mongoose"));
const WorkflowStepSchema = new mongoose_1.Schema({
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
}, { _id: false, timestamps: false });
const PaymentDetailsSchema = new mongoose_1.Schema({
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
}, { _id: false });
const ApplicationSchema = new mongoose_1.Schema({
    applicationId: {
        type: String,
        required: true,
        unique: true,
        index: true,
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
        index: true,
    },
    serviceId: {
        type: String,
        required: true,
        ref: 'Service',
        index: true,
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
        type: mongoose_1.Schema.Types.Mixed,
        default: {},
    },
}, {
    timestamps: true,
    collection: 'applications',
});
// Indexes for better query performance
ApplicationSchema.index({ applicationId: 1 });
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
    const count = await mongoose_1.default.model('Application').countDocuments({
        applicationId: new RegExp(`^APP-${year}-${month}-`),
    });
    const sequence = String(count + 1).padStart(4, '0');
    this.applicationId = `APP-${year}-${month}-${sequence}`;
});
// Method to update workflow step
ApplicationSchema.methods.updateWorkflowStep = function (stepName, updates) {
    const step = this.workflowHistory.find((s) => s.stepName === stepName);
    if (step) {
        Object.assign(step, updates);
        if (updates.status === 'completed' && !step.completedAt) {
            step.completedAt = new Date();
        }
    }
    else {
        // Add new step
        const newStep = {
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
    this.workflowHistory.forEach((step) => {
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
ApplicationSchema.methods.reject = function (reason) {
    this.status = 'rejected';
    this.rejectedAt = new Date();
    this.rejectionReason = reason;
    // Mark current workflow step as rejected
    const currentStep = this.workflowHistory.find((s) => s.status === 'in-progress' || s.status === 'pending');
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
const Application = mongoose_1.default.model('Application', ApplicationSchema);
exports.default = Application;
//# sourceMappingURL=Application.js.map