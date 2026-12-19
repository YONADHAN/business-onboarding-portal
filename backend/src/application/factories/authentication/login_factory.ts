import { inject, injectable } from 'tsyringe';
import { ERROR_MESSAGES, HTTP_STATUS_CODE } from '../../../shared/constants/constants.js';
import { Role } from '../../../shared/constants/enum.js';
import { CustomError } from '../../../shared/error/customErrorHandler.js';
import type { ILoginStrategy } from '../../strategies/interfaces/authentication/login_strategy.interface.js';
import type { IBusinessLoginStrategy } from '../../strategies/interfaces/authentication/login_strategy_for_business.interface.js';
import type { IReviewerLoginStrategy } from '../../strategies/interfaces/authentication/login_strategy_for_reviewer.interface.js';
import type { ILoginFactory } from './login_factory.interface.js';

@injectable()
export class LoginFactory implements ILoginFactory {
  constructor(
    @inject('IBusinessLoginStrategy')
    private _businessLoginStrategy: IBusinessLoginStrategy,
    @inject('IReviewerLoginStrategy')
    private _reviewerLoginStrategy: IReviewerLoginStrategy,
  ) { }

  getStrategy(role: string): ILoginStrategy {
    switch (role) {
      case Role.BUSINESS:
        return this._businessLoginStrategy;
      case Role.REVIEWER:
        return this._reviewerLoginStrategy;
      default:
        throw new CustomError(
          ERROR_MESSAGES.INVALID_ROLE,
          HTTP_STATUS_CODE.BAD_REQUEST,
        );
    }
  }
}
