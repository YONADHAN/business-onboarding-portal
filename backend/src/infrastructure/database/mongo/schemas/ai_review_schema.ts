import { Schema } from 'mongoose';
import {
  AiProvider,
  AiRecommendation,
  AiReviewFieldName,
  AiReviewStatus,
  AiReviewStep,
  AiReviewStepStatus,
  FieldCheckStatus,
  RiskLevel,
} from '../../../../shared/constants/enum.js';
import type { IAiReviewModel } from '../models/ai_review_model.js';
import type {
  AiReviewFieldCheckMongoBase,
  AiReviewIssueMongoBase,
  AiReviewStepMongoBase,
} from '../types/ai_review_mongo_base.js';

const FieldCheckSchema = new Schema<AiReviewFieldCheckMongoBase>(
  {
    field: { type: String, enum: Object.values(AiReviewFieldName), required: true },
    submittedValue: { type: String, default: '' },
    documentValue: { type: String, default: null },
    result: { type: String, enum: Object.values(FieldCheckStatus), required: true },
    note: { type: String, default: '' },
  },
  { _id: false },
);

const IssueSchema = new Schema<AiReviewIssueMongoBase>(
  {
    severity: { type: String, enum: Object.values(RiskLevel), required: true },
    code: { type: String, required: true },
    message: { type: String, required: true },
  },
  { _id: false },
);

const StepSchema = new Schema<AiReviewStepMongoBase>(
  {
    step: { type: String, enum: Object.values(AiReviewStep), required: true },
    status: { type: String, enum: Object.values(AiReviewStepStatus), required: true },
    at: { type: Date, required: true },
    detail: { type: String, default: '' },
  },
  { _id: false },
);

export const AiReviewSchema: Schema<IAiReviewModel> = new Schema<IAiReviewModel>(
  {
    aiReviewUUID: { type: String, required: true, unique: true },
    applicationUUID: { type: String, required: true, index: true },
    provider: { type: String, enum: Object.values(AiProvider), required: true },
    aiModel: { type: String, required: true },
    status: { type: String, enum: Object.values(AiReviewStatus), required: true },
    recommendation: { type: String, enum: Object.values(AiRecommendation), required: true },
    riskLevel: { type: String, enum: Object.values(RiskLevel), required: true },
    confidence: { type: Number, min: 0, max: 1, required: true },
    summary: { type: String, required: true },
    documentReadable: { type: Boolean, required: true },
    fieldChecks: { type: [FieldCheckSchema], default: [] },
    issues: { type: [IssueSchema], default: [] },
    steps: { type: [StepSchema], default: [] },
    reviewedAt: { type: Date, required: true },
    errorReason: { type: String, default: null },
  },
  {
    timestamps: true,
  },
);
