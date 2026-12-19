import { container } from 'tsyringe';

import type { ILoginFactory } from '../../application/factories/authentication/login_factory.interface.js';
import { LoginFactory } from '../../application/factories/authentication/login_factory.js';

export class FactoryRegistry {
  static registerFactories(): void {
    container.register<ILoginFactory>('ILoginFactory', {
      useClass: LoginFactory,
    });
  }
}
