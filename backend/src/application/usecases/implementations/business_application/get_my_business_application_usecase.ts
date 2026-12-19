import { inject, injectable } from 'tsyringe';
import type { IBusinessApplicationRepository } from '../../../../domain/repositories/business_application/business_application_repository.interface.js';
import type { BusinessApplicationDetailResponseDTO } from '../../../dtos/business_application/business_application_common_dto.js';
import type { GetMyBusinessApplicationUseCaseRequestDTO } from '../../../dtos/business_application/get_my_business_application_usecase_dto.js';
import type { IGetMyBusinessApplicationUseCase } from '../../interfaces/business_application/get_my_business_application_usecase_interface.js';
import { mapBusinessApplicationDetailResponse } from '../../mapper/business_application/business_application_response_mapper.js';

@injectable()
export class GetMyBusinessApplicationUseCase implements IGetMyBusinessApplicationUseCase {
  constructor(
    @inject('IBusinessApplicationRepository')
    private _businessApplicationRepository: IBusinessApplicationRepository,
  ) {}

  async execute({
    userUUID,
  }: GetMyBusinessApplicationUseCaseRequestDTO): Promise<BusinessApplicationDetailResponseDTO | null> {
    const application = await this._businessApplicationRepository.findLatestByUserUUID(userUUID);
    return application ? mapBusinessApplicationDetailResponse(application) : null;
  }
}
