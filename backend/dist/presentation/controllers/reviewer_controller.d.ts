import type { Request, Response } from 'express';
import type { IReviewerController } from '../../domain/controller/reviewer_controller.interface.js';
import type { IListReviewerApplicationsUseCase } from '../../application/usecases/interfaces/reviewer/list_reviewer_applications_usecase_interface.js';
import type { IGetReviewerApplicationDetailUseCase } from '../../application/usecases/interfaces/reviewer/get_reviewer_application_detail_usecase_interface.js';
import type { IDecideApplicationUseCase } from '../../application/usecases/interfaces/reviewer/decide_application_usecase_interface.js';
import type { IRetryAiReviewUseCase } from '../../application/usecases/interfaces/reviewer/retry_ai_review_usecase_interface.js';
export declare class ReviewerController implements IReviewerController {
    private _listReviewerApplicationsUseCase;
    private _getReviewerApplicationDetailUseCase;
    private _retryAiReviewUseCase;
    private _decideApplicationUseCase;
    constructor(_listReviewerApplicationsUseCase: IListReviewerApplicationsUseCase, _getReviewerApplicationDetailUseCase: IGetReviewerApplicationDetailUseCase, _retryAiReviewUseCase: IRetryAiReviewUseCase, _decideApplicationUseCase: IDecideApplicationUseCase);
    listApplications(req: Request, res: Response): Promise<void>;
    getApplicationDetail(req: Request, res: Response): Promise<void>;
    retryAiReview(req: Request, res: Response): Promise<void>;
    decideApplication(req: Request, res: Response): Promise<void>;
}
//# sourceMappingURL=reviewer_controller.d.ts.map