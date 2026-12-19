import mongoose, { Document, Types } from 'mongoose';
import type { CounterMongoBase } from '../types/counter_mongo_base.js';
export interface ICounterModel extends CounterMongoBase, Document {
    _id: Types.ObjectId;
}
export declare const CounterModel: mongoose.Model<any, {}, {}, {}, any, any, any> | mongoose.Model<ICounterModel, {}, {}, {}, Document<unknown, {}, ICounterModel, {}, mongoose.DefaultSchemaOptions> & ICounterModel & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, ICounterModel & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}>;
//# sourceMappingURL=counter_model.d.ts.map