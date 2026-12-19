import { container } from 'tsyringe';
import { DependencyInjection } from '../index.js';
import { AuthController } from '../../presentation/controllers/auth_controller.js';
import { BusinessApplicationController } from '../../presentation/controllers/business_application_controller.js';
import { ReviewerController } from '../../presentation/controllers/reviewer_controller.js';
DependencyInjection.registerAll();
export const authController = container.resolve(AuthController);
export const seedReviewerUseCase = container.resolve('ISeedReviewerUseCase');
export const businessApplicationController = container.resolve(BusinessApplicationController);
export const aiReviewWorker = container.resolve('IAiReviewWorker');
export const aiReviewProvider = container.resolve('IAiReviewProvider');
export const reviewerController = container.resolve(ReviewerController);
//# sourceMappingURL=resolver.js.map