import { inject, injectable } from 'tsyringe';
import { assertApplicationFound } from '../../../../domain/policies/application_access_policy.js';
import { assertDecisionAllowed, assertDecisionNote } from '../../../../domain/policies/application_decision_policy.js';
import type { IAiReviewRepository } from '../../../../domain/repositories/ai_review/ai_review_repository.interface.js';
import type { IBusinessApplicationRepository } from '../../../../domain/repositories/business_application/business_application_repository.interface.js';
import { ERROR_MESSAGES, HTTP_STATUS_CODE } from '../../../../shared/constants/constants.js';
import { CustomError } from '../../../../shared/error/customErrorHandler.js';
import type { DecideApplicationUseCaseRequestDTO } from '../../../dtos/reviewer/decide_application_usecase_dto.js';
import type { ReviewerApplicationDetailDTO } from '../../../dtos/reviewer/reviewer_common_dto.js';
import type { IDecideApplicationUseCase } from '../../interfaces/reviewer/decide_application_usecase_interface.js';
import { mapReviewerApplicationDetail } from '../../mapper/reviewer/reviewer_application_mapper.js';

@injectable()
export class DecideApplicationUseCase implements IDecideApplicationUseCase {
  constructor(
    @inject('IBusinessApplicationRepository')
    private _businessApplicationRepository: IBusinessApplicationRepository,
    @inject('IAiReviewRepository')
    private _aiReviewRepository: IAiReviewRepository,
  ) {}

  async execute({
    applicationUUID,
    reviewerUUID,
    reviewerName,
    decision,
    note,
  }: DecideApplicationUseCaseRequestDTO): Promise<ReviewerApplicationDetailDTO> {
    const application = await this._businessApplicationRepository.findOne({ applicationUUID });
    assertApplicationFound(application);

    const targetStatus = assertDecisionAllowed(application.status, decision);
    assertDecisionNote(decision, note);

    const trimmedNote = note?.trim() ?? '';
    const decidedApplication = await this._businessApplicationRepository.update(
      { applicationUUID, status: application.status },
      {
        status: targetStatus,
        decision,
        decisionNote: trimmedNote.length > 0 ? trimmedNote : null,
        decidedBy: reviewerUUID,
        decidedByName: reviewerName,
        decidedAt: new Date(),
      },
    );

    if (!decidedApplication) {
      throw new CustomError(ERROR_MESSAGES.DECISION_CONFLICT, HTTP_STATUS_CODE.CONFLICT);
    }

    const review = await this._aiReviewRepository.findAiReviewByApplicationId(applicationUUID);
    return mapReviewerApplicationDetail(decidedApplication, review);
  }
}
