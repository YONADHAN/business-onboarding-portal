import { inject, injectable } from 'tsyringe';
import { assertApplicationFound } from '../../../../domain/policies/application_access_policy.js';
import type { IAiReviewRepository } from '../../../../domain/repositories/ai_review/ai_review_repository.interface.js';
import type { IBusinessApplicationRepository } from '../../../../domain/repositories/business_application/business_application_repository.interface.js';
import { ERROR_MESSAGES, HTTP_STATUS_CODE } from '../../../../shared/constants/constants.js';
import { ApplicationStatus } from '../../../../shared/constants/enum.js';
import { CustomError } from '../../../../shared/error/customErrorHandler.js';
import type { GetReviewerApplicationDetailUseCaseRequestDTO } from '../../../dtos/reviewer/get_reviewer_application_detail_usecase_dto.js';
import type { ReviewerApplicationDetailDTO } from '../../../dtos/reviewer/reviewer_common_dto.js';
import type { IGetReviewerApplicationDetailUseCase } from '../../interfaces/reviewer/get_reviewer_application_detail_usecase_interface.js';
import { mapReviewerApplicationDetail } from '../../mapper/reviewer/reviewer_application_mapper.js';

@injectable()
export class GetReviewerApplicationDetailUseCase implements IGetReviewerApplicationDetailUseCase {
  constructor(
    @inject('IBusinessApplicationRepository')
    private _businessApplicationRepository: IBusinessApplicationRepository,
    @inject('IAiReviewRepository')
    private _aiReviewRepository: IAiReviewRepository,
  ) {}

  async execute({
    applicationUUID,
  }: GetReviewerApplicationDetailUseCaseRequestDTO): Promise<ReviewerApplicationDetailDTO> {
    const application = await this._businessApplicationRepository.findOne({ applicationUUID });
    assertApplicationFound(application);
    if (application.status === ApplicationStatus.DRAFT) {
      throw new CustomError(ERROR_MESSAGES.APPLICATION_NOT_FOUND, HTTP_STATUS_CODE.NOT_FOUND);
    }

    const review = await this._aiReviewRepository.findAiReviewByApplicationId(applicationUUID);
    return mapReviewerApplicationDetail(application, review);
  }
}
