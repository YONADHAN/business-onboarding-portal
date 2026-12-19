import type { ChatCompletion, ChatCompletionCreateParamsNonStreaming } from 'groq-sdk/resources/chat/completions';
import type { AiReviewDocumentKind, AiReviewInput, IAiReviewProvider } from '../../domain/services/ai_review_provider.interface.js';
import { AiProvider } from '../../shared/constants/enum.js';
import { AiReviewError } from '../../shared/error/ai_review_error.js';
export interface IGroqChatClient {
    chat: {
        completions: {
            create(body: ChatCompletionCreateParamsNonStreaming): PromiseLike<ChatCompletion>;
        };
    };
}
export interface GroqAiReviewProviderSettings {
    textModel: string;
    visionModel: string;
}
export declare const mapGroqError: (error: unknown) => AiReviewError;
export declare class GroqAiReviewProvider implements IAiReviewProvider {
    private readonly _client;
    private readonly _settings;
    readonly name = AiProvider.GROQ;
    constructor(_client: IGroqChatClient, _settings: GroqAiReviewProviderSettings);
    modelFor(kind: AiReviewDocumentKind): string;
    review(input: AiReviewInput): Promise<unknown>;
    private buildUserContent;
}
//# sourceMappingURL=groq_ai_review_provider.d.ts.map