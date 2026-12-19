import { RepositoryRegistry } from './container/repository_registry.js';
import { ServiceRegistry } from './container/service_registry.js';
import { StrategyRegistry } from './container/strategy_registry.js';
import { FactoryRegistry } from './container/factory_registry.js';
import { UseCaseRegistry } from './container/usecase_registry.js';
export class DependencyInjection {
    static registerAll() {
        RepositoryRegistry.registerRepositories();
        ServiceRegistry.registerServices();
        StrategyRegistry.registerStrategies();
        FactoryRegistry.registerFactories();
        UseCaseRegistry.registerUseCases();
    }
}
//# sourceMappingURL=index.js.map