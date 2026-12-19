import mongoose, { model, Document, Types } from 'mongoose';
import { AiReviewSchema } from '../schemas/ai_review_schema.js';
export const AiReviewModel = mongoose.models.AiReview || model('AiReview', AiReviewSchema);
//# sourceMappingURL=ai_review_model.js.map