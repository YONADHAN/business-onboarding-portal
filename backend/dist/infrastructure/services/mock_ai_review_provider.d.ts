import type { AiReviewDocumentKind, AiReviewInput, IAiReviewProvider } from '../../domain/services/ai_review_provider.interface.js';
import { AiProvider } from '../../shared/constants/enum.js';
export declare class MockAiReviewProvider implements IAiReviewProvider {
    readonly name = AiProvider.MOCK;
    modelFor(_kind: AiReviewDocumentKind): string;
    review(input: AiReviewInput): Promise<unknown>;
}
//# sourceMappingURL=mock_ai_review_provider.d.ts.map