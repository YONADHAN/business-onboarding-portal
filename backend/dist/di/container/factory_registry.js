import { container } from 'tsyringe';
import { LoginFactory } from '../../application/factories/authentication/login_factory.js';
export class FactoryRegistry {
    static registerFactories() {
        container.register('ILoginFactory', {
            useClass: LoginFactory,
        });
    }
}
//# sourceMappingURL=factory_registry.js.map