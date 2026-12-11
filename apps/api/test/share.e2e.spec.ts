import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import {
  ErrorCode,
  JobEventType,
  JobShift,
  JobStatus,
  MESSAGES,
  buildShareUrl,
  type JobShareResponse,
} from '@can-nguoi/shared';
import { configureApp } from '../src/app.setup';
import { Clock } from '../src/common/clock/clock';
import { AppConfigService } from '../src/config/app-config.service';
import { FakeClock } from '../src/modules/auth/testing/fake-clock';
import { JOB_DETAIL_SOURCE } from '../src/modules/jobs/job-detail.tokens';
import { InMemoryJobDetailSource } from '../src/modules/jobs/testing/in-memory-job-detail.source';
import { buildDetail } from '../src/modules/jobs/testing/job-fixtures';
import { ShareController } from '../src/modules/sharing/share.controller';
import { SHARE_EVENT_STORE } from '../src/modules/sharing/share.tokens';
import { ShareLinkService } from '../src/modules/sharing/share-link.service';
import { ShareService } from '../src/modules/sharing/share.service';
import { ShareTargetService } from '../src/modules/sharing/share-target.service';
import { InMemoryShareEventStore } from '../src/modules/sharing/testing/in-memory-share-event.store';

const NOW = new Date('2026-12-09T03:00:00.000Z');
const WEB_URL = 'https://cannguoi.test';
const PHONE = '0912345678';

interface Harness {
  app: INestApplication;
  jobs: InMemoryJobDetailSource;
  events: InMemoryShareEventStore;
}

async function createHarness(): Promise<Harness> {
  const jobs = new InMemoryJobDetailSource();
  const events = new InMemoryShareEventStore();
  const config = { get: () => WEB_URL };
  const module = await Test.createTestingModule({
    controllers: [ShareController],
    providers: [
      ShareService,
      ShareTargetService,
      ShareLinkService,
      { provide: AppConfigService, useValue: config },
      { provide: JOB_DETAIL_SOURCE, useValue: jobs },
      { provide: SHARE_EVENT_STORE, useValue: events },
      { provide: Clock, useValue: new FakeClock(NOW) },
    ],
  }).compile();
  const app = module.createNestApplication();
  configureApp(app);
  await app.init();
  return { app, jobs, events };
}

describe('POST /jobs/:id/shares (FN-12)', () => {
  let h: Harness;

  beforeEach(async () => {
    h = await createHarness();
  });
  afterEach(async () => {
    await h.app.close();
  });

  function share(id: string) {
    return request(h.app.getHttpServer()).post(`/api/jobs/${id}/shares`);
  }

  it('AC-01: returns a link and a preview with title and pay but no phone number', async () => {
    const job = buildDetail({ title: 'Phục vụ đám cưới', shifts: [JobShift.Evening] });
    h.jobs.jobs.push(job);

    const response = await share(job.id);
    const body = response.body as JobShareResponse;

    expect(response.status).toBe(200);
    expect(body.url).toBe(buildShareUrl(WEB_URL, job.id, job.title));
    expect(body.message).toContain(job.title);
    expect(body.message).toContain('200.000–250.000 đ/ngày');
    expect(body.message).toContain(body.url);
    expect(response.text).not.toContain(PHONE);
  });

  it('records one share event per request', async () => {
    const job = buildDetail();
    h.jobs.jobs.push(job);

    await share(job.id);
    await share(job.id);

    expect(h.events.events.map((event) => event.type)).toEqual([
      JobEventType.Share,
      JobEventType.Share,
    ]);
    expect(h.events.events[0]?.jobId).toBe(job.id);
  });

  it('refuses a job that is not recruiting and records nothing', async () => {
    const filled = buildDetail({ status: JobStatus.Filled });
    h.jobs.jobs.push(filled);

    const response = await share(filled.id);

    expect(response.status).toBe(404);
    expect(response.body.code).toBe(ErrorCode.JobNotFound);
    expect(response.body.message).toBe(MESSAGES.errors[ErrorCode.JobNotFound]);
    expect(h.events.events).toHaveLength(0);
  });

  it('answers 404 for an unknown job', async () => {
    expect((await share('khong-co')).status).toBe(404);
  });
});
