import { inject, injectable } from 'tsyringe';
import { assertApplicationFound } from '../../../../domain/policies/application_access_policy.js';
import { assertTransition } from '../../../../domain/policies/application_status_policy.js';
import type { IBusinessApplicationRepository } from '../../../../domain/repositories/business_application/business_application_repository.interface.js';
import type { IAiReviewTrigger } from '../../../../domain/services/ai_review_trigger.interface.js';
import { ERROR_MESSAGES, HTTP_STATUS_CODE } from '../../../../shared/constants/constants.js';
import { ApplicationStatus } from '../../../../shared/constants/enum.js';
import { CustomError } from '../../../../shared/error/customErrorHandler.js';
import type { RetryAiReviewUseCaseRequestDTO } from '../../../dtos/reviewer/retry_ai_review_usecase_dto.js';
import type { IRetryAiReviewUseCase } from '../../interfaces/reviewer/retry_ai_review_usecase_interface.js';

@injectable()
export class RetryAiReviewUseCase implements IRetryAiReviewUseCase {
  constructor(
    @inject('IBusinessApplicationRepository')
    private _businessApplicationRepository: IBusinessApplicationRepository,
    @inject('IAiReviewTrigger')
    private _aiReviewTrigger: IAiReviewTrigger,
  ) {}

  async execute({ applicationUUID }: RetryAiReviewUseCaseRequestDTO): Promise<void> {
    const application = await this._businessApplicationRepository.findOne({ applicationUUID });
    assertApplicationFound(application);

    if (application.status === ApplicationStatus.AI_FAILED) {
      assertTransition(application.status, ApplicationStatus.SUBMITTED);
      const resubmitted = await this._businessApplicationRepository.update(
        { applicationUUID, status: ApplicationStatus.AI_FAILED },
        { status: ApplicationStatus.SUBMITTED },
      );
      if (!resubmitted) {
        throw new CustomError(ERROR_MESSAGES.DECISION_CONFLICT, HTTP_STATUS_CODE.CONFLICT);
      }
    } else if (application.status !== ApplicationStatus.SUBMITTED) {
      throw new CustomError(ERROR_MESSAGES.AI_REVIEW_RETRY_NOT_ALLOWED, HTTP_STATUS_CODE.CONFLICT);
    }

    this._aiReviewTrigger.trigger(applicationUUID);
  }
}
