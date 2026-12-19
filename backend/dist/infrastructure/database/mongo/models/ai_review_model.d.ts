import mongoose, { Document, Types } from 'mongoose';
import type { AiReviewMongoBase } from '../types/ai_review_mongo_base.js';
export interface IAiReviewModel extends AiReviewMongoBase, Document {
    _id: Types.ObjectId;
}
export declare const AiReviewModel: mongoose.Model<any, {}, {}, {}, any, any, any> | mongoose.Model<IAiReviewModel, {}, {}, {}, Document<unknown, {}, IAiReviewModel, {}, mongoose.DefaultSchemaOptions> & IAiReviewModel & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, IAiReviewModel & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}>;
//# sourceMappingURL=ai_review_model.d.ts.map