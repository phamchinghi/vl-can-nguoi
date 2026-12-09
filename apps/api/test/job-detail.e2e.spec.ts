import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { ErrorCode, JobStatus, LIST_LIMITS, type JobDetailResponse } from '@can-nguoi/shared';
import { configureApp } from '../src/app.setup';
import { Clock } from '../src/common/clock/clock';
import { FakeClock } from '../src/modules/auth/testing/fake-clock';
import { JOB_DETAIL_SOURCE } from '../src/modules/jobs/job-detail.tokens';
import { JobDetailService } from '../src/modules/jobs/job-detail.service';
import { JobListRepository } from '../src/modules/jobs/job-list.repository';
import { JobsController } from '../src/modules/jobs/jobs.controller';
import { JobsService } from '../src/modules/jobs/jobs.service';
import { InMemoryJobDetailSource } from '../src/modules/jobs/testing/in-memory-job-detail.source';
import { buildDetail } from '../src/modules/jobs/testing/job-fixtures';

const NOW = new Date('2026-12-09T03:00:00.000Z');
const DAY = 86_400_000;
const PATH = '/api/jobs';
const FORBIDDEN_FIELDS = ['phone', 'zalo', 'facebook', 'contact', 'contactPhone'];

interface Harness {
  app: INestApplication;
  source: InMemoryJobDetailSource;
}

async function createHarness(): Promise<Harness> {
  const source = new InMemoryJobDetailSource();
  const module = await Test.createTestingModule({
    controllers: [JobsController],
    providers: [
      JobsService,
      JobDetailService,
      { provide: JobListRepository, useValue: {} },
      { provide: JOB_DETAIL_SOURCE, useValue: source },
      { provide: Clock, useValue: new FakeClock(NOW) },
    ],
  }).compile();
  const app = module.createNestApplication();
  configureApp(app);
  await app.init();
  return { app, source };
}

describe('GET /jobs/:id (FN-10)', () => {
  let harness: Harness;

  beforeEach(async () => {
    harness = await createHarness();
  });
  afterEach(async () => {
    await harness.app.close();
  });

  async function get(id: string) {
    return request(harness.app.getHttpServer()).get(`${PATH}/${id}`);
  }

  it('returns the full public detail of an active job', async () => {
    const job = buildDetail({ expiresAt: new Date(NOW.getTime() + 3 * DAY) });
    harness.source.jobs.push(job);
    const res = await get(job.id);
    const body = res.body as JobDetailResponse;
    expect(res.status).toBe(200);
    expect(body.job).toMatchObject({ id: job.id, title: job.title, isRecruiting: true });
    expect(body.job.description).toBe(job.description);
    expect(body.job.addressDetail).toBe(job.addressDetail);
  });

  it('AC-01: a filled job is shown as no longer recruiting, with no contact data', async () => {
    const job = buildDetail({ status: JobStatus.Filled });
    harness.source.jobs.push(job);
    const res = await get(job.id);
    expect((res.body as JobDetailResponse).job.isRecruiting).toBe(false);
    expect(JSON.stringify(res.body)).not.toContain(job.contactPhone);
  });

  it('shows an expired job as no longer recruiting', async () => {
    const job = buildDetail({ status: JobStatus.Active, expiresAt: new Date(NOW.getTime() - DAY) });
    harness.source.jobs.push(job);
    const res = await get(job.id);
    expect((res.body as JobDetailResponse).job.isRecruiting).toBe(false);
  });

  it.each([JobStatus.PendingReview, JobStatus.Hidden, JobStatus.Deleted])(
    'A2: a %s job is not found',
    async (status) => {
      const job = buildDetail({ status });
      harness.source.jobs.push(job);
      const res = await get(job.id);
      expect(res.status).toBe(404);
      expect(res.body).toMatchObject({ code: ErrorCode.JobNotFound });
    },
  );

  it('A2: an unknown id is not found', async () => {
    const res = await get('does-not-exist');
    expect(res.status).toBe(404);
    expect(res.body).toMatchObject({ code: ErrorCode.JobNotFound });
  });

  it('BR-33: the response never carries contact fields', async () => {
    const job = buildDetail();
    harness.source.jobs.push(job);
    const text = JSON.stringify((await get(job.id)).body);
    FORBIDDEN_FIELDS.forEach((field) => expect(text).not.toContain(`"${field}"`));
    expect(text).not.toContain(job.contactPhone);
  });

  it('lists at most 5 similar active jobs of the same category or area, not itself', async () => {
    const job = buildDetail();
    const sameCategory = Array.from({ length: 6 }, () => buildDetail({ areaId: 'area-2' }));
    const unrelated = buildDetail({ areaId: 'area-3', categoryId: 'cat-9' });
    const hidden = buildDetail({ status: JobStatus.Hidden });
    harness.source.jobs.push(job, ...sameCategory, unrelated, hidden);
    const body = (await get(job.id)).body as JobDetailResponse;
    const ids = body.similar.map((item) => item.id);
    expect(body.similar).toHaveLength(LIST_LIMITS.similarJobs);
    expect(ids).not.toContain(job.id);
    expect(ids).not.toContain(unrelated.id);
    expect(ids).not.toContain(hidden.id);
  });
});
