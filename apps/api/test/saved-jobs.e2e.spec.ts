import type { INestApplication } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import {
  ErrorCode,
  JobStatus,
  LIST_LIMITS,
  MESSAGES,
  UserRole,
  type SavedJobIds,
  type SavedJobList,
} from '@can-nguoi/shared';
import { configureApp } from '../src/app.setup';
import { Clock } from '../src/common/clock/clock';
import { JwtTokenSigner } from '../src/modules/auth/adapters/jwt-token-signer';
import { AccessTokenGuard } from '../src/modules/auth/guards/access-token.guard';
import { TokenSigner } from '../src/modules/auth/ports/token-signer';
import { FakeClock } from '../src/modules/auth/testing/fake-clock';
import { InMemoryUserRepository } from '../src/modules/auth/testing/in-memory-user.repository';
import { TestConfigModule } from '../src/modules/auth/testing/test-config.module';
import { UserRepository } from '../src/modules/auth/user.repository';
import { buildJob } from '../src/modules/jobs/testing/job-fixtures';
import { SavedJobsController } from '../src/modules/saved-jobs/saved-jobs.controller';
import { SavedJobsService } from '../src/modules/saved-jobs/saved-jobs.service';
import { SAVED_JOBS_STORE } from '../src/modules/saved-jobs/saved-jobs.tokens';
import type { SavedJobRow } from '../src/modules/saved-jobs/saved-jobs.types';
import { InMemorySavedJobsStore } from '../src/modules/saved-jobs/testing/in-memory-saved-jobs.store';

const NOW = new Date('2026-12-09T03:00:00.000Z');
const BASE = '/api/saved-jobs';

interface Harness {
  app: INestApplication;
  store: InMemorySavedJobsStore;
  users: InMemoryUserRepository;
  signer: TokenSigner;
}

async function createHarness(): Promise<Harness> {
  const store = new InMemorySavedJobsStore();
  const users = new InMemoryUserRepository();
  const module = await Test.createTestingModule({
    imports: [TestConfigModule, JwtModule.register({})],
    controllers: [SavedJobsController],
    providers: [
      SavedJobsService,
      AccessTokenGuard,
      { provide: TokenSigner, useClass: JwtTokenSigner },
      { provide: UserRepository, useValue: users },
      { provide: SAVED_JOBS_STORE, useValue: store },
      { provide: Clock, useValue: new FakeClock(NOW) },
    ],
  }).compile();
  const app = module.createNestApplication();
  configureApp(app);
  await app.init();
  return { app, store, users, signer: module.get(TokenSigner) };
}

function addJob(h: Harness, overrides: Partial<SavedJobRow> = {}): SavedJobRow {
  const job = { ...buildJob(), ...overrides };
  h.store.jobs.push(job);
  return job;
}

async function login(h: Harness, phone = '0911000001'): Promise<string> {
  const account = await h.users.create({
    phone,
    role: UserRole.Seeker,
    displayName: 'Người tìm việc',
    areaId: 'area-1',
    termsAcceptedAt: NOW,
    termsVersion: '1',
  });
  return h.signer.signAccess({ userId: account.id, role: UserRole.Seeker });
}

interface ApiCall {
  method: 'get' | 'put' | 'delete';
  path: string;
  token?: string;
}

function callApi(h: Harness, { method, path, token }: ApiCall) {
  const req = request(h.app.getHttpServer())[method](`${BASE}${path}`);
  return token ? req.set('Authorization', `Bearer ${token}`) : req;
}

describe('Saved jobs API (FN-13)', () => {
  let h: Harness;

  beforeEach(async () => {
    h = await createHarness();
  });
  afterEach(async () => {
    await h.app.close();
  });

  it('requires login for every endpoint', async () => {
    const job = addJob(h);
    for (const response of [
      await callApi(h, { method: 'get', path: '' }),
      await callApi(h, { method: 'get', path: '/ids' }),
      await callApi(h, { method: 'put', path: `/${job.id}` }),
      await callApi(h, { method: 'delete', path: `/${job.id}` }),
    ]) {
      expect(response.status).toBe(401);
    }
  });

  it('saves a job, lists it newest first, and unsaves it', async () => {
    const token = await login(h);
    const first = addJob(h);
    const second = addJob(h);
    expect((await callApi(h, { method: 'put', path: `/${first.id}`, token: token })).status).toBe(
      204,
    );
    expect((await callApi(h, { method: 'put', path: `/${second.id}`, token: token })).status).toBe(
      204,
    );

    const list = (await callApi(h, { method: 'get', path: '', token: token })).body as SavedJobList;
    expect(list.items.map((item) => item.id)).toEqual([second.id, first.id]);
    expect(list.items.every((item) => item.isRecruiting)).toBe(true);

    expect(
      (await callApi(h, { method: 'delete', path: `/${second.id}`, token: token })).status,
    ).toBe(204);
    const ids = (await callApi(h, { method: 'get', path: '/ids', token: token }))
      .body as SavedJobIds;
    expect(ids.ids).toEqual([first.id]);
  });

  it('saving twice keeps one entry', async () => {
    const token = await login(h);
    const job = addJob(h);
    await callApi(h, { method: 'put', path: `/${job.id}`, token: token });
    await callApi(h, { method: 'put', path: `/${job.id}`, token: token });
    expect(h.store.saves).toHaveLength(1);
  });

  it('keeps each user list separate', async () => {
    const mine = await login(h);
    const other = await login(h, '0911000002');
    const job = addJob(h);
    await callApi(h, { method: 'put', path: `/${job.id}`, token: mine });
    expect(
      ((await callApi(h, { method: 'get', path: '/ids', token: other })).body as SavedJobIds).ids,
    ).toEqual([]);
  });

  it('refuses to save a job that is not recruiting or does not exist', async () => {
    const token = await login(h);
    const filled = addJob(h, { status: JobStatus.Filled });
    for (const id of [filled.id, 'khong-co']) {
      const response = await callApi(h, { method: 'put', path: `/${id}`, token: token });
      expect(response.status).toBe(404);
      expect(response.body.code).toBe(ErrorCode.JobNotFound);
    }
  });

  it('A2: refuses the 201st job with the full-list message', async () => {
    const token = await login(h);
    for (let i = 0; i < LIST_LIMITS.maxSavedJobs; i += 1) {
      await callApi(h, { method: 'put', path: `/${addJob(h).id}`, token: token });
    }
    const response = await callApi(h, { method: 'put', path: `/${addJob(h).id}`, token: token });
    expect(response.status).toBe(409);
    expect(response.body.code).toBe(ErrorCode.SavedJobsFull);
    expect(response.body.message).toBe(MESSAGES.errors[ErrorCode.SavedJobsFull]);
  });

  it('shows stopped jobs as not recruiting and clears them on request', async () => {
    const token = await login(h);
    const live = addJob(h);
    const stopped = addJob(h);
    await callApi(h, { method: 'put', path: `/${live.id}`, token: token });
    await callApi(h, { method: 'put', path: `/${stopped.id}`, token: token });
    stopped.status = JobStatus.Filled;

    const before = (await callApi(h, { method: 'get', path: '', token: token }))
      .body as SavedJobList;
    expect(before.items.find((item) => item.id === stopped.id)?.isRecruiting).toBe(false);

    expect((await callApi(h, { method: 'delete', path: '/stopped', token: token })).status).toBe(
      204,
    );
    const after = (await callApi(h, { method: 'get', path: '/ids', token: token }))
      .body as SavedJobIds;
    expect(after.ids).toEqual([live.id]);
  });
});
