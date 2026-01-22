import mongoose, { Schema } from 'mongoose';
import { IDocument } from '../types/models';

const DocumentSchema = new Schema<IDocument>(
  {
    docId: {
      type: String,
      required: true,
      unique: true,
    },
    name: {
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
    type: {
      type: String,
      enum: ['pdf', 'image'],
      required: true,
    },
    verified: {
      type: Boolean,
      required: true,
      default: false,
    },
    verificationDate: {
      type: Date,
    },
    issuer: {
      type: String,
      required: true,
      trim: true,
    },
    uploadedBy: {
      type: String,
      required: true,
      ref: 'User',
    },
    fileUrl: {
      type: String,
      required: true,
    },
    fileSize: {
      type: Number,
      required: true,
      min: 0,
    },
    mimeType: {
      type: String,
      required: true,
    },
    metadata: {
      type: Schema.Types.Mixed,
      default: {},
    },
  },
  {
    timestamps: true,
    collection: 'documents',
  }
);

// Indexes for better query performance
// Note: docId already has a unique index via unique: true
DocumentSchema.index({ uploadedBy: 1 });
DocumentSchema.index({ verified: 1 });
DocumentSchema.index({ name: 1 });
DocumentSchema.index({ issuer: 1 });
DocumentSchema.index({ createdAt: -1 });

// Pre-save hook to generate docId
DocumentSchema.pre('save', async function () {
  if (!this.isNew || this.docId) {
    return;
  }

  // Generate unique document ID: DOC-YYYYMMDD-XXXX
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  
  // Get count of documents today
  const count = await mongoose.model('Document').countDocuments({
    docId: new RegExp(`^DOC-${year}${month}${day}-`),
  });

  const sequence = String(count + 1).padStart(4, '0');
  this.docId = `DOC-${year}${month}${day}-${sequence}`;
});

// Method to verify document
DocumentSchema.methods.verify = function (issuer: string) {
  this.verified = true;
  this.verificationDate = new Date();
  this.issuer = issuer;
  return this.save();
};

// Method to unverify document
DocumentSchema.methods.unverify = function () {
  this.verified = false;
  this.verificationDate = undefined;
  return this.save();
};

// Virtual for file extension
DocumentSchema.virtual('fileExtension').get(function () {
  if (this.type === 'pdf') return 'pdf';
  if (this.mimeType.includes('jpeg') || this.mimeType.includes('jpg')) return 'jpg';
  if (this.mimeType.includes('png')) return 'png';
  return 'unknown';
});

// Virtual for formatted file size
DocumentSchema.virtual('formattedFileSize').get(function () {
  const bytes = this.fileSize;
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
});

const Document = mongoose.model<IDocument>('Document', DocumentSchema);

export default Document;

