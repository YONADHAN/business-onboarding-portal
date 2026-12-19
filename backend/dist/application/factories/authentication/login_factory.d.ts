import type { ILoginStrategy } from '../../strategies/interfaces/authentication/login_strategy.interface.js';
import type { IBusinessLoginStrategy } from '../../strategies/interfaces/authentication/login_strategy_for_business.interface.js';
import type { IReviewerLoginStrategy } from '../../strategies/interfaces/authentication/login_strategy_for_reviewer.interface.js';
import type { ILoginFactory } from './login_factory.interface.js';
export declare class LoginFactory implements ILoginFactory {
    private _businessLoginStrategy;
    private _reviewerLoginStrategy;
    constructor(_businessLoginStrategy: IBusinessLoginStrategy, _reviewerLoginStrategy: IReviewerLoginStrategy);
    getStrategy(role: string): ILoginStrategy;
}
//# sourceMappingURL=login_factory.d.ts.map