import { UserRepository } from '../../infrastructure/repositories/authentication/user.repository.js';
import { OtpRepository } from '../../infrastructure/repositories/authentication/otp.repository.js';
import { CounterRepository } from '../../infrastructure/repositories/application/counter.repository.js';
import { VerifiedEmailRepository } from '../../infrastructure/repositories/authentication/verified_email.repository.js';
import { BusinessApplicationRepository } from '../../infrastructure/repositories/business_application/business_application.repository.js';
import { AiReviewRepository } from '../../infrastructure/repositories/ai_review/ai_review.repository.js';
import { container } from 'tsyringe';
export class RepositoryRegistry {
    static registerRepositories() {
        container.register('IUserRepository', {
            useClass: UserRepository,
        });
        container.register('IOtpRepository', {
            useClass: OtpRepository,
        });
        container.register('ICounterRepository', {
            useClass: CounterRepository,
        });
        container.register('IVerifiedEmailRepository', {
            useClass: VerifiedEmailRepository,
        });
        container.register('IBusinessApplicationRepository', {
            useClass: BusinessApplicationRepository,
        });
        container.register('IAiReviewRepository', {
            useClass: AiReviewRepository,
        });
    }
}
//# sourceMappingURL=repository_registry.js.map