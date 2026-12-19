import { z } from 'zod';
import { AiProvider, AiRecommendation, AiReviewFieldName, AiReviewStatus, AiReviewStep, AiReviewStepStatus, FieldCheckStatus, RiskLevel } from '../../../shared/constants/enum.js';
export declare const aiReviewModelOutputSchema: z.ZodObject<{
    recommendation: z.ZodPreprocess<z.ZodEnum<typeof AiRecommendation>, unknown>;
    riskLevel: z.ZodPreprocess<z.ZodEnum<typeof RiskLevel>, unknown>;
    confidence: z.ZodPipe<z.ZodCoercedNumber<unknown>, z.ZodTransform<number, number>>;
    summary: z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>;
    documentReadable: z.ZodBoolean;
    fieldChecks: z.ZodPipe<z.ZodArray<z.ZodObject<{
        field: z.ZodEnum<typeof AiReviewFieldName>;
        submittedValue: z.ZodCoercedString<unknown>;
        documentValue: z.ZodPipe<z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodString, z.ZodNumber]>>>, z.ZodTransform<string | null, string | number | null | undefined>>;
        result: z.ZodPreprocess<z.ZodEnum<typeof FieldCheckStatus>, unknown>;
        note: z.ZodDefault<z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>>;
    }, z.core.$strip>>, z.ZodTransform<{
        field: AiReviewFieldName;
        submittedValue: string;
        documentValue: string | null;
        result: FieldCheckStatus;
        note: string;
    }[], {
        field: AiReviewFieldName;
        submittedValue: string;
        documentValue: string | null;
        result: FieldCheckStatus;
        note: string;
    }[]>>;
    issues: z.ZodPipe<z.ZodArray<z.ZodObject<{
        severity: z.ZodPreprocess<z.ZodEnum<typeof RiskLevel>, unknown>;
        code: z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>;
        message: z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>;
    }, z.core.$strip>>, z.ZodTransform<{
        severity: RiskLevel;
        code: string;
        message: string;
    }[], {
        severity: RiskLevel;
        code: string;
        message: string;
    }[]>>;
}, z.core.$strip>;
export declare const aiReviewResultSchema: z.ZodObject<{
    recommendation: z.ZodPreprocess<z.ZodEnum<typeof AiRecommendation>, unknown>;
    riskLevel: z.ZodPreprocess<z.ZodEnum<typeof RiskLevel>, unknown>;
    confidence: z.ZodPipe<z.ZodCoercedNumber<unknown>, z.ZodTransform<number, number>>;
    summary: z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>;
    documentReadable: z.ZodBoolean;
    fieldChecks: z.ZodPipe<z.ZodArray<z.ZodObject<{
        field: z.ZodEnum<typeof AiReviewFieldName>;
        submittedValue: z.ZodCoercedString<unknown>;
        documentValue: z.ZodPipe<z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodString, z.ZodNumber]>>>, z.ZodTransform<string | null, string | number | null | undefined>>;
        result: z.ZodPreprocess<z.ZodEnum<typeof FieldCheckStatus>, unknown>;
        note: z.ZodDefault<z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>>;
    }, z.core.$strip>>, z.ZodTransform<{
        field: AiReviewFieldName;
        submittedValue: string;
        documentValue: string | null;
        result: FieldCheckStatus;
        note: string;
    }[], {
        field: AiReviewFieldName;
        submittedValue: string;
        documentValue: string | null;
        result: FieldCheckStatus;
        note: string;
    }[]>>;
    issues: z.ZodPipe<z.ZodArray<z.ZodObject<{
        severity: z.ZodPreprocess<z.ZodEnum<typeof RiskLevel>, unknown>;
        code: z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>;
        message: z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>;
    }, z.core.$strip>>, z.ZodTransform<{
        severity: RiskLevel;
        code: string;
        message: string;
    }[], {
        severity: RiskLevel;
        code: string;
        message: string;
    }[]>>;
    provider: z.ZodEnum<typeof AiProvider>;
    model: z.ZodString;
    status: z.ZodEnum<typeof AiReviewStatus>;
    steps: z.ZodArray<z.ZodObject<{
        step: z.ZodEnum<typeof AiReviewStep>;
        status: z.ZodEnum<typeof AiReviewStepStatus>;
        at: z.ZodDate;
        detail: z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>;
    }, z.core.$strip>>;
    reviewedAt: z.ZodDate;
    errorReason: z.ZodNullable<z.ZodString>;
}, z.core.$strip>;
export type AiReviewModelOutput = z.infer<typeof aiReviewModelOutputSchema>;
export type AiReviewResult = z.infer<typeof aiReviewResultSchema>;
//# sourceMappingURL=ai_review_result_schema.d.ts.map