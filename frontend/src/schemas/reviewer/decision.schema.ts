import { z } from 'zod';
import { ApplicationDecision } from '@/contracts/business_application/business_application.response';

export const DECISION_NOTE_MIN_LENGTH = 5;
export const DECISION_NOTE_MAX_LENGTH = 1000;

export const decisionSchema = z
  .object({
    decision: z.enum([ApplicationDecision.APPROVED, ApplicationDecision.REJECTED]),
    note: z
      .string()
      .trim()
      .max(DECISION_NOTE_MAX_LENGTH, { message: `Note must be at most ${DECISION_NOTE_MAX_LENGTH} characters` }),
  })
  .refine(
    (values) => values.decision !== ApplicationDecision.REJECTED || values.note.length >= DECISION_NOTE_MIN_LENGTH,
    { message: `A note of at least ${DECISION_NOTE_MIN_LENGTH} characters is required to reject`, path: ['note'] },
  );

export type DecisionFormValues = z.infer<typeof decisionSchema>;
