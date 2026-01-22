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
const RequiredDocumentSchema = new mongoose_1.Schema({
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
}, { _id: false });
const WorkflowStepDefinitionSchema = new mongoose_1.Schema({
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
}, { _id: false });
const ServiceSchema = new mongoose_1.Schema({
    serviceId: {
        type: String,
        required: true,
        unique: true,
        index: true,
    },
    name: {
        type: String,
        required: true,
        trim: true,
        index: true,
    },
    department: {
        type: String,
        required: true,
        trim: true,
        index: true,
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
            validator: function (steps) {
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
                validator: function (maxDays) {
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
        index: true,
    },
}, {
    timestamps: true,
    collection: 'services',
});
// Indexes for better query performance
ServiceSchema.index({ serviceId: 1 });
ServiceSchema.index({ name: 1 });
ServiceSchema.index({ department: 1 });
ServiceSchema.index({ isActive: 1 });
ServiceSchema.index({ name: 'text', description: 'text' }); // Text search index
// Pre-save hook to generate serviceId and validate workflow steps
ServiceSchema.pre('save', async function () {
    // Generate serviceId if new
    if (this.isNew && !this.serviceId) {
        const count = await mongoose_1.default.model('Service').countDocuments();
        this.serviceId = `SRV-${String(count + 1).padStart(6, '0')}`;
    }
    // Sort workflow steps by order
    if (this.workflowSteps && this.workflowSteps.length > 0) {
        this.workflowSteps.sort((a, b) => a.order - b.order);
        // Update timeline based on workflow steps
        const totalEstimatedDays = this.workflowSteps.reduce((sum, step) => sum + step.estimatedDays, 0);
        if (!this.timeline.estimatedDays || this.timeline.estimatedDays < totalEstimatedDays) {
            this.timeline.estimatedDays = totalEstimatedDays;
        }
    }
});
// Method to get mandatory documents
ServiceSchema.methods.getMandatoryDocuments = function () {
    return this.requiredDocuments
        .filter((doc) => doc.mandatory)
        .map((doc) => doc.docName);
};
// Method to get optional documents
ServiceSchema.methods.getOptionalDocuments = function () {
    return this.requiredDocuments
        .filter((doc) => !doc.mandatory)
        .map((doc) => doc.docName);
};
// Method to check if service requires document
ServiceSchema.methods.requiresDocument = function (docName) {
    return this.requiredDocuments.some((doc) => doc.docName === docName);
};
// Method to get next workflow step
ServiceSchema.methods.getNextWorkflowStep = function (completedSteps) {
    return (this.workflowSteps.find((step) => !completedSteps.includes(step.stepName)) || null);
};
// Method to calculate total estimated timeline
ServiceSchema.methods.getTotalEstimatedDays = function () {
    return this.workflowSteps.reduce((sum, step) => sum + step.estimatedDays, 0);
};
// Static method to find active services
ServiceSchema.statics.findActive = function () {
    return this.find({ isActive: true });
};
// Static method to find services by department
ServiceSchema.statics.findByDepartment = function (department) {
    return this.find({ department, isActive: true });
};
const Service = mongoose_1.default.model('Service', ServiceSchema);
exports.default = Service;
//# sourceMappingURL=Service.js.map