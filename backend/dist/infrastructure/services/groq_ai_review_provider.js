import { APIConnectionTimeoutError } from 'groq-sdk';
import { buildAiReviewSystemPrompt, buildAiReviewUserPrompt } from '../../shared/constants/ai_review_prompt.js';
import { AI_REVIEW_ERROR_REASONS, AI_REVIEW_MAX_COMPLETION_TOKENS } from '../../shared/constants/constants.js';
import { AiProvider } from '../../shared/constants/enum.js';
import { AiReviewError } from '../../shared/error/ai_review_error.js';
const getStatusCode = (error) => typeof error === 'object' && error !== null && 'status' in error && typeof error.status === 'number'
    ? error.status
    : undefined;
const getMessage = (error) => (error instanceof Error ? error.message : '');
export const mapGroqError = (error) => {
    if (error instanceof AiReviewError) {
        return error;
    }
    const status = getStatusCode(error);
    const message = getMessage(error);
    if (status === 429) {
        return new AiReviewError(AI_REVIEW_ERROR_REASONS.RATE_LIMITED);
    }
    if (status === 401) {
        return new AiReviewError(AI_REVIEW_ERROR_REASONS.AUTH_FAILED);
    }
    if (status === 404 || /decommission|model_not_found|does not exist/i.test(message)) {
        return new AiReviewError(AI_REVIEW_ERROR_REASONS.MODEL_UNAVAILABLE);
    }
    if (error instanceof APIConnectionTimeoutError || /timed? ?out/i.test(message)) {
        return new AiReviewError(AI_REVIEW_ERROR_REASONS.TIMEOUT);
    }
    return new AiReviewError(AI_REVIEW_ERROR_REASONS.SERVICE_ERROR);
};
export class GroqAiReviewProvider {
    _client;
    _settings;
    name = AiProvider.GROQ;
    constructor(_client, _settings) {
        this._client = _client;
        this._settings = _settings;
    }
    modelFor(kind) {
        return kind === 'image' ? this._settings.visionModel : this._settings.textModel;
    }
    async review(input) {
        const model = this.modelFor(input.document.kind);
        let content;
        try {
            const completion = await this._client.chat.completions.create({
                model,
                temperature: 0,
                max_completion_tokens: AI_REVIEW_MAX_COMPLETION_TOKENS,
                response_format: { type: 'json_object' },
                messages: [
                    { role: 'system', content: buildAiReviewSystemPrompt(input.today) },
                    { role: 'user', content: this.buildUserContent(input) },
                ],
            });
            content = completion.choices[0]?.message.content;
        }
        catch (error) {
            throw mapGroqError(error);
        }
        if (!content) {
            throw new AiReviewError(AI_REVIEW_ERROR_REASONS.INVALID_OUTPUT);
        }
        try {
            return JSON.parse(content);
        }
        catch {
            throw new AiReviewError(AI_REVIEW_ERROR_REASONS.INVALID_OUTPUT);
        }
    }
    buildUserContent(input) {
        if (input.document.kind === 'text') {
            return buildAiReviewUserPrompt(input.fields, input.document.text);
        }
        return [
            { type: 'text', text: buildAiReviewUserPrompt(input.fields, null) },
            {
                type: 'image_url',
                image_url: { url: `data:${input.document.mimeType};base64,${input.document.base64}` },
            },
        ];
    }
}
//# sourceMappingURL=groq_ai_review_provider.js.map