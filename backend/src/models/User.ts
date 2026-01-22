import mongoose, { Schema } from 'mongoose';
import bcrypt from 'bcryptjs';
import { IUser, IProfile, IVerifiedDocument, IPermission } from '../types/models';

const ProfileSchema = new Schema<IProfile>(
  {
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
  },
  { _id: false }
);

const VerifiedDocumentSchema = new Schema<IVerifiedDocument>(
  {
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
  },
  { _id: false }
);

const PermissionSchema = new Schema<IPermission>(
  {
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
  },
  { _id: false }
);

const UserSchema = new Schema<IUser>(
  {
    citizenId: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    aadhaarNumber: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      validate: {
        validator: function (v: string) {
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
      validate: {
        validator: function (v: string) {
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
    },
    lastLogin: {
      type: Date,
    },
    refreshToken: {
      type: String,
      select: false,
    },
  },
  {
    timestamps: true,
    collection: 'users',
  }
);

// Indexes for better query performance
// Note: citizenId, aadhaarNumber, email already have unique indexes via unique: true
UserSchema.index({ role: 1 });
UserSchema.index({ isActive: 1 });
UserSchema.index({ 'profile.phone': 1 });

// Virtual for full name
UserSchema.virtual('fullName').get(function () {
  return `${this.profile.firstName} ${this.profile.lastName}`;
});

// Method to check if user has active permission
UserSchema.methods.hasActivePermission = function (serviceId: string): boolean {
  return this.permissions.some(
    (perm: IPermission) =>
      perm.serviceId === serviceId &&
      perm.status === 'active' &&
      (!perm.expiresAt || perm.expiresAt > new Date())
  );
};

// Method to add verified document
UserSchema.methods.addVerifiedDocument = function (docId: string, verifiedBy: string) {
  const verifiedDoc: IVerifiedDocument = {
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
    const salt = await bcrypt.genSalt(12);
    this.password = await bcrypt.hash(this.password, salt);
  } catch (error) {
    throw error;
  }
});

// Method to compare password
UserSchema.methods.comparePassword = async function (candidatePassword: string): Promise<boolean> {
  return bcrypt.compare(candidatePassword, this.password);
};

const User = mongoose.model<IUser>('User', UserSchema);

export default User;

