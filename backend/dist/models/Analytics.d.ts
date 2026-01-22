import mongoose, { Document } from 'mongoose';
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
declare const Analytics: mongoose.Model<IAnalytics, {}, {}, {}, mongoose.Document<unknown, {}, IAnalytics, {}, mongoose.DefaultSchemaOptions> & IAnalytics & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, IAnalytics>;
export default Analytics;
