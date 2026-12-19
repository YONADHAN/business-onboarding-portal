import { z } from 'zod';
import { AI_REVIEW_SUMMARY_MAX_LENGTH } from '../../../shared/constants/constants.js';
import {
  AiProvider,
  AiRecommendation,
  AiReviewFieldName,
  AiReviewStatus,
  AiReviewStep,
  AiReviewStepStatus,
  FieldCheckStatus,
  RiskLevel,
} from '../../../shared/constants/enum.js';

const toUpperCaseToken = (value: unknown): unknown =>
  typeof value === 'string' ? value.trim().toUpperCase().replace(/[\s-]+/g, '_') : value;

const recommendationSchema = z.preprocess(toUpperCaseToken, z.enum(AiRecommendation));
const riskLevelSchema = z.preprocess(toUpperCaseToken, z.enum(RiskLevel));
const fieldCheckStatusSchema = z.preprocess(toUpperCaseToken, z.enum(FieldCheckStatus));

const confidenceSchema = z.coerce
  .number()
  .refine((value) => Number.isFinite(value), { message: 'Confidence must be a number' })
  .transform((value) => {
    const normalized = value > 1 && value <= 100 ? value / 100 : value;
    return Math.min(1, Math.max(0, normalized));
  });

const summarySchema = z
  .string()
  .trim()
  .min(1)
  .transform((value) => value.slice(0, AI_REVIEW_SUMMARY_MAX_LENGTH));

const fieldCheckSchema = z.object({
  field: z.enum(AiReviewFieldName),
  submittedValue: z.coerce.string(),
  documentValue: z
    .union([z.string(), z.number()])
    .nullish()
    .transform((value) => (value === null || value === undefined ? null : String(value))),
  result: fieldCheckStatusSchema,
  note: z
    .string()
    .transform((value) => value.slice(0, 300))
    .default(''),
});

const issueSchema = z.object({
  severity: riskLevelSchema,
  code: z
    .string()
    .trim()
    .min(1)
    .transform((value) => value.toUpperCase().replace(/[^A-Z0-9]+/g, '_').slice(0, 60)),
  message: z
    .string()
    .trim()
    .min(1)
    .transform((value) => value.slice(0, 500)),
});

const stepSchema = z.object({
  step: z.enum(AiReviewStep),
  status: z.enum(AiReviewStepStatus),
  at: z.date(),
  detail: z.string().transform((value) => value.slice(0, 500)),
});

export const aiReviewModelOutputSchema = z.object({
  recommendation: recommendationSchema,
  riskLevel: riskLevelSchema,
  confidence: confidenceSchema,
  summary: summarySchema,
  documentReadable: z.boolean(),
  fieldChecks: z.array(fieldCheckSchema).transform((checks) => checks.slice(0, 10)),
  issues: z.array(issueSchema).transform((issues) => issues.slice(0, 20)),
});

export const aiReviewResultSchema = aiReviewModelOutputSchema.extend({
  provider: z.enum(AiProvider),
  model: z.string().trim().min(1),
  status: z.enum(AiReviewStatus),
  steps: z.array(stepSchema),
  reviewedAt: z.date(),
  errorReason: z.string().nullable(),
});

export type AiReviewModelOutput = z.infer<typeof aiReviewModelOutputSchema>;
export type AiReviewResult = z.infer<typeof aiReviewResultSchema>;
