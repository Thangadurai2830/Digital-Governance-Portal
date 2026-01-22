import mongoose, { Schema, Document } from 'mongoose';

export interface IFeedback extends Document {
  userId?: string;
  type: 'bug' | 'feature' | 'improvement' | 'complaint' | 'compliment';
  category: 'ui' | 'functionality' | 'performance' | 'security' | 'other';
  title: string;
  description: string;
  rating?: number; // 1-5 stars
  page?: string; // Page where feedback was given
  userAgent?: string;
  ipAddress?: string;
  status: 'new' | 'acknowledged' | 'in-progress' | 'resolved' | 'closed';
  priority?: 'low' | 'medium' | 'high' | 'critical';
  assignedTo?: string;
  resolution?: string;
  createdAt: Date;
  updatedAt: Date;
}

const FeedbackSchema = new Schema<IFeedback>(
  {
    userId: {
      type: String,
      ref: 'User',
    },
    type: {
      type: String,
      enum: ['bug', 'feature', 'improvement', 'complaint', 'compliment'],
      required: true,
    },
    category: {
      type: String,
      enum: ['ui', 'functionality', 'performance', 'security', 'other'],
      required: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 200,
    },
    description: {
      type: String,
      required: true,
      trim: true,
      maxlength: 5000,
    },
    rating: {
      type: Number,
      min: 1,
      max: 5,
    },
    page: {
      type: String,
    },
    userAgent: {
      type: String,
    },
    ipAddress: {
      type: String,
    },
    status: {
      type: String,
      enum: ['new', 'acknowledged', 'in-progress', 'resolved', 'closed'],
      required: true,
      default: 'new',
    },
    priority: {
      type: String,
      enum: ['low', 'medium', 'high', 'critical'],
    },
    assignedTo: {
      type: String,
      ref: 'User',
    },
    resolution: {
      type: String,
      maxlength: 2000,
    },
  },
  {
    timestamps: true,
    collection: 'feedback',
  }
);

// Indexes
FeedbackSchema.index({ type: 1, status: 1 });
FeedbackSchema.index({ category: 1, status: 1 });
FeedbackSchema.index({ status: 1, createdAt: -1 });
FeedbackSchema.index({ userId: 1, createdAt: -1 });
FeedbackSchema.index({ rating: 1 });

const Feedback = mongoose.model<IFeedback>('Feedback', FeedbackSchema);

export default Feedback;

