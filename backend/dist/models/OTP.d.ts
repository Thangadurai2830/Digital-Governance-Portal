import mongoose, { Document } from 'mongoose';
export interface IOTP extends Document {
    email: string;
    otp: string;
    type: 'registration' | 'password_reset' | 'email_verification';
    expiresAt: Date;
    verified: boolean;
    createdAt: Date;
}
declare const OTP: mongoose.Model<IOTP, {}, {}, {}, mongoose.Document<unknown, {}, IOTP, {}, mongoose.DefaultSchemaOptions> & IOTP & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, IOTP>;
export default OTP;
