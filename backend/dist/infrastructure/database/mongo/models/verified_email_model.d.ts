import mongoose, { Document, Types } from 'mongoose';
import type { VerifiedEmailMongoBase } from '../types/verified_email_mongo_base.js';
export interface IVerifiedEmailModel extends VerifiedEmailMongoBase, Document {
    _id: Types.ObjectId;
}
export declare const VerifiedEmailModel: mongoose.Model<any, {}, {}, {}, any, any, any> | mongoose.Model<IVerifiedEmailModel, {}, {}, {}, Document<unknown, {}, IVerifiedEmailModel, {}, mongoose.DefaultSchemaOptions> & IVerifiedEmailModel & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, IVerifiedEmailModel & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}>;
//# sourceMappingURL=verified_email_model.d.ts.map