import { container } from 'tsyringe';
import { DependencyInjection } from '../index.js';

import type { IAuthController } from '../../domain/controller/auth_controller.interface.js';
import { AuthController } from '../../presentation/controllers/auth_controller.js';
import type { IBusinessApplicationController } from '../../domain/controller/business_application_controller.interface.js';
import { BusinessApplicationController } from '../../presentation/controllers/business_application_controller.js';
import type { IReviewerController } from '../../domain/controller/reviewer_controller.interface.js';
import { ReviewerController } from '../../presentation/controllers/reviewer_controller.js';
import type { IAiReviewWorker } from '../../domain/jobs/ai_review_worker.interface.js';
import type { IAiReviewProvider } from '../../domain/services/ai_review_provider.interface.js';
import type { ISeedReviewerUseCase } from '../../application/usecases/interfaces/authentication/seed_reviewer_usecase_interface.js';

DependencyInjection.registerAll();

export const authController =
  container.resolve<IAuthController>(AuthController);

export const seedReviewerUseCase =
  container.resolve<ISeedReviewerUseCase>('ISeedReviewerUseCase');

export const businessApplicationController =
  container.resolve<IBusinessApplicationController>(BusinessApplicationController);

export const aiReviewWorker = container.resolve<IAiReviewWorker>('IAiReviewWorker');

export const aiReviewProvider = container.resolve<IAiReviewProvider>('IAiReviewProvider');

export const reviewerController = container.resolve<IReviewerController>(ReviewerController);
