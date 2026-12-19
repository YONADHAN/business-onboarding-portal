import mongoose, { Document, Types } from 'mongoose';
import type { BusinessApplicationMongoBase } from '../types/business_application_mongo_base.js';
export interface IBusinessApplicationModel extends BusinessApplicationMongoBase, Document {
    _id: Types.ObjectId;
}
export declare const BusinessApplicationModel: mongoose.Model<any, {}, {}, {}, any, any, any> | mongoose.Model<IBusinessApplicationModel, {}, {}, {}, Document<unknown, {}, IBusinessApplicationModel, {}, mongoose.DefaultSchemaOptions> & IBusinessApplicationModel & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, IBusinessApplicationModel & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}>;
//# sourceMappingURL=business_application_model.d.ts.map