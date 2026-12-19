import { Router } from 'express';
export class BaseRoute {
    router;
    constructor() {
        this.router = Router();
    }
    getRouter() {
        return this.router;
    }
}
//# sourceMappingURL=base_route.js.map