import mongoose, { Schema, Document } from 'mongoose';

export interface IAuditTrail extends Document {
  entityType: 'application' | 'document' | 'user' | 'service';
  entityId: string;
  action: string;
  performedBy: string;
  performedByRole: 'citizen' | 'department_officer' | 'admin' | 'system';
  details: {
    [key: string]: any;
  };
  ipAddress?: string;
  userAgent?: string;
  timestamp: Date;
}

const AuditTrailSchema = new Schema<IAuditTrail>(
  {
    entityType: {
      type: String,
      enum: ['application', 'document', 'user', 'service'],
      required: true,
    },
    entityId: {
      type: String,
      required: true,
    },
    action: {
      type: String,
      required: true,
    },
    performedBy: {
      type: String,
      required: true,
      ref: 'User',
    },
    performedByRole: {
      type: String,
      enum: ['citizen', 'department_officer', 'admin', 'system'],
      required: true,
    },
    details: {
      type: Schema.Types.Mixed,
      default: {},
    },
    ipAddress: {
      type: String,
    },
    userAgent: {
      type: String,
    },
    timestamp: {
      type: Date,
      required: true,
      default: Date.now,
    },
  },
  {
    timestamps: false,
    collection: 'audit_trails',
  }
);

// Compound indexes for efficient queries
AuditTrailSchema.index({ entityType: 1, entityId: 1 });
AuditTrailSchema.index({ performedBy: 1, timestamp: -1 });
AuditTrailSchema.index({ timestamp: -1 });

const AuditTrail = mongoose.model<IAuditTrail>('AuditTrail', AuditTrailSchema);

export default AuditTrail;

