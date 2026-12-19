export enum Role {
  BUSINESS = 'business',
  REVIEWER = 'reviewer',
}

export enum ApplicationStatus {
  DRAFT = 'draft',
  SUBMITTED = 'submitted',
  AI_REVIEW_IN_PROGRESS = 'ai_review_in_progress',
  AI_REVIEWED = 'ai_reviewed',
  AI_FAILED = 'ai_failed',
  APPROVED = 'approved',
  REJECTED = 'rejected',
}

export enum ApplicationDecision {
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
}

export enum ApplicationAiReviewStatus {
  NOT_STARTED = 'NOT_STARTED',
  PENDING = 'PENDING',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
  FAILED = 'FAILED',
}

export enum AiReviewStatus {
  COMPLETED = 'COMPLETED',
  FAILED = 'FAILED',
}

export enum AiProvider {
  GROQ = 'GROQ',
  MOCK = 'MOCK',
}

export enum AiRecommendation {
  LIKELY_APPROVE = 'LIKELY_APPROVE',
  NEEDS_ATTENTION = 'NEEDS_ATTENTION',
  LIKELY_REJECT = 'LIKELY_REJECT',
  MANUAL_REVIEW = 'MANUAL_REVIEW',
}

export enum RiskLevel {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
}

export enum FieldCheckStatus {
  MATCH = 'MATCH',
  MISMATCH = 'MISMATCH',
  NOT_FOUND = 'NOT_FOUND',
}

export enum AiReviewFieldName {
  BUSINESS_NAME = 'businessName',
  REGISTRATION_NUMBER = 'registrationNumber',
  REGISTRATION_EXPIRY_DATE = 'registrationExpiryDate',
  OWNER_NAME = 'ownerName',
}

export enum AiReviewStep {
  CLAIMED = 'CLAIMED',
  PRECHECKS_DONE = 'PRECHECKS_DONE',
  DOCUMENT_FETCHED = 'DOCUMENT_FETCHED',
  CONTENT_EXTRACTED = 'CONTENT_EXTRACTED',
  MODEL_CALLED = 'MODEL_CALLED',
  OUTPUT_VALIDATED = 'OUTPUT_VALIDATED',
  SAVED = 'SAVED',
  FAILED = 'FAILED',
}

export enum AiReviewStepStatus {
  OK = 'OK',
  FAILED = 'FAILED',
  SKIPPED = 'SKIPPED',
}

export enum AiMode {
  LIVE = 'live',
  MOCK = 'mock',
}
