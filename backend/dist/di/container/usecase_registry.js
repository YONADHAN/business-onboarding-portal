import { container } from 'tsyringe';
import { SendOtpEmailUseCase } from '../../application/usecases/implementations/authentication/send_otp_email_usecase.js';
import { VerifyOtpUseCase } from '../../application/usecases/implementations/authentication/verify_otp_usecase.js';
import { RegisterUserUseCase } from '../../application/usecases/implementations/authentication/register_usecase.js';
import { LoginUserUseCase } from '../../application/usecases/implementations/authentication/login_usecase.js';
import { SeedReviewerUseCase } from '../../application/usecases/implementations/authentication/seed_reviewer_usecase.js';
import { CreateBusinessApplicationUseCase } from '../../application/usecases/implementations/business_application/create_business_application_usecase.js';
import { UpdateBusinessApplicationUseCase } from '../../application/usecases/implementations/business_application/update_business_application_usecase.js';
import { SubmitBusinessApplicationUseCase } from '../../application/usecases/implementations/business_application/submit_business_application_usecase.js';
import { GetMyBusinessApplicationUseCase } from '../../application/usecases/implementations/business_application/get_my_business_application_usecase.js';
import { GetBusinessApplicationByIdUseCase } from '../../application/usecases/implementations/business_application/get_business_application_by_id_usecase.js';
import { ReviewBusinessApplicationUseCase } from '../../application/usecases/implementations/ai_review/review_business_application_usecase.js';
import { ListReviewerApplicationsUseCase } from '../../application/usecases/implementations/reviewer/list_reviewer_applications_usecase.js';
import { GetReviewerApplicationDetailUseCase } from '../../application/usecases/implementations/reviewer/get_reviewer_application_detail_usecase.js';
import { RetryAiReviewUseCase } from '../../application/usecases/implementations/reviewer/retry_ai_review_usecase.js';
import { DecideApplicationUseCase } from '../../application/usecases/implementations/reviewer/decide_application_usecase.js';
export class UseCaseRegistry {
    static registerUseCases() {
        container.register('ISendOtpEmailUseCase', {
            useClass: SendOtpEmailUseCase,
        });
        container.register('IVerifyOtpUseCase', {
            useClass: VerifyOtpUseCase,
        });
        container.register('IRegisterUserUseCase', {
            useClass: RegisterUserUseCase,
        });
        container.register('ILoginUserUseCase', {
            useClass: LoginUserUseCase,
        });
        container.register('ISeedReviewerUseCase', {
            useClass: SeedReviewerUseCase,
        });
        container.register('ICreateBusinessApplicationUseCase', {
            useClass: CreateBusinessApplicationUseCase,
        });
        container.register('IUpdateBusinessApplicationUseCase', {
            useClass: UpdateBusinessApplicationUseCase,
        });
        container.register('ISubmitBusinessApplicationUseCase', {
            useClass: SubmitBusinessApplicationUseCase,
        });
        container.register('IGetMyBusinessApplicationUseCase', {
            useClass: GetMyBusinessApplicationUseCase,
        });
        container.register('IGetBusinessApplicationByIdUseCase', {
            useClass: GetBusinessApplicationByIdUseCase,
        });
        container.register('IReviewBusinessApplicationUseCase', {
            useClass: ReviewBusinessApplicationUseCase,
        });
        container.register('IListReviewerApplicationsUseCase', {
            useClass: ListReviewerApplicationsUseCase,
        });
        container.register('IGetReviewerApplicationDetailUseCase', {
            useClass: GetReviewerApplicationDetailUseCase,
        });
        container.register('IRetryAiReviewUseCase', {
            useClass: RetryAiReviewUseCase,
        });
        container.register('IDecideApplicationUseCase', {
            useClass: DecideApplicationUseCase,
        });
    }
}
//# sourceMappingURL=usecase_registry.js.map