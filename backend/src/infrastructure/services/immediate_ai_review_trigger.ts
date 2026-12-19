import { inject, injectable } from 'tsyringe';
import type { IReviewBusinessApplicationUseCase } from '../../application/usecases/interfaces/ai_review/review_business_application_usecase_interface.js';
import type { IAiReviewTrigger } from '../../domain/services/ai_review_trigger.interface.js';
import type { IAppLogger } from '../../domain/services/app_logger.interface.js';
import { toSafeErrorMessage } from '../../shared/error/ai_review_error.js';

@injectable()
export class ImmediateAiReviewTrigger implements IAiReviewTrigger {
  constructor(
    @inject('IReviewBusinessApplicationUseCase')
    private _reviewBusinessApplicationUseCase: IReviewBusinessApplicationUseCase,
    @inject('IAppLogger')
    private _logger: IAppLogger,
  ) {}

  trigger(applicationUUID: string): void {
    setImmediate(() => {
      this._reviewBusinessApplicationUseCase.execute({ applicationUUID }).catch((error: unknown) => {
        this._logger.error(`AI review trigger failed for ${applicationUUID}: ${toSafeErrorMessage(error)}`);
      });
    });
  }
}
