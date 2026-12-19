import { container } from 'tsyringe';
import { BusinessLoginStrategy } from '../../application/strategies/implementations/authentication/login/login_strategy_for_business.js';
import { ReviewerLoginStrategy } from '../../application/strategies/implementations/authentication/login/login_stategy_for_reviewer.js';
export class StrategyRegistry {
    static registerStrategies() {
        container.register('IBusinessLoginStrategy', {
            useClass: BusinessLoginStrategy,
        });
        container.register('IReviewerLoginStrategy', {
            useClass: ReviewerLoginStrategy,
        });
    }
}
//# sourceMappingURL=strategy_registry.js.map