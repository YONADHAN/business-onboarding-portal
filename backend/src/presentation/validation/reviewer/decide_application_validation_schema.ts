import { z } from 'zod';
import {
  DECISION_NOTE_MAX_LENGTH,
  DECISION_NOTE_MIN_LENGTH,
} from '../../../domain/policies/application_decision_policy.js';
import { ApplicationDecision } from '../../../shared/constants/enum.js';

export const decideApplicationValidationSchema = z
  .object({
    decision: z.enum(ApplicationDecision, { message: 'Decision must be APPROVED or REJECTED' }),
    note: z
      .string()
      .trim()
      .max(DECISION_NOTE_MAX_LENGTH, { message: `Note must be at most ${DECISION_NOTE_MAX_LENGTH} characters` })
      .optional()
      .transform((note) => (note && note.length > 0 ? note : null)),
  })
  .refine(
    (data) => data.decision !== ApplicationDecision.REJECTED || (data.note?.length ?? 0) >= DECISION_NOTE_MIN_LENGTH,
    { message: `A note of at least ${DECISION_NOTE_MIN_LENGTH} characters is required to reject`, path: ['note'] },
  );
