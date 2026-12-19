import mongoose, { model, Document, Types } from 'mongoose';
import { AiReviewSchema } from '../schemas/ai_review_schema.js';
import type { AiReviewMongoBase } from '../types/ai_review_mongo_base.js';

export interface IAiReviewModel extends AiReviewMongoBase, Document {
  _id: Types.ObjectId;
}

export const AiReviewModel = mongoose.models.AiReview || model<IAiReviewModel>('AiReview', AiReviewSchema);
