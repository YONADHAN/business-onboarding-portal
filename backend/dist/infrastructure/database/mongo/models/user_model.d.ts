import mongoose, { Document, Types } from 'mongoose';
import type { UserMongoBase } from '../types/user_mongo_base.js';
export interface IUserModel extends UserMongoBase, Document {
    _id: Types.ObjectId;
}
export declare const UserModel: mongoose.Model<any, {}, {}, {}, any, any, any> | mongoose.Model<IUserModel, {}, {}, {}, Document<unknown, {}, IUserModel, {}, mongoose.DefaultSchemaOptions> & IUserModel & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, IUserModel & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}>;
//# sourceMappingURL=user_model.d.ts.map