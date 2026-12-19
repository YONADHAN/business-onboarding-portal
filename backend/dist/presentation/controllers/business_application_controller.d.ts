import type { Request, Response } from 'express';
import type { IBusinessApplicationController } from '../../domain/controller/business_application_controller.interface.js';
import type { ICreateBusinessApplicationUseCase } from '../../application/usecases/interfaces/business_application/create_business_application_usecase_interface.js';
import type { IUpdateBusinessApplicationUseCase } from '../../application/usecases/interfaces/business_application/update_business_application_usecase_interface.js';
import type { ISubmitBusinessApplicationUseCase } from '../../application/usecases/interfaces/business_application/submit_business_application_usecase_interface.js';
import type { IGetMyBusinessApplicationUseCase } from '../../application/usecases/interfaces/business_application/get_my_business_application_usecase_interface.js';
import type { IGetBusinessApplicationByIdUseCase } from '../../application/usecases/interfaces/business_application/get_business_application_by_id_usecase_interface.js';
export declare class BusinessApplicationController implements IBusinessApplicationController {
    private _createBusinessApplicationUseCase;
    private _updateBusinessApplicationUseCase;
    private _submitBusinessApplicationUseCase;
    private _getMyBusinessApplicationUseCase;
    private _getBusinessApplicationByIdUseCase;
    constructor(_createBusinessApplicationUseCase: ICreateBusinessApplicationUseCase, _updateBusinessApplicationUseCase: IUpdateBusinessApplicationUseCase, _submitBusinessApplicationUseCase: ISubmitBusinessApplicationUseCase, _getMyBusinessApplicationUseCase: IGetMyBusinessApplicationUseCase, _getBusinessApplicationByIdUseCase: IGetBusinessApplicationByIdUseCase);
    createApplication(req: Request, res: Response): Promise<void>;
    updateApplication(req: Request, res: Response): Promise<void>;
    submitApplication(req: Request, res: Response): Promise<void>;
    getMyApplication(req: Request, res: Response): Promise<void>;
    getApplicationById(req: Request, res: Response): Promise<void>;
    private toUploadedDocument;
}
//# sourceMappingURL=business_application_controller.d.ts.map