import type { IUserRepository } from '../../domain/repositories/authentication/user_repository.interface.js';
import { UserRepository } from '../../infrastructure/repositories/authentication/user.repository.js';


import type { IOtpRepository } from '../../domain/repositories/authentication/otp_repository.interface.js';
import { OtpRepository } from '../../infrastructure/repositories/authentication/otp.repository.js';


import type { ICounterRepository } from '../../domain/repositories/application/counter_repository.interface.js';
import { CounterRepository } from '../../infrastructure/repositories/application/counter.repository.js';


import type { IVerifiedEmailRepository } from '../../domain/repositories/authentication/verified_email_repository.interface.js';
import { VerifiedEmailRepository } from '../../infrastructure/repositories/authentication/verified_email.repository.js';

import type { IBusinessApplicationRepository } from '../../domain/repositories/business_application/business_application_repository.interface.js';
import { BusinessApplicationRepository } from '../../infrastructure/repositories/business_application/business_application.repository.js';

import type { IAiReviewRepository } from '../../domain/repositories/ai_review/ai_review_repository.interface.js';
import { AiReviewRepository } from '../../infrastructure/repositories/ai_review/ai_review.repository.js';

import { container } from 'tsyringe';


export class RepositoryRegistry {
  static registerRepositories(): void {
    container.register<IUserRepository>('IUserRepository', {
      useClass: UserRepository,
    });
    container.register<IOtpRepository>('IOtpRepository', {
      useClass: OtpRepository,
    });
  
    container.register<ICounterRepository>('ICounterRepository', {
      useClass: CounterRepository,
    });
    container.register<IVerifiedEmailRepository>('IVerifiedEmailRepository',{
      useClass: VerifiedEmailRepository,
    })
    container.register<IBusinessApplicationRepository>('IBusinessApplicationRepository', {
      useClass: BusinessApplicationRepository,
    });
    container.register<IAiReviewRepository>('IAiReviewRepository', {
      useClass: AiReviewRepository,
    });
  }
}