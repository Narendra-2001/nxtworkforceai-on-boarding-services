import { LogMethod, LoggerService } from '@inventech/common-service';
import { Injectable } from '@nestjs/common';

@Injectable()
export class HealthService {
  constructor(private readonly logger: LoggerService) {}
  async getHealth() {
    this.logger.debug('Health check requested', { context: 'HealthService' });

    return {
      status: 'ok',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      environment: process.env.NODE_ENV || 'development',
    };
  }

  @LogMethod('info')
  getReadiness() {
    this.logger.debug('Readiness check requested', {
      context: 'HealthService',
    });
    return {
      status: 'ready',
      timestamp: new Date().toISOString(),
    };
  }

  getLiveness() {
    this.logger.debug('Liveness check requested', { context: 'HealthService' });
    return {
      status: 'alive',
      timestamp: new Date().toISOString(),
    };
  }
}

