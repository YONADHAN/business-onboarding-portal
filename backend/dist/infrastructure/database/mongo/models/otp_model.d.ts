import mongoose, { Document, Types } from 'mongoose';
import type { OtpMongoBase } from '../types/otp_mongo_base.js';
export interface IOtpModel extends OtpMongoBase, Document {
    _id: Types.ObjectId;
}
export declare const OtpModel: mongoose.Model<any, {}, {}, {}, any, any, any> | mongoose.Model<IOtpModel, {}, {}, {}, Document<unknown, {}, IOtpModel, {}, mongoose.DefaultSchemaOptions> & IOtpModel & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, IOtpModel & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}>;
//# sourceMappingURL=otp_model.d.ts.map