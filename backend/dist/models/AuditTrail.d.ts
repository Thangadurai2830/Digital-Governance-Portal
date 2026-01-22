import mongoose, { Document } from 'mongoose';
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
declare const AuditTrail: mongoose.Model<IAuditTrail, {}, {}, {}, mongoose.Document<unknown, {}, IAuditTrail, {}, mongoose.DefaultSchemaOptions> & IAuditTrail & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, IAuditTrail>;
export default AuditTrail;
