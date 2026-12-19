import { Schema } from 'mongoose';
import { ApplicationDecision, ApplicationStatus } from '../../../../shared/constants/enum.js';
import type { IBusinessApplicationModel } from '../models/business_application_model.js';
import type { BusinessApplicationDocumentMongoBase } from '../types/business_application_mongo_base.js';

const BusinessApplicationDocumentSchema = new Schema<BusinessApplicationDocumentMongoBase>(
  {
    url: { type: String, required: true },
    publicId: { type: String, required: true },
    resourceType: { type: String, required: true },
    fileName: { type: String, required: true },
    mimeType: { type: String, required: true },
  },
  { _id: false },
);

export const BusinessApplicationSchema = new Schema<IBusinessApplicationModel>(
  {
    applicationUUID: {
      type: String,
      required: true,
      unique: true,
    },
    userUUID: {
      type: String,
      required: true,
      index: true,
    },
    businessName: {
      type: String,
      required: true,
      trim: true,
    },
    registrationNumber: {
      type: String,
      required: true,
      trim: true,
    },
    registrationExpiryDate: {
      type: Date,
      required: true,
    },
    ownerName: {
      type: String,
      required: true,
      trim: true,
    },
    contactEmail: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },
    document: {
      type: BusinessApplicationDocumentSchema,
      default: null,
    },
    status: {
      type: String,
      enum: Object.values(ApplicationStatus),
      default: ApplicationStatus.DRAFT,
      index: true,
    },
    decision: {
      type: String,
      enum: [...Object.values(ApplicationDecision), null],
      default: null,
    },
    decisionNote: {
      type: String,
      default: null,
    },
    decidedBy: {
      type: String,
      default: null,
    },
    decidedByName: {
      type: String,
      default: null,
    },
    decidedAt: {
      type: Date,
      default: null,
    },
    submittedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  },
);
