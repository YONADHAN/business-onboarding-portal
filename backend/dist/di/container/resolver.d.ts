import type { IAuthController } from '../../domain/controller/auth_controller.interface.js';
import type { IBusinessApplicationController } from '../../domain/controller/business_application_controller.interface.js';
import type { IReviewerController } from '../../domain/controller/reviewer_controller.interface.js';
import type { IAiReviewWorker } from '../../domain/jobs/ai_review_worker.interface.js';
import type { IAiReviewProvider } from '../../domain/services/ai_review_provider.interface.js';
import type { ISeedReviewerUseCase } from '../../application/usecases/interfaces/authentication/seed_reviewer_usecase_interface.js';
export declare const authController: IAuthController;
export declare const seedReviewerUseCase: ISeedReviewerUseCase;
export declare const businessApplicationController: IBusinessApplicationController;
export declare const aiReviewWorker: IAiReviewWorker;
export declare const aiReviewProvider: IAiReviewProvider;
export declare const reviewerController: IReviewerController;
//# sourceMappingURL=resolver.d.ts.map