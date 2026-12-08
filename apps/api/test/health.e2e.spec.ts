import { Test } from '@nestjs/testing';
import type { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { Clock } from '../src/common/clock/clock';
import { HealthController } from '../src/health/health.controller';
import { HealthRepository } from '../src/health/health.repository';
import { HealthService } from '../src/health/health.service';

const FIXED_TIME = new Date('2026-12-08T00:00:00.000Z');

async function createApp(databaseUp: boolean): Promise<INestApplication> {
  const module = await Test.createTestingModule({
    controllers: [HealthController],
    providers: [
      HealthService,
      { provide: HealthRepository, useValue: { pingDatabase: async () => databaseUp } },
      { provide: Clock, useValue: { now: () => FIXED_TIME } },
    ],
  }).compile();
  const app = module.createNestApplication();
  await app.init();
  return app;
}

describe('GET /health', () => {
  it('báo ok khi CSDL chạy', async () => {
    const app = await createApp(true);
    const response = await request(app.getHttpServer()).get('/health').expect(200);
    expect(response.body).toEqual({ status: 'ok', database: 'up', time: FIXED_TIME.toISOString() });
    await app.close();
  });

  it('báo degraded khi CSDL mất', async () => {
    const app = await createApp(false);
    const response = await request(app.getHttpServer()).get('/health').expect(200);
    expect(response.body.status).toBe('degraded');
    await app.close();
  });
});
