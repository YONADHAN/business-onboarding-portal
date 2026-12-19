import { inject, injectable } from 'tsyringe';
import type { Request, Response } from 'express';
import type { IReviewerController } from '../../domain/controller/reviewer_controller.interface.js';
import type { IListReviewerApplicationsUseCase } from '../../application/usecases/interfaces/reviewer/list_reviewer_applications_usecase_interface.js';
import type { IGetReviewerApplicationDetailUseCase } from '../../application/usecases/interfaces/reviewer/get_reviewer_application_detail_usecase_interface.js';
import type { IRetryAiReviewUseCase } from '../../application/usecases/interfaces/reviewer/retry_ai_review_usecase_interface.js';
import { HTTP_STATUS_CODE, SUCCESS_MESSAGES } from '../../shared/constants/constants.js';
import { applicationIdParamValidationSchema } from '../validation/business_application/application_id_param_validation_schema.js';
import { listReviewerApplicationsQueryValidationSchema } from '../validation/reviewer/list_reviewer_applications_query_validation_schema.js';

@injectable()
export class ReviewerController implements IReviewerController {
  constructor(
    @inject('IListReviewerApplicationsUseCase')
    private _listReviewerApplicationsUseCase: IListReviewerApplicationsUseCase,
    @inject('IGetReviewerApplicationDetailUseCase')
    private _getReviewerApplicationDetailUseCase: IGetReviewerApplicationDetailUseCase,
    @inject('IRetryAiReviewUseCase')
    private _retryAiReviewUseCase: IRetryAiReviewUseCase,
  ) {}

  async listApplications(req: Request, res: Response): Promise<void> {
    const query = listReviewerApplicationsQueryValidationSchema.parse(req.query);
    const result = await this._listReviewerApplicationsUseCase.execute(query);

    res.status(HTTP_STATUS_CODE.OK).json({
      success: true,
      message: SUCCESS_MESSAGES.REVIEWER_APPLICATIONS_FETCHED,
      data: result,
    });
  }

  async getApplicationDetail(req: Request, res: Response): Promise<void> {
    const { id } = applicationIdParamValidationSchema.parse(req.params);
    const application = await this._getReviewerApplicationDetailUseCase.execute({ applicationUUID: id });

    res.status(HTTP_STATUS_CODE.OK).json({
      success: true,
      message: SUCCESS_MESSAGES.APPLICATION_FETCHED,
      data: application,
    });
  }

  async retryAiReview(req: Request, res: Response): Promise<void> {
    const { id } = applicationIdParamValidationSchema.parse(req.params);
    await this._retryAiReviewUseCase.execute({ applicationUUID: id });

    res.status(HTTP_STATUS_CODE.ACCEPTED).json({
      success: true,
      message: SUCCESS_MESSAGES.AI_REVIEW_RETRY_STARTED,
    });
  }
}
