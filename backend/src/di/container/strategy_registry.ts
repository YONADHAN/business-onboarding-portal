import { container } from 'tsyringe';

import type { IBusinessLoginStrategy } from '../../application/strategies/interfaces/authentication/login_strategy_for_business.interface.js';
import { BusinessLoginStrategy } from '../../application/strategies/implementations/authentication/login/login_strategy_for_business.js';
import type { IReviewerLoginStrategy } from '../../application/strategies/interfaces/authentication/login_strategy_for_reviewer.interface.js';
import { ReviewerLoginStrategy } from '../../application/strategies/implementations/authentication/login/login_stategy_for_reviewer.js';

export class StrategyRegistry {
  static registerStrategies(): void {
    container.register<IBusinessLoginStrategy>('IBusinessLoginStrategy', {
      useClass: BusinessLoginStrategy,
    });

    container.register<IReviewerLoginStrategy>('IReviewerLoginStrategy', {
      useClass: ReviewerLoginStrategy,
    });
  }
}
