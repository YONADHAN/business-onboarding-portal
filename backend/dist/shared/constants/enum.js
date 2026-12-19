export var Role;
(function (Role) {
    Role["BUSINESS"] = "business";
    Role["REVIEWER"] = "reviewer";
})(Role || (Role = {}));
export var ApplicationStatus;
(function (ApplicationStatus) {
    ApplicationStatus["DRAFT"] = "draft";
    ApplicationStatus["SUBMITTED"] = "submitted";
    ApplicationStatus["AI_REVIEW_IN_PROGRESS"] = "ai_review_in_progress";
    ApplicationStatus["AI_REVIEWED"] = "ai_reviewed";
    ApplicationStatus["AI_FAILED"] = "ai_failed";
    ApplicationStatus["APPROVED"] = "approved";
    ApplicationStatus["REJECTED"] = "rejected";
})(ApplicationStatus || (ApplicationStatus = {}));
export var ApplicationDecision;
(function (ApplicationDecision) {
    ApplicationDecision["APPROVED"] = "APPROVED";
    ApplicationDecision["REJECTED"] = "REJECTED";
})(ApplicationDecision || (ApplicationDecision = {}));
export var ApplicationAiReviewStatus;
(function (ApplicationAiReviewStatus) {
    ApplicationAiReviewStatus["NOT_STARTED"] = "NOT_STARTED";
    ApplicationAiReviewStatus["PENDING"] = "PENDING";
    ApplicationAiReviewStatus["IN_PROGRESS"] = "IN_PROGRESS";
    ApplicationAiReviewStatus["COMPLETED"] = "COMPLETED";
    ApplicationAiReviewStatus["FAILED"] = "FAILED";
})(ApplicationAiReviewStatus || (ApplicationAiReviewStatus = {}));
export var AiReviewStatus;
(function (AiReviewStatus) {
    AiReviewStatus["COMPLETED"] = "COMPLETED";
    AiReviewStatus["FAILED"] = "FAILED";
})(AiReviewStatus || (AiReviewStatus = {}));
export var AiProvider;
(function (AiProvider) {
    AiProvider["GROQ"] = "GROQ";
    AiProvider["MOCK"] = "MOCK";
})(AiProvider || (AiProvider = {}));
export var AiRecommendation;
(function (AiRecommendation) {
    AiRecommendation["LIKELY_APPROVE"] = "LIKELY_APPROVE";
    AiRecommendation["NEEDS_ATTENTION"] = "NEEDS_ATTENTION";
    AiRecommendation["LIKELY_REJECT"] = "LIKELY_REJECT";
    AiRecommendation["MANUAL_REVIEW"] = "MANUAL_REVIEW";
})(AiRecommendation || (AiRecommendation = {}));
export var RiskLevel;
(function (RiskLevel) {
    RiskLevel["LOW"] = "LOW";
    RiskLevel["MEDIUM"] = "MEDIUM";
    RiskLevel["HIGH"] = "HIGH";
})(RiskLevel || (RiskLevel = {}));
export var FieldCheckStatus;
(function (FieldCheckStatus) {
    FieldCheckStatus["MATCH"] = "MATCH";
    FieldCheckStatus["MISMATCH"] = "MISMATCH";
    FieldCheckStatus["NOT_FOUND"] = "NOT_FOUND";
})(FieldCheckStatus || (FieldCheckStatus = {}));
export var AiReviewFieldName;
(function (AiReviewFieldName) {
    AiReviewFieldName["BUSINESS_NAME"] = "businessName";
    AiReviewFieldName["REGISTRATION_NUMBER"] = "registrationNumber";
    AiReviewFieldName["REGISTRATION_EXPIRY_DATE"] = "registrationExpiryDate";
    AiReviewFieldName["OWNER_NAME"] = "ownerName";
})(AiReviewFieldName || (AiReviewFieldName = {}));
export var AiReviewStep;
(function (AiReviewStep) {
    AiReviewStep["CLAIMED"] = "CLAIMED";
    AiReviewStep["PRECHECKS_DONE"] = "PRECHECKS_DONE";
    AiReviewStep["DOCUMENT_FETCHED"] = "DOCUMENT_FETCHED";
    AiReviewStep["CONTENT_EXTRACTED"] = "CONTENT_EXTRACTED";
    AiReviewStep["MODEL_CALLED"] = "MODEL_CALLED";
    AiReviewStep["OUTPUT_VALIDATED"] = "OUTPUT_VALIDATED";
    AiReviewStep["SAVED"] = "SAVED";
    AiReviewStep["FAILED"] = "FAILED";
})(AiReviewStep || (AiReviewStep = {}));
export var AiReviewStepStatus;
(function (AiReviewStepStatus) {
    AiReviewStepStatus["OK"] = "OK";
    AiReviewStepStatus["FAILED"] = "FAILED";
    AiReviewStepStatus["SKIPPED"] = "SKIPPED";
})(AiReviewStepStatus || (AiReviewStepStatus = {}));
export var AiMode;
(function (AiMode) {
    AiMode["LIVE"] = "live";
    AiMode["MOCK"] = "mock";
})(AiMode || (AiMode = {}));
//# sourceMappingURL=enum.js.map