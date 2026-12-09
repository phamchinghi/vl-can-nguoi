import {
  CONTACT_LIMITS,
  ContactChannel,
  ErrorCode,
  JobEventType,
  JobStatus,
  MESSAGES,
  TIME,
  UserRole,
  formatMessage,
} from '@can-nguoi/shared';
import request from 'supertest';
import type { ContactTarget } from '../src/modules/contacts/contact.types';
import {
  FACEBOOK,
  LOCK_REASON,
  MS_PER_MINUTE,
  NOW,
  OWNER_ID,
  PHONE,
  SPACING_MILLIS,
  ZALO,
  buildTarget,
  createHarness,
  type Harness,
} from './support/contact-harness';

describe('Contact API (FN-11)', () => {
  let h: Harness;

  beforeEach(async () => {
    h = await createHarness();
  });
  afterEach(async () => {
    await h.app.close();
  });

  async function login(role: UserRole = UserRole.Seeker, phone = '0911000001'): Promise<string> {
    const account = await h.users.create({
      phone,
      role,
      displayName: 'Người xem',
      areaId: 'area-1',
      termsAcceptedAt: NOW,
      termsVersion: '1',
    });
    return h.signer.signAccess({ userId: account.id, role });
  }

  function addJob(overrides: Partial<ContactTarget> = {}): ContactTarget {
    const target = buildTarget(overrides);
    h.source.targets.push(target);
    return target;
  }

  function getContact(jobId: string, token?: string) {
    const call = request(h.app.getHttpServer()).get(`/api/jobs/${jobId}/contact`);
    return token ? call.set('Authorization', `Bearer ${token}`) : call;
  }

  function postClick(jobId: string, channel: string, token: string) {
    return request(h.app.getHttpServer())
      .post(`/api/jobs/${jobId}/contact/clicks`)
      .set('Authorization', `Bearer ${token}`)
      .send({ channel });
  }

  it('AC-01: refuses a guest and leaks no contact data', async () => {
    const job = addJob();
    const response = await getContact(job.jobId);
    expect(response.status).toBe(401);
    expect(response.body.code).toBe(ErrorCode.Unauthorized);
    for (const secret of [PHONE, ZALO, FACEBOOK]) expect(response.text).not.toContain(secret);
  });

  it('refuses a garbage or non-access token', async () => {
    const job = addJob();
    expect((await getContact(job.jobId, 'not-a-token')).status).toBe(401);
    const registration = h.signer.signRegistration('0912345678');
    expect((await getContact(job.jobId, registration)).status).toBe(401);
  });

  it('returns the contact to a logged-in user, uncacheable, and records a view', async () => {
    const job = addJob();
    const response = await getContact(job.jobId, await login());
    expect(response.status).toBe(200);
    expect(response.body).toEqual({ phone: PHONE, zaloPhone: ZALO, facebookUrl: FACEBOOK });
    expect(response.headers['cache-control']).toBe('no-store');
    expect(h.events.events.map((event) => event.type)).toEqual([JobEventType.ContactView]);
  });

  it('A4: returns null for channels the employer did not provide', async () => {
    const job = addJob({ zaloPhone: null, facebookUrl: null });
    const response = await getContact(job.jobId, await login());
    expect(response.body).toEqual({ phone: PHONE, zaloPhone: null, facebookUrl: null });
  });

  it('A2: a locked account is rejected with the lock reason', async () => {
    const job = addJob();
    const token = await login();
    h.users.lock('0911000001', LOCK_REASON);
    const response = await getContact(job.jobId, token);
    expect(response.status).toBe(403);
    expect(response.body.code).toBe(ErrorCode.AccountLocked);
    expect(response.body.message).toBe(
      formatMessage(MESSAGES.errors[ErrorCode.AccountLocked], { reason: LOCK_REASON }),
    );
  });

  it.each([JobStatus.Filled, JobStatus.Hidden, JobStatus.Expired])(
    'gives no contact for a %s job',
    async (status) => {
      const job = addJob({ status });
      const response = await getContact(job.jobId, await login());
      expect(response.status).toBe(404);
      expect(response.body.code).toBe(ErrorCode.JobNotFound);
      expect(response.text).not.toContain(PHONE);
    },
  );

  it('gives no contact for an active job whose expiry has passed', async () => {
    const job = addJob({ expiresAt: new Date(NOW.getTime() - TIME.millisPerSecond) });
    expect((await getContact(job.jobId, await login())).status).toBe(404);
  });

  describe('daily limit', () => {
    async function viewMany(token: string, count: number): Promise<ContactTarget[]> {
      const jobs: ContactTarget[] = [];
      for (let index = 0; index < count; index += 1) {
        const job = addJob();
        jobs.push(job);
        h.clock.advanceMillis(SPACING_MILLIS);
        expect((await getContact(job.jobId, token)).status).toBe(200);
      }
      return jobs;
    }

    it('AC-03 / A1: the 31st job in a day is blocked with the exact message', async () => {
      const token = await login();
      await viewMany(token, CONTACT_LIMITS.viewsPerDay);
      const extra = addJob();
      h.clock.advanceMillis(SPACING_MILLIS);
      const response = await getContact(extra.jobId, token);
      expect(response.status).toBe(429);
      expect(response.body.code).toBe(ErrorCode.ContactDailyLimitReached);
      expect(response.body.message).toBe(MESSAGES.errors[ErrorCode.ContactDailyLimitReached]);
      expect(response.text).not.toContain(PHONE);
    });

    it('viewing an already viewed job again does not count', async () => {
      const token = await login();
      const jobs = await viewMany(token, CONTACT_LIMITS.viewsPerDay);
      h.clock.advanceMillis(SPACING_MILLIS);
      expect((await getContact(jobs[0]!.jobId, token)).status).toBe(200);
      const contactViews = h.events.events.filter((e) => e.type === JobEventType.ContactView);
      expect(contactViews).toHaveLength(CONTACT_LIMITS.viewsPerDay);
    });

    it('resets on the next Vietnam day', async () => {
      const token = await login();
      await viewMany(token, CONTACT_LIMITS.viewsPerDay);
      h.clock.advanceMillis(TIME.hoursPerDay * TIME.minutesPerHour * MS_PER_MINUTE);
      const extra = addJob();
      expect((await getContact(extra.jobId, token)).status).toBe(200);
    });

    it('the poster is not limited and not counted', async () => {
      h.users.seedOwner(OWNER_ID);
      const token = h.signer.signAccess({ userId: OWNER_ID, role: UserRole.Employer });
      await viewMany(token, CONTACT_LIMITS.viewsPerDay + 1);
      expect(h.events.events).toHaveLength(0);
    });

    it('an admin is not limited', async () => {
      const token = await login(UserRole.Admin, '0911000009');
      await viewMany(token, CONTACT_LIMITS.viewsPerDay + 1);
      expect(h.events.events).toHaveLength(0);
    });
  });

  describe('rate limit (A3)', () => {
    it('blocks for five minutes after more than 10 queries in a minute', async () => {
      const token = await login();
      const job = addJob();
      for (let index = 0; index < CONTACT_LIMITS.queriesPerMinute; index += 1)
        expect((await getContact(job.jobId, token)).status).toBe(200);
      const blocked = await getContact(job.jobId, token);
      expect(blocked.status).toBe(429);
      expect(blocked.body.code).toBe(ErrorCode.ContactRateLimited);
      h.clock.advanceMillis(2 * MS_PER_MINUTE);
      expect((await getContact(job.jobId, token)).status).toBe(429);
      h.clock.advanceMillis(CONTACT_LIMITS.queryBlockMinutes * MS_PER_MINUTE);
      expect((await getContact(job.jobId, token)).status).toBe(200);
    });
  });

  describe('click tracking', () => {
    it.each([
      [ContactChannel.Call, JobEventType.CallClick],
      [ContactChannel.Zalo, JobEventType.ZaloClick],
      [ContactChannel.Facebook, JobEventType.FacebookClick],
    ])('records %s as %s', async (channel, type) => {
      const job = addJob();
      const response = await postClick(job.jobId, channel, await login());
      expect(response.status).toBe(204);
      expect(h.events.events.map((event) => event.type)).toEqual([type]);
    });

    it('rejects an unknown channel and a guest', async () => {
      const job = addJob();
      expect((await postClick(job.jobId, 'sms', await login())).status).toBe(400);
      const guest = await request(h.app.getHttpServer())
        .post(`/api/jobs/${job.jobId}/contact/clicks`)
        .send({ channel: ContactChannel.Call });
      expect(guest.status).toBe(401);
    });
  });
});
