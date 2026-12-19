import type { Request, Response } from 'express';
export interface IReviewerController {
    listApplications(req: Request, res: Response): Promise<void>;
    getApplicationDetail(req: Request, res: Response): Promise<void>;
    retryAiReview(req: Request, res: Response): Promise<void>;
    decideApplication(req: Request, res: Response): Promise<void>;
}
//# sourceMappingURL=reviewer_controller.interface.d.ts.map