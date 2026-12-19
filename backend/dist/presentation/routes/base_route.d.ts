import { Router } from 'express';
export declare abstract class BaseRoute {
    protected router: Router;
    constructor();
    protected abstract initRoutes(): void;
    getRouter(): Router;
}
//# sourceMappingURL=base_route.d.ts.map