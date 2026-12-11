import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import {
  ErrorCode,
  FieldErrorCode,
  JobShift,
  JobStatus,
  LIST_LIMITS,
  PayType,
  type JobListPage,
} from '@can-nguoi/shared';
import { configureApp } from '../src/app.setup';
import { Clock } from '../src/common/clock/clock';
import { FakeClock } from '../src/modules/auth/testing/fake-clock';
import { JobDetailService } from '../src/modules/jobs/job-detail.service';
import { JobListRepository } from '../src/modules/jobs/job-list.repository';
import { JobsController } from '../src/modules/jobs/jobs.controller';
import { JobsService } from '../src/modules/jobs/jobs.service';
import { InMemoryJobListRepository } from '../src/modules/jobs/testing/in-memory-job-list.repository';
import { buildJob } from '../src/modules/jobs/testing/job-fixtures';

const NOW = new Date('2026-12-09T03:00:00.000Z');
const MINUTE = 60_000;
const DAY = 24 * 60 * MINUTE;
const JOBS_PATH = '/api/jobs';
const PUBLIC_KEYS = [
  'employerName',
  'id',
  'isEmployerVerified',
  'isUrgent',
  'payFrom',
  'payTo',
  'payType',
  'refreshedAt',
  'shifts',
  'slots',
  'areaName',
  'title',
].sort();

interface Harness {
  app: INestApplication;
  jobs: InMemoryJobListRepository;
}

async function createHarness(): Promise<Harness> {
  const jobs = new InMemoryJobListRepository();
  const module = await Test.createTestingModule({
    controllers: [JobsController],
    providers: [
      JobsService,
      { provide: JobDetailService, useValue: {} },
      { provide: JobListRepository, useValue: jobs },
      { provide: Clock, useValue: new FakeClock(NOW) },
    ],
  }).compile();
  const app = module.createNestApplication();
  configureApp(app);
  await app.init();
  return { app, jobs };
}

async function fetchPage(app: INestApplication, query = ''): Promise<request.Response> {
  return request(app.getHttpServer()).get(`${JOBS_PATH}${query}`);
}

describe('GET /jobs (FN-08)', () => {
  let harness: Harness;

  beforeEach(async () => {
    harness = await createHarness();
  });

  afterEach(async () => {
    await harness.app.close();
  });

  it('AC-01: an urgent job from yesterday ranks above a normal job from 5 minutes ago', async () => {
    const urgentYesterday = buildJob({
      isUrgent: true,
      refreshedAt: new Date(NOW.getTime() - DAY),
    });
    const normalRecent = buildJob({ refreshedAt: new Date(NOW.getTime() - 5 * MINUTE) });
    harness.jobs.jobs.push(normalRecent, urgentYesterday);

    const page = (await fetchPage(harness.app)).body as JobListPage;

    expect(page.items.map((item) => item.id)).toEqual([urgentYesterday.id, normalRecent.id]);
  });

  it('sorts jobs of the same urgency by most recently refreshed', async () => {
    const older = buildJob({ refreshedAt: new Date(NOW.getTime() - 2 * DAY) });
    const newer = buildJob({ refreshedAt: new Date(NOW.getTime() - MINUTE) });
    harness.jobs.jobs.push(older, newer);

    const page = (await fetchPage(harness.app)).body as JobListPage;

    expect(page.items.map((item) => item.id)).toEqual([newer.id, older.id]);
  });

  it('AC-02: a job that has just expired is not listed', async () => {
    const expired = buildJob({ expiresAt: new Date(NOW.getTime() - MINUTE) });
    const live = buildJob({ expiresAt: new Date(NOW.getTime() + DAY) });
    harness.jobs.jobs.push(expired, live);

    const page = (await fetchPage(harness.app)).body as JobListPage;

    expect(page.items.map((item) => item.id)).toEqual([live.id]);
  });

  it('lists only active jobs', async () => {
    const hidden = Object.values(JobStatus)
      .filter((status) => status !== JobStatus.Active)
      .map((status) => buildJob({ status }));
    harness.jobs.jobs.push(...hidden, buildJob());

    const page = (await fetchPage(harness.app)).body as JobListPage;

    expect(page.total).toBe(1);
  });

  it('pages by the configured page size and tells if more exist', async () => {
    const total = LIST_LIMITS.pageSize + 5;
    harness.jobs.jobs.push(...Array.from({ length: total }, () => buildJob()));

    const first = (await fetchPage(harness.app)).body as JobListPage;
    const second = (await fetchPage(harness.app, '?page=2')).body as JobListPage;

    expect(first.items).toHaveLength(LIST_LIMITS.pageSize);
    expect(first.hasMore).toBe(true);
    expect(first.total).toBe(total);
    expect(second.items).toHaveLength(total - LIST_LIMITS.pageSize);
    expect(second.hasMore).toBe(false);
  });

  it('returns an empty page when there are no jobs', async () => {
    const page = (await fetchPage(harness.app)).body as JobListPage;

    expect(page).toEqual({ items: [], total: 0, page: 1, hasMore: false });
  });

  it('BR-33: items carry only public fields and no contact data', async () => {
    harness.jobs.jobs.push(buildJob());

    const response = await fetchPage(harness.app);
    const page = response.body as JobListPage;

    expect(Object.keys(page.items[0] ?? {}).sort()).toEqual(PUBLIC_KEYS);
    expect(response.text).not.toMatch(/phone|zalo|facebook/i);
  });

  it('rejects an invalid page number', async () => {
    const response = await fetchPage(harness.app, '?page=0');

    expect(response.status).toBe(400);
    expect((response.body as { code: string }).code).toBe(ErrorCode.ValidationFailed);
  });
});

describe('GET /jobs bộ lọc (FN-09)', () => {
  let harness: Harness;

  beforeEach(async () => {
    harness = await createHarness();
  });

  afterEach(async () => {
    await harness.app.close();
  });

  it('chuyển các điều kiện trong URL thành tiêu chí tìm kiếm', async () => {
    const query =
      '?q=phu%20quan&categoryIds=a,b&areaIds=x&shifts=evening&payType=daily&minPay=200000&urgentOnly=true';
    await fetchPage(harness.app, query);

    expect(harness.jobs.lastCriteria).toEqual({
      q: 'phu quan',
      categoryIds: ['a', 'b'],
      areaIds: ['x'],
      shifts: [JobShift.Evening],
      payType: PayType.Daily,
      minPay: 200_000,
      urgentOnly: true,
    });
  });

  it('A2: từ khóa dưới 2 ký tự bị bỏ qua, vẫn trả danh sách', async () => {
    const response = await fetchPage(harness.app, '?q=a');

    expect(response.status).toBe(200);
    expect(harness.jobs.lastCriteria.q).toBeUndefined();
  });

  it('nhập lương tối thiểu mà không chọn hình thức lương thì báo lỗi', async () => {
    const response = await fetchPage(harness.app, '?minPay=200000');

    expect(response.status).toBe(400);
    expect(response.text).toContain(FieldErrorCode.SearchPayTypeRequired);
  });

  it('từ chối ca làm không có trong danh mục', async () => {
    const response = await fetchPage(harness.app, '?shifts=midnight');

    expect(response.status).toBe(400);
  });
});
