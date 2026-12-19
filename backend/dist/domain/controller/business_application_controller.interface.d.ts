import type { Request, Response } from 'express';
export interface IBusinessApplicationController {
    createApplication(req: Request, res: Response): Promise<void>;
    updateApplication(req: Request, res: Response): Promise<void>;
    submitApplication(req: Request, res: Response): Promise<void>;
    getMyApplication(req: Request, res: Response): Promise<void>;
    getApplicationById(req: Request, res: Response): Promise<void>;
}
//# sourceMappingURL=business_application_controller.interface.d.ts.map