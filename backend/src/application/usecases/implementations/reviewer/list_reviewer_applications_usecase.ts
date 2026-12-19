import { inject, injectable } from 'tsyringe';
import type { IAiReviewRepository } from '../../../../domain/repositories/ai_review/ai_review_repository.interface.js';
import type { IBusinessApplicationRepository } from '../../../../domain/repositories/business_application/business_application_repository.interface.js';
import type {
  ListReviewerApplicationsUseCaseRequestDTO,
  ListReviewerApplicationsUseCaseResponseDTO,
} from '../../../dtos/reviewer/list_reviewer_applications_usecase_dto.js';
import type { IListReviewerApplicationsUseCase } from '../../interfaces/reviewer/list_reviewer_applications_usecase_interface.js';
import { mapReviewerApplicationListItem } from '../../mapper/reviewer/reviewer_application_mapper.js';

@injectable()
export class ListReviewerApplicationsUseCase implements IListReviewerApplicationsUseCase {
  constructor(
    @inject('IBusinessApplicationRepository')
    private _businessApplicationRepository: IBusinessApplicationRepository,
    @inject('IAiReviewRepository')
    private _aiReviewRepository: IAiReviewRepository,
  ) {}

  async execute({
    page,
    limit,
    status,
  }: ListReviewerApplicationsUseCaseRequestDTO): Promise<ListReviewerApplicationsUseCaseResponseDTO> {
    const { data, total } = await this._businessApplicationRepository.findSubmittedForReviewer(page, limit, status);
    const reviews = await this._aiReviewRepository.findLatestByApplicationIds(
      data.map((application) => application.applicationUUID),
    );

    return {
      items: data.map((application) =>
        mapReviewerApplicationListItem(
          application,
          reviews.find((review) => review.applicationUUID === application.applicationUUID) ?? null,
        ),
      ),
      total,
      page,
      limit,
    };
  }
}
