import { inject, injectable } from 'tsyringe';
import { assertApplicationFound, assertApplicationOwner } from '../../../../domain/policies/application_access_policy.js';
import type { IBusinessApplicationRepository } from '../../../../domain/repositories/business_application/business_application_repository.interface.js';
import type { BusinessApplicationDetailResponseDTO } from '../../../dtos/business_application/business_application_common_dto.js';
import type { GetBusinessApplicationByIdUseCaseRequestDTO } from '../../../dtos/business_application/get_business_application_by_id_usecase_dto.js';
import type { IGetBusinessApplicationByIdUseCase } from '../../interfaces/business_application/get_business_application_by_id_usecase_interface.js';
import { mapBusinessApplicationDetailResponse } from '../../mapper/business_application/business_application_response_mapper.js';

@injectable()
export class GetBusinessApplicationByIdUseCase implements IGetBusinessApplicationByIdUseCase {
  constructor(
    @inject('IBusinessApplicationRepository')
    private _businessApplicationRepository: IBusinessApplicationRepository,
  ) {}

  async execute({
    applicationUUID,
    userUUID,
  }: GetBusinessApplicationByIdUseCaseRequestDTO): Promise<BusinessApplicationDetailResponseDTO> {
    const application = await this._businessApplicationRepository.findOne({ applicationUUID });
    assertApplicationFound(application);
    assertApplicationOwner(application, userUUID);
    return mapBusinessApplicationDetailResponse(application);
  }
}
