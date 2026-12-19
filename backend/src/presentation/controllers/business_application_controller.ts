import { inject, injectable } from 'tsyringe';
import type { Request, Response } from 'express';
import type { IBusinessApplicationController } from '../../domain/controller/business_application_controller.interface.js';
import type { UploadedDocumentDTO } from '../../application/dtos/business_application/business_application_common_dto.js';
import type { ICreateBusinessApplicationUseCase } from '../../application/usecases/interfaces/business_application/create_business_application_usecase_interface.js';
import type { IUpdateBusinessApplicationUseCase } from '../../application/usecases/interfaces/business_application/update_business_application_usecase_interface.js';
import type { ISubmitBusinessApplicationUseCase } from '../../application/usecases/interfaces/business_application/submit_business_application_usecase_interface.js';
import type { IGetMyBusinessApplicationUseCase } from '../../application/usecases/interfaces/business_application/get_my_business_application_usecase_interface.js';
import type { IGetBusinessApplicationByIdUseCase } from '../../application/usecases/interfaces/business_application/get_business_application_by_id_usecase_interface.js';
import { HTTP_STATUS_CODE, SUCCESS_MESSAGES } from '../../shared/constants/constants.js';
import { getAuthenticatedUser } from '../../shared/utils/request_user.js';
import {
  createBusinessApplicationValidationSchema,
  updateBusinessApplicationValidationSchema,
} from '../validation/business_application/business_application_validation_schema.js';
import { applicationIdParamValidationSchema } from '../validation/business_application/application_id_param_validation_schema.js';

@injectable()
export class BusinessApplicationController implements IBusinessApplicationController {
  constructor(
    @inject('ICreateBusinessApplicationUseCase')
    private _createBusinessApplicationUseCase: ICreateBusinessApplicationUseCase,
    @inject('IUpdateBusinessApplicationUseCase')
    private _updateBusinessApplicationUseCase: IUpdateBusinessApplicationUseCase,
    @inject('ISubmitBusinessApplicationUseCase')
    private _submitBusinessApplicationUseCase: ISubmitBusinessApplicationUseCase,
    @inject('IGetMyBusinessApplicationUseCase')
    private _getMyBusinessApplicationUseCase: IGetMyBusinessApplicationUseCase,
    @inject('IGetBusinessApplicationByIdUseCase')
    private _getBusinessApplicationByIdUseCase: IGetBusinessApplicationByIdUseCase,
  ) {}

  async createApplication(req: Request, res: Response): Promise<void> {
    const fields = createBusinessApplicationValidationSchema.parse(req.body);

    const application = await this._createBusinessApplicationUseCase.execute({
      userUUID: getAuthenticatedUser(req).userUUID,
      fields,
      file: this.toUploadedDocument(req.file),
    });

    res.status(HTTP_STATUS_CODE.CREATED).json({
      success: true,
      message: SUCCESS_MESSAGES.APPLICATION_CREATED,
      data: application,
    });
  }

  async updateApplication(req: Request, res: Response): Promise<void> {
    const { id } = applicationIdParamValidationSchema.parse(req.params);
    const fields = updateBusinessApplicationValidationSchema.parse(req.body ?? {});

    const application = await this._updateBusinessApplicationUseCase.execute({
      applicationUUID: id,
      userUUID: getAuthenticatedUser(req).userUUID,
      fields,
      file: this.toUploadedDocument(req.file),
    });

    res.status(HTTP_STATUS_CODE.OK).json({
      success: true,
      message: SUCCESS_MESSAGES.APPLICATION_UPDATED,
      data: application,
    });
  }

  async submitApplication(req: Request, res: Response): Promise<void> {
    const { id } = applicationIdParamValidationSchema.parse(req.params);

    const application = await this._submitBusinessApplicationUseCase.execute({
      applicationUUID: id,
      userUUID: getAuthenticatedUser(req).userUUID,
    });

    res.status(HTTP_STATUS_CODE.OK).json({
      success: true,
      message: SUCCESS_MESSAGES.APPLICATION_SUBMITTED,
      data: application,
    });
  }

  async getMyApplication(req: Request, res: Response): Promise<void> {
    const application = await this._getMyBusinessApplicationUseCase.execute({
      userUUID: getAuthenticatedUser(req).userUUID,
    });

    res.status(HTTP_STATUS_CODE.OK).json({
      success: true,
      message: SUCCESS_MESSAGES.APPLICATION_FETCHED,
      data: application,
    });
  }

  async getApplicationById(req: Request, res: Response): Promise<void> {
    const { id } = applicationIdParamValidationSchema.parse(req.params);

    const application = await this._getBusinessApplicationByIdUseCase.execute({
      applicationUUID: id,
      userUUID: getAuthenticatedUser(req).userUUID,
    });

    res.status(HTTP_STATUS_CODE.OK).json({
      success: true,
      message: SUCCESS_MESSAGES.APPLICATION_FETCHED,
      data: application,
    });
  }

  private toUploadedDocument(file: Express.Multer.File | undefined): UploadedDocumentDTO | null {
    return file
      ? { buffer: file.buffer, originalName: file.originalname, mimeType: file.mimetype }
      : null;
  }
}
