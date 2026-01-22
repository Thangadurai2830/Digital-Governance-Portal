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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importStar(require("mongoose"));
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const ProfileSchema = new mongoose_1.Schema({
    firstName: {
        type: String,
        required: true,
        trim: true,
    },
    lastName: {
        type: String,
        required: true,
        trim: true,
    },
    dateOfBirth: {
        type: Date,
        required: true,
    },
    gender: {
        type: String,
        enum: ['male', 'female', 'other'],
        required: true,
    },
    email: {
        type: String,
        required: true,
        lowercase: true,
        trim: true,
    },
    phone: {
        type: String,
        required: true,
        trim: true,
    },
    address: {
        street: {
            type: String,
            required: true,
        },
        city: {
            type: String,
            required: true,
        },
        state: {
            type: String,
            required: true,
        },
        pincode: {
            type: String,
            required: true,
        },
        country: {
            type: String,
            required: true,
            default: 'India',
        },
    },
}, { _id: false });
const VerifiedDocumentSchema = new mongoose_1.Schema({
    docId: {
        type: String,
        required: true,
        ref: 'Document',
    },
    verifiedAt: {
        type: Date,
        required: true,
        default: Date.now,
    },
    verifiedBy: {
        type: String,
        required: true,
    },
}, { _id: false });
const PermissionSchema = new mongoose_1.Schema({
    serviceId: {
        type: String,
        required: true,
        ref: 'Service',
    },
    serviceName: {
        type: String,
        required: true,
    },
    grantedAt: {
        type: Date,
        required: true,
        default: Date.now,
    },
    expiresAt: {
        type: Date,
    },
    status: {
        type: String,
        enum: ['active', 'expired', 'revoked'],
        required: true,
        default: 'active',
    },
}, { _id: false });
const UserSchema = new mongoose_1.Schema({
    citizenId: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        index: true,
    },
    aadhaarNumber: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        index: true,
        validate: {
            validator: function (v) {
                // Aadhaar number validation (12 digits)
                return /^\d{12}$/.test(v);
            },
            message: 'Aadhaar number must be 12 digits',
        },
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
        index: true,
        validate: {
            validator: function (v) {
                return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
            },
            message: 'Please provide a valid email address',
        },
    },
    password: {
        type: String,
        required: true,
        minlength: 6,
        select: false, // Don't return password by default
    },
    role: {
        type: String,
        enum: ['citizen', 'department_officer', 'admin', 'system'],
        required: true,
        default: 'citizen',
        index: true,
    },
    profile: {
        type: ProfileSchema,
        required: true,
    },
    verifiedDocuments: {
        type: [VerifiedDocumentSchema],
        default: [],
    },
    permissions: {
        type: [PermissionSchema],
        default: [],
    },
    isActive: {
        type: Boolean,
        required: true,
        default: true,
        index: true,
    },
    lastLogin: {
        type: Date,
    },
    refreshToken: {
        type: String,
        select: false,
    },
}, {
    timestamps: true,
    collection: 'users',
});
// Indexes for better query performance
UserSchema.index({ citizenId: 1 });
UserSchema.index({ aadhaarNumber: 1 });
UserSchema.index({ email: 1 });
UserSchema.index({ role: 1 });
UserSchema.index({ isActive: 1 });
UserSchema.index({ 'profile.phone': 1 });
// Virtual for full name
UserSchema.virtual('fullName').get(function () {
    return `${this.profile.firstName} ${this.profile.lastName}`;
});
// Method to check if user has active permission
UserSchema.methods.hasActivePermission = function (serviceId) {
    return this.permissions.some((perm) => perm.serviceId === serviceId &&
        perm.status === 'active' &&
        (!perm.expiresAt || perm.expiresAt > new Date()));
};
// Method to add verified document
UserSchema.methods.addVerifiedDocument = function (docId, verifiedBy) {
    const verifiedDoc = {
        docId,
        verifiedAt: new Date(),
        verifiedBy,
    };
    this.verifiedDocuments.push(verifiedDoc);
    return this.save();
};
// Hash password before saving
UserSchema.pre('save', async function () {
    // Only hash password if it's been modified (or is new)
    if (!this.isModified('password')) {
        return;
    }
    try {
        // Hash password with cost of 12
        const salt = await bcryptjs_1.default.genSalt(12);
        this.password = await bcryptjs_1.default.hash(this.password, salt);
    }
    catch (error) {
        throw error;
    }
});
// Method to compare password
UserSchema.methods.comparePassword = async function (candidatePassword) {
    return bcryptjs_1.default.compare(candidatePassword, this.password);
};
const User = mongoose_1.default.model('User', UserSchema);
exports.default = User;
//# sourceMappingURL=User.js.map