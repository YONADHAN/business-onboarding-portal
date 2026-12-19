import mongoose, { model, Document, Types } from 'mongoose';
import { BusinessApplicationSchema } from '../schemas/business_application_schema.js';
import type { BusinessApplicationMongoBase } from '../types/business_application_mongo_base.js';

export interface IBusinessApplicationModel extends BusinessApplicationMongoBase, Document {
  _id: Types.ObjectId;
}

export const BusinessApplicationModel =
  mongoose.models.BusinessApplication ||
  model<IBusinessApplicationModel>('BusinessApplication', BusinessApplicationSchema);
