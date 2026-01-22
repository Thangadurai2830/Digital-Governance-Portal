import mongoose, { Schema, Document } from 'mongoose';

export interface IAnalytics extends Document {
  eventType: 'page_view' | 'event' | 'drop_off' | 'error' | 'conversion';
  eventName: string;
  userId?: string;
  sessionId: string;
  path: string;
  referrer?: string;
  userAgent?: string;
  ipAddress?: string;
  properties?: {
    [key: string]: any;
  };
  timestamp: Date;
  createdAt: Date;
}

const AnalyticsSchema = new Schema<IAnalytics>(
  {
    eventType: {
      type: String,
      enum: ['page_view', 'event', 'drop_off', 'error', 'conversion'],
      required: true,
    },
    eventName: {
      type: String,
      required: true,
    },
    userId: {
      type: String,
      ref: 'User',
    },
    sessionId: {
      type: String,
      required: true,
    },
    path: {
      type: String,
      required: true,
    },
    referrer: {
      type: String,
    },
    userAgent: {
      type: String,
    },
    ipAddress: {
      type: String,
    },
    properties: {
      type: Schema.Types.Mixed,
      default: {},
    },
    timestamp: {
      type: Date,
      required: true,
      default: Date.now,
    },
  },
  {
    timestamps: true,
    collection: 'analytics',
  }
);

// Indexes for analytics queries
AnalyticsSchema.index({ eventType: 1, timestamp: -1 });
AnalyticsSchema.index({ eventName: 1, timestamp: -1 });
AnalyticsSchema.index({ userId: 1, timestamp: -1 });
AnalyticsSchema.index({ sessionId: 1, timestamp: -1 });
AnalyticsSchema.index({ path: 1, timestamp: -1 });
AnalyticsSchema.index({ timestamp: -1 }); // For time-based queries

const Analytics = mongoose.model<IAnalytics>('Analytics', AnalyticsSchema);

export default Analytics;

