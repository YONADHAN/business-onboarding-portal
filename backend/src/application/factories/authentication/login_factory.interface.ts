import type { ILoginStrategy } from '../../strategies/interfaces/authentication/login_strategy.interface.js';

export interface ILoginFactory {
  getStrategy(role: string): ILoginStrategy;
}
