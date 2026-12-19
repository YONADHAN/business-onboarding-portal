import { asyncHandler } from '../../shared/utils/async_handler.js';
import { Role } from '../../shared/constants/enum.js';
import { reviewerController } from '../../di/container/resolver.js';
import { authenticate, authorizeRoles } from '../middlewares/auth_middleware.js';
import { BaseRoute } from './base_route.js';

export class ReviewerRoute extends BaseRoute {
  constructor() {
    super();
    this.initRoutes();
  }

  protected initRoutes(): void {
    this.router.use(authenticate, authorizeRoles(Role.REVIEWER));

    this.router.get(
      '/applications',
      asyncHandler(reviewerController.listApplications.bind(reviewerController)),
    );

    this.router.get(
      '/applications/:id',
      asyncHandler(reviewerController.getApplicationDetail.bind(reviewerController)),
    );

    this.router.post(
      '/applications/:id/ai-review/retry',
      asyncHandler(reviewerController.retryAiReview.bind(reviewerController)),
    );

    this.router.post(
      '/applications/:id/retry-ai',
      asyncHandler(reviewerController.retryAiReview.bind(reviewerController)),
    );

    this.router.patch(
      '/applications/:id/decision',
      asyncHandler(reviewerController.decideApplication.bind(reviewerController)),
    );
  }
}
