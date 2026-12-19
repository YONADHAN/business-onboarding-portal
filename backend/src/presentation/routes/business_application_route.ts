import { asyncHandler } from '../../shared/utils/async_handler.js';
import { Role } from '../../shared/constants/enum.js';
import { businessApplicationController } from '../../di/container/resolver.js';
import { authenticate, authorizeRoles } from '../middlewares/auth_middleware.js';
import { uploadDocument } from '../middlewares/multer_middleware.js';
import { BaseRoute } from './base_route.js';

export class BusinessApplicationRoute extends BaseRoute {
  constructor() {
    super();
    this.initRoutes();
  }

  protected initRoutes(): void {
    this.router.use(authenticate, authorizeRoles(Role.BUSINESS));

    this.router.post(
      '/',
      uploadDocument,
      asyncHandler(businessApplicationController.createApplication.bind(businessApplicationController)),
    );

    this.router.get(
      '/me',
      asyncHandler(businessApplicationController.getMyApplication.bind(businessApplicationController)),
    );

    this.router.get(
      '/:id',
      asyncHandler(businessApplicationController.getApplicationById.bind(businessApplicationController)),
    );

    this.router.patch(
      '/:id',
      uploadDocument,
      asyncHandler(businessApplicationController.updateApplication.bind(businessApplicationController)),
    );

    this.router.post(
      '/:id/submit',
      asyncHandler(businessApplicationController.submitApplication.bind(businessApplicationController)),
    );
  }
}
