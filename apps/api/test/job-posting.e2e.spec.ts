import {
  ErrorCode,
  FieldErrorCode,
  JOB_LIMITS,
  JobStatus,
  MESSAGES,
  UserRole,
  formatMessage,
} from '@can-nguoi/shared';
import request from 'supertest';
import {
  VALID_JOB,
  createPostingHarness,
  loginAs,
  type PostingHarness,
} from './support/posting-harness';

const JOBS_PATH = '/api/jobs';
const SETUP_PATH = '/api/employer/posting-setup';
const REGISTERED_PHONE = '0911000001';
const CREATED = 201;
const BAD_REQUEST = 400;
const FORBIDDEN = 403;
const UNAUTHORIZED = 401;
const CONFLICT = 409;
const TOO_MANY = 429;

describe('Đăng tin tuyển (FN-05)', () => {
  let h: PostingHarness;
  let token: string;
  let userId: string;

  beforeEach(async () => {
    h = await createPostingHarness();
    ({ token, userId } = await loginAs(h, UserRole.Employer));
    h.store.ownerPhones.set(userId, REGISTERED_PHONE);
  });
  afterEach(async () => {
    await h.app.close();
  });

  function post(body: object, bearer = token): request.Test {
    return request(h.app.getHttpServer())
      .post(JOBS_PATH)
      .set('Authorization', `Bearer ${bearer}`)
      .send(body);
  }

  it('AC-01: chỉ nhập lương và bấm Đăng thì đăng thành công, tin Đang tuyển', async () => {
    const res = await post(VALID_JOB);
    expect(res.status).toBe(CREATED);
    expect(res.body.status).toBe(JobStatus.Active);
    expect(res.body.expiresAt).not.toBeNull();
  });

  it('tính ngày hết hạn từ lúc đăng cộng thời hạn tin', async () => {
    const res = await post({ ...VALID_JOB, durationDays: 14 });
    const days = (Date.parse(res.body.expiresAt) - h.clock.now().getTime()) / 86_400_000;
    expect(days).toBe(14);
  });

  it('lưu liên hệ ở phần riêng, đồng ý hiển thị', async () => {
    await post({ ...VALID_JOB, zaloPhone: '84912345679' });
    const [job] = h.store.jobs;
    expect(job?.contact).toEqual({
      phone: '0912345678',
      zaloPhone: '0912345679',
      facebookUrl: null,
    });
    expect(Object.keys(job ?? {})).not.toContain('phone');
  });

  it('AC-02 / A1: có "đặt cọc" trong mô tả thì Chờ duyệt, chưa tính hạn', async () => {
    const res = await post({ ...VALID_JOB, description: 'Cần đặt cọc 200k' });
    expect(res.body.status).toBe(JobStatus.PendingReview);
    expect(res.body.expiresAt).toBeNull();
    expect(h.store.jobs[0]?.firstActiveAt).toBeNull();
  });

  it('A1: nhận diện từ khóa không dấu và khác hoa thường', async () => {
    const res = await post({ ...VALID_JOB, title: 'Việc nhẹ, DAT COC truoc nhe' });
    expect(res.body.status).toBe(JobStatus.PendingReview);
  });

  it('AC-03: Cần gấp chỉ nhận thời hạn 1–3 ngày', async () => {
    const res = await post({ ...VALID_JOB, isUrgent: true, durationDays: 7 });
    expect(res.status).toBe(BAD_REQUEST);
    expect(res.body.details[0]).toMatchObject({ field: 'durationDays' });
  });

  it('AC-04: Lương đến nhỏ hơn Lương từ bị báo lỗi', async () => {
    const res = await post({ ...VALID_JOB, payFrom: 300_000, payTo: 250_000 });
    expect(res.status).toBe(BAD_REQUEST);
    expect(res.body.details[0]).toEqual({ field: 'payTo', code: FieldErrorCode.JobPayToBelowFrom });
  });

  it('A4: không có kênh liên hệ nào', async () => {
    const res = await post({ ...VALID_JOB, phone: undefined });
    expect(res.body.details[0]?.code).toBe(FieldErrorCode.JobContactRequired);
  });

  it('A7: số điện thoại trong tiêu đề bị từ chối', async () => {
    const res = await post({ ...VALID_JOB, title: 'Tuyển gấp, gọi 0909 111 222' });
    expect(res.body.details[0]).toEqual({ field: 'title', code: FieldErrorCode.JobTextHasContact });
  });

  it('A8: tuyển người dưới 15 tuổi bị chặn', async () => {
    const res = await post({ ...VALID_JOB, description: 'Cần bạn dưới 15 tuổi phụ việc' });
    expect(res.body.details[0]?.code).toBe(FieldErrorCode.JobTextUnderage);
  });

  it('ngày bắt đầu quá 30 ngày bị từ chối; ngày đã qua cũng vậy', async () => {
    const late = await post({ ...VALID_JOB, startDate: '2027-02-01' });
    const past = await post({ ...VALID_JOB, startDate: '2026-12-08' });
    expect(late.body.details[0]?.code).toBe(FieldErrorCode.JobStartDateInvalid);
    expect(past.body.details[0]?.code).toBe(FieldErrorCode.JobStartDateInvalid);
  });

  it('ngành hoặc khu vực không tồn tại bị từ chối', async () => {
    const res = await post({ ...VALID_JOB, categoryId: 'khong-co' });
    expect(res.body.details[0]).toEqual({ field: 'categoryId', code: FieldErrorCode.Required });
  });

  it('A2: đủ 10 tin Đang tuyển/Chờ duyệt thì chặn, kèm thông báo', async () => {
    h.store.seed({
      ownerId: userId,
      status: JobStatus.Active,
      count: JOB_LIMITS.maxActiveJobs - 1,
    });
    h.store.seed({ ownerId: userId, status: JobStatus.PendingReview, count: 1 });
    const res = await post(VALID_JOB);
    expect(res.status).toBe(CONFLICT);
    expect(res.body.code).toBe(ErrorCode.JobActiveLimitReached);
    expect(res.body.message).toBe(
      formatMessage(MESSAGES.errors[ErrorCode.JobActiveLimitReached], {
        max: JOB_LIMITS.maxActiveJobs,
      }),
    );
  });

  it('tin Đã tuyển đủ hoặc Hết hạn không tính vào giới hạn 10 tin', async () => {
    h.store.seed({ ownerId: userId, status: JobStatus.Filled, count: JOB_LIMITS.maxActiveJobs });
    expect((await post(VALID_JOB)).status).toBe(CREATED);
  });

  it('tối đa 20 tin tạo mới mỗi ngày', async () => {
    h.store.seed({
      ownerId: userId,
      status: JobStatus.Filled,
      count: JOB_LIMITS.maxJobsCreatedPerDay,
    });
    const res = await post(VALID_JOB);
    expect(res.status).toBe(TOO_MANY);
    expect(res.body.code).toBe(ErrorCode.JobCreateDailyLimitReached);
  });

  it('API thiết lập đăng tin báo số tin đang mở, có đăng được không và số đăng ký', async () => {
    h.store.seed({ ownerId: userId, status: JobStatus.Active, count: JOB_LIMITS.maxActiveJobs });
    const res = await request(h.app.getHttpServer())
      .get(SETUP_PATH)
      .set('Authorization', `Bearer ${token}`);
    expect(res.body).toEqual({
      activeCount: JOB_LIMITS.maxActiveJobs,
      maxActive: JOB_LIMITS.maxActiveJobs,
      canPost: false,
      defaultPhone: REGISTERED_PHONE,
    });
  });

  it('AC-05: khách chưa đăng nhập bị từ chối ở mọi API đăng tin', async () => {
    const server = h.app.getHttpServer();
    expect((await request(server).post(JOBS_PATH).send(VALID_JOB)).status).toBe(UNAUTHORIZED);
    expect((await request(server).get(SETUP_PATH)).status).toBe(UNAUTHORIZED);
  });

  it('người tìm việc không đăng được tin (kiểm vai trò ở máy chủ)', async () => {
    const seeker = await loginAs(h, UserRole.Seeker, '0911000002');
    const res = await post(VALID_JOB, seeker.token);
    expect(res.status).toBe(FORBIDDEN);
    expect(res.body.code).toBe(ErrorCode.Forbidden);
  });

  it('không có người tạo tin nào khi bị từ chối', async () => {
    await post({ ...VALID_JOB, payFrom: 1 });
    expect(h.store.jobs).toHaveLength(0);
  });
});
