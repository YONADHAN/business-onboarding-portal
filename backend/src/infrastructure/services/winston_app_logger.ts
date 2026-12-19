import { injectable } from 'tsyringe';
import type { IAppLogger } from '../../domain/services/app_logger.interface.js';
import { logger } from '../../shared/logger/logger.js';

@injectable()
export class WinstonAppLogger implements IAppLogger {
  info(message: string): void {
    logger.info(message);
  }

  warn(message: string): void {
    logger.warn(message);
  }

  error(message: string): void {
    logger.error(message);
  }
}
