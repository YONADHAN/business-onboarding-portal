import { container } from 'tsyringe';

import type { ISendOtpEmailUseCase } from '../../application/usecases/interfaces/authentication/send_email_usecase_interface.js';
import { SendOtpEmailUseCase } from '../../application/usecases/implementations/authentication/send_otp_email_usecase.js';
import type { IVerifyOtpUseCase } from '../../application/usecases/interfaces/authentication/verify_otp_interface.js';
import { VerifyOtpUseCase } from '../../application/usecases/implementations/authentication/verify_otp_usecase.js';
import type { IRegisterUserUseCase } from '../../application/usecases/interfaces/authentication/register_usecase_interface.js';
import { RegisterUserUseCase } from '../../application/usecases/implementations/authentication/register_usecase.js';
import type { ILoginUserUseCase } from '../../application/usecases/interfaces/authentication/login_usecase_interface.js';
import { LoginUserUseCase } from '../../application/usecases/implementations/authentication/login_usecase.js';
import type { ISeedReviewerUseCase } from '../../application/usecases/interfaces/authentication/seed_reviewer_usecase_interface.js';
import { SeedReviewerUseCase } from '../../application/usecases/implementations/authentication/seed_reviewer_usecase.js';


import type { ICreateBusinessApplicationUseCase } from '../../application/usecases/interfaces/business_application/create_business_application_usecase_interface.js';
import { CreateBusinessApplicationUseCase } from '../../application/usecases/implementations/business_application/create_business_application_usecase.js';
import type { IUpdateBusinessApplicationUseCase } from '../../application/usecases/interfaces/business_application/update_business_application_usecase_interface.js';
import { UpdateBusinessApplicationUseCase } from '../../application/usecases/implementations/business_application/update_business_application_usecase.js';
import type { ISubmitBusinessApplicationUseCase } from '../../application/usecases/interfaces/business_application/submit_business_application_usecase_interface.js';
import { SubmitBusinessApplicationUseCase } from '../../application/usecases/implementations/business_application/submit_business_application_usecase.js';
import type { IGetMyBusinessApplicationUseCase } from '../../application/usecases/interfaces/business_application/get_my_business_application_usecase_interface.js';
import { GetMyBusinessApplicationUseCase } from '../../application/usecases/implementations/business_application/get_my_business_application_usecase.js';
import type { IGetBusinessApplicationByIdUseCase } from '../../application/usecases/interfaces/business_application/get_business_application_by_id_usecase_interface.js';
import { GetBusinessApplicationByIdUseCase } from '../../application/usecases/implementations/business_application/get_business_application_by_id_usecase.js';
import type { IReviewBusinessApplicationUseCase } from '../../application/usecases/interfaces/ai_review/review_business_application_usecase_interface.js';
import { ReviewBusinessApplicationUseCase } from '../../application/usecases/implementations/ai_review/review_business_application_usecase.js';
import type { IListReviewerApplicationsUseCase } from '../../application/usecases/interfaces/reviewer/list_reviewer_applications_usecase_interface.js';
import { ListReviewerApplicationsUseCase } from '../../application/usecases/implementations/reviewer/list_reviewer_applications_usecase.js';
import type { IGetReviewerApplicationDetailUseCase } from '../../application/usecases/interfaces/reviewer/get_reviewer_application_detail_usecase_interface.js';
import { GetReviewerApplicationDetailUseCase } from '../../application/usecases/implementations/reviewer/get_reviewer_application_detail_usecase.js';
import type { IRetryAiReviewUseCase } from '../../application/usecases/interfaces/reviewer/retry_ai_review_usecase_interface.js';
import { RetryAiReviewUseCase } from '../../application/usecases/implementations/reviewer/retry_ai_review_usecase.js';
import type { IDecideApplicationUseCase } from '../../application/usecases/interfaces/reviewer/decide_application_usecase_interface.js';
import { DecideApplicationUseCase } from '../../application/usecases/implementations/reviewer/decide_application_usecase.js';

export class UseCaseRegistry {
  static registerUseCases(): void {

    container.register<ISendOtpEmailUseCase>('ISendOtpEmailUseCase', {
      useClass: SendOtpEmailUseCase,
    });

    container.register<IVerifyOtpUseCase>('IVerifyOtpUseCase', {
      useClass: VerifyOtpUseCase,
    });

    container.register<IRegisterUserUseCase>('IRegisterUserUseCase', {
      useClass: RegisterUserUseCase,
    });

    container.register<ILoginUserUseCase>('ILoginUserUseCase', {
      useClass: LoginUserUseCase,
    });

    container.register<ISeedReviewerUseCase>('ISeedReviewerUseCase', {
      useClass: SeedReviewerUseCase,
    });

    container.register<ICreateBusinessApplicationUseCase>('ICreateBusinessApplicationUseCase', {
      useClass: CreateBusinessApplicationUseCase,
    });

    container.register<IUpdateBusinessApplicationUseCase>('IUpdateBusinessApplicationUseCase', {
      useClass: UpdateBusinessApplicationUseCase,
    });

    container.register<ISubmitBusinessApplicationUseCase>('ISubmitBusinessApplicationUseCase', {
      useClass: SubmitBusinessApplicationUseCase,
    });

    container.register<IGetMyBusinessApplicationUseCase>('IGetMyBusinessApplicationUseCase', {
      useClass: GetMyBusinessApplicationUseCase,
    });

    container.register<IGetBusinessApplicationByIdUseCase>('IGetBusinessApplicationByIdUseCase', {
      useClass: GetBusinessApplicationByIdUseCase,
    });

    container.register<IReviewBusinessApplicationUseCase>('IReviewBusinessApplicationUseCase', {
      useClass: ReviewBusinessApplicationUseCase,
    });

    container.register<IListReviewerApplicationsUseCase>('IListReviewerApplicationsUseCase', {
      useClass: ListReviewerApplicationsUseCase,
    });

    container.register<IGetReviewerApplicationDetailUseCase>('IGetReviewerApplicationDetailUseCase', {
      useClass: GetReviewerApplicationDetailUseCase,
    });

    container.register<IRetryAiReviewUseCase>('IRetryAiReviewUseCase', {
      useClass: RetryAiReviewUseCase,
    });

    container.register<IDecideApplicationUseCase>('IDecideApplicationUseCase', {
      useClass: DecideApplicationUseCase,
    });
  }
}
