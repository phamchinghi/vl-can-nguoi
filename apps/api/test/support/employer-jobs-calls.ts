import request from 'supertest';
import { JobStatus } from '@can-nguoi/shared';
import { buildJob, type EmployerJobsHarness } from './employer-jobs-harness';

export interface CallContext {
  h: EmployerJobsHarness;
  token: string;
  ownerId: string;
}

export type HttpMethod = 'get' | 'post' | 'put' | 'delete';

export type Route = [method: HttpMethod, path: string];

export function send(ctx: CallContext, route: Route, body: object = {}): request.Test {
  const [method, path] = route;
  const call = request(ctx.h.app.getHttpServer())[method](path);
  return call.set('Authorization', `Bearer ${ctx.token}`).send(body);
}

export interface SeedExtra {
  id?: string;
  expiresInDays?: number;
  firstActiveDaysAgo?: number;
}

export const JOB_ID = 'job-1';

export function seedJob(ctx: CallContext, status: JobStatus, extra: SeedExtra = {}): void {
  const record = buildJob({ id: JOB_ID, ownerId: ctx.ownerId, status, ...extra });
  ctx.h.jobs.seed({ record, hiddenReason: 'Thu phí' });
}
