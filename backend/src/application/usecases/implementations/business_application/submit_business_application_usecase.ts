import { inject, injectable } from 'tsyringe';
import { assertApplicationFound, assertApplicationOwner } from '../../../../domain/policies/application_access_policy.js';
import { assertEditable, assertTransition } from '../../../../domain/policies/application_status_policy.js';
import { assertReadyForSubmission } from '../../../../domain/policies/application_submission_policy.js';
import type { IAiReviewTrigger } from '../../../../domain/services/ai_review_trigger.interface.js';
import type { IBusinessApplicationRepository } from '../../../../domain/repositories/business_application/business_application_repository.interface.js';
import { ERROR_MESSAGES, HTTP_STATUS_CODE } from '../../../../shared/constants/constants.js';
import { ApplicationStatus } from '../../../../shared/constants/enum.js';
import { CustomError } from '../../../../shared/error/customErrorHandler.js';
import type { BusinessApplicationResponseDTO } from '../../../dtos/business_application/business_application_common_dto.js';
import type { SubmitBusinessApplicationUseCaseRequestDTO } from '../../../dtos/business_application/submit_business_application_usecase_dto.js';
import type { ISubmitBusinessApplicationUseCase } from '../../interfaces/business_application/submit_business_application_usecase_interface.js';
import { mapBusinessApplicationResponse } from '../../mapper/business_application/business_application_response_mapper.js';

@injectable()
export class SubmitBusinessApplicationUseCase implements ISubmitBusinessApplicationUseCase {
  constructor(
    @inject('IBusinessApplicationRepository')
    private _businessApplicationRepository: IBusinessApplicationRepository,
    @inject('IAiReviewTrigger')
    private _aiReviewTrigger: IAiReviewTrigger,
  ) {}

  async execute({
    applicationUUID,
    userUUID,
  }: SubmitBusinessApplicationUseCaseRequestDTO): Promise<BusinessApplicationResponseDTO> {
    const application = await this._businessApplicationRepository.findOne({ applicationUUID });
    assertApplicationFound(application);
    assertApplicationOwner(application, userUUID);
    assertEditable(application.status);
    assertReadyForSubmission(application);
    assertTransition(application.status, ApplicationStatus.SUBMITTED);

    const submittedApplication = await this._businessApplicationRepository.update(
      { applicationUUID, status: ApplicationStatus.DRAFT },
      { status: ApplicationStatus.SUBMITTED, submittedAt: new Date() },
    );

    if (!submittedApplication) {
      throw new CustomError(ERROR_MESSAGES.APPLICATION_NOT_EDITABLE, HTTP_STATUS_CODE.CONFLICT);
    }

    this._aiReviewTrigger.trigger(submittedApplication.applicationUUID);

    return mapBusinessApplicationResponse(submittedApplication);
  }
}
