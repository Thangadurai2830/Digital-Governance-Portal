import mongoose, { Document } from 'mongoose';
export interface IFeedback extends Document {
    userId?: string;
    type: 'bug' | 'feature' | 'improvement' | 'complaint' | 'compliment';
    category: 'ui' | 'functionality' | 'performance' | 'security' | 'other';
    title: string;
    description: string;
    rating?: number;
    page?: string;
    userAgent?: string;
    ipAddress?: string;
    status: 'new' | 'acknowledged' | 'in-progress' | 'resolved' | 'closed';
    priority?: 'low' | 'medium' | 'high' | 'critical';
    assignedTo?: string;
    resolution?: string;
    createdAt: Date;
    updatedAt: Date;
}
declare const Feedback: mongoose.Model<IFeedback, {}, {}, {}, mongoose.Document<unknown, {}, IFeedback, {}, mongoose.DefaultSchemaOptions> & IFeedback & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, IFeedback>;
export default Feedback;
