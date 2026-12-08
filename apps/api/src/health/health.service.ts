import { Injectable } from '@nestjs/common';
import { Clock } from '../common/clock/clock';
import { HealthRepository } from './health.repository';

export interface HealthStatus {
  status: 'ok' | 'degraded';
  database: 'up' | 'down';
  time: string;
}

@Injectable()
export class HealthService {
  constructor(
    private readonly repository: HealthRepository,
    private readonly clock: Clock,
  ) {}

  async check(): Promise<HealthStatus> {
    const databaseUp = await this.repository.pingDatabase();
    return {
      status: databaseUp ? 'ok' : 'degraded',
      database: databaseUp ? 'up' : 'down',
      time: this.clock.now().toISOString(),
    };
  }
}
