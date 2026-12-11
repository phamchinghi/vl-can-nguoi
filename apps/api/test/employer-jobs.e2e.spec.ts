import { ErrorCode, JOB_LIMITS, JobAction, JobStatus, UserRole, addDays } from '@can-nguoi/shared';
import request from 'supertest';
import { buildJob, createEmployerJobsHarness } from './support/employer-jobs-harness';
import { JOB_ID, seedJob, send, type CallContext } from './support/employer-jobs-calls';
import { NOW, VALID_JOB, loginAs } from './support/posting-harness';

const BASE = '/api/employer/jobs';
const OK = 200;
const BAD_REQUEST = 400;
const FORBIDDEN = 403;
const NOT_FOUND = 404;
const CONFLICT = 409;
const UNAUTHORIZED = 401;
const WEEK = 7;
const TEN_DAYS = 10;
const OVER_WINDOW = JOB_LIMITS.reopenExpiredWithinDays + 1;

describe('Quản lý tin của tôi (FN-06)', () => {
  let ctx: CallContext;

  beforeEach(async () => {
    const h = await createEmployerJobsHarness();
    const login = await loginAs(h as never, UserRole.Employer);
    ctx = { h, token: login.token, ownerId: login.userId };
  });
  afterEach(async () => {
    await ctx.h.app.close();
  });

  it('liệt kê theo thẻ trạng thái, kèm số đếm và thao tác', async () => {
    seedJob(ctx, JobStatus.Active);
    const res = await send(ctx, ['get', `${BASE}?status=active`]);
    expect(res.status).toBe(OK);
    expect(res.body.counts.active).toBe(1);
    expect(res.body.items[0].actions).toContain(JobAction.Fill);
  });

  it('AC-01: Đã tuyển đủ chuyển tin sang Đã tuyển đủ', async () => {
    seedJob(ctx, JobStatus.Active);
    const res = await send(ctx, ['post', `${BASE}/${JOB_ID}/fill`]);
    expect(res.status).toBe(OK);
    expect(res.body.status).toBe(JobStatus.Filled);
    expect(ctx.h.jobs.get(JOB_ID).status).toBe(JobStatus.Filled);
  });

  it('AC-02: hết hạn 10 ngày, gia hạn 7 ngày thì Đang tuyển, hạn = hôm nay + 7', async () => {
    seedJob(ctx, JobStatus.Expired, { expiresInDays: -TEN_DAYS, firstActiveDaysAgo: TEN_DAYS * 2 });
    const res = await send(ctx, ['post', `${BASE}/${JOB_ID}/extend`], { days: WEEK });
    expect(res.status).toBe(OK);
    expect(res.body.status).toBe(JobStatus.Active);
    expect(res.body.expiresAt).toBe(addDays(NOW, WEEK).toISOString());
  });

  it('A2: hết hạn quá 30 ngày thì không gia hạn', async () => {
    seedJob(ctx, JobStatus.Expired, {
      expiresInDays: -OVER_WINDOW,
      firstActiveDaysAgo: OVER_WINDOW * 2,
    });
    const res = await send(ctx, ['post', `${BASE}/${JOB_ID}/extend`], { days: WEEK });
    expect(res.status).toBe(CONFLICT);
    expect(res.body.code).toBe(ErrorCode.JobActionNotAllowed);
  });

  it('A3: gia hạn tin hết hạn khi đã đủ 10 tin đang mở thì bị chặn', async () => {
    seedJob(ctx, JobStatus.Expired, { expiresInDays: -1 });
    ctx.h.posting.seed({
      ownerId: ctx.ownerId,
      status: JobStatus.Active,
      count: JOB_LIMITS.maxActiveJobs,
    });
    const res = await send(ctx, ['post', `${BASE}/${JOB_ID}/extend`], { days: WEEK });
    expect(res.status).toBe(CONFLICT);
    expect(res.body.code).toBe(ErrorCode.JobActiveLimitReached);
  });

  it('tổng đời tin quá 60 ngày thì chặn gia hạn', async () => {
    seedJob(ctx, JobStatus.Active, { firstActiveDaysAgo: JOB_LIMITS.maxTotalLifetimeDays });
    const res = await send(ctx, ['post', `${BASE}/${JOB_ID}/extend`], { days: WEEK });
    expect(res.status).toBe(CONFLICT);
    expect(res.body.code).toBe(ErrorCode.JobLifetimeExceeded);
  });

  it('A4: tin bị ẩn không sửa, không gia hạn nhưng xóa được', async () => {
    seedJob(ctx, JobStatus.Hidden);
    const edit = await send(ctx, ['put', `${BASE}/${JOB_ID}`], VALID_JOB);
    const extend = await send(ctx, ['post', `${BASE}/${JOB_ID}/extend`], { days: WEEK });
    const del = await send(ctx, ['delete', `${BASE}/${JOB_ID}`]);
    expect(edit.body.code).toBe(ErrorCode.JobActionNotAllowed);
    expect(extend.body.code).toBe(ErrorCode.JobActionNotAllowed);
    expect(del.body.status).toBe(JobStatus.Deleted);
  });

  it('A1: sửa tin có từ khóa đáng ngờ thì về Chờ duyệt', async () => {
    seedJob(ctx, JobStatus.Active);
    const body = { ...VALID_JOB, title: 'Cần phụ quán, đặt cọc trước' };
    const res = await send(ctx, ['put', `${BASE}/${JOB_ID}`], body);
    expect(res.status).toBe(OK);
    expect(res.body.status).toBe(JobStatus.PendingReview);
  });

  it('sửa tin sạch giữ nguyên trạng thái và lưu nội dung mới', async () => {
    seedJob(ctx, JobStatus.Active);
    const body = { ...VALID_JOB, title: 'Cần phụ quán buổi chiều' };
    const res = await send(ctx, ['put', `${BASE}/${JOB_ID}`], body);
    expect(res.body.status).toBe(JobStatus.Active);
    expect(ctx.h.jobs.get(JOB_ID).content.title).toBe(body.title);
  });

  it('xóa tin xong thì không còn tìm thấy', async () => {
    seedJob(ctx, JobStatus.Active);
    await send(ctx, ['delete', `${BASE}/${JOB_ID}`]);
    const again = await send(ctx, ['get', `${BASE}/${JOB_ID}`]);
    expect(again.status).toBe(NOT_FOUND);
  });

  it('tin của người khác coi như không tồn tại', async () => {
    const record = buildJob({ id: JOB_ID, ownerId: 'other', status: JobStatus.Active });
    ctx.h.jobs.seed({ record });
    const res = await send(ctx, ['post', `${BASE}/${JOB_ID}/fill`]);
    expect(res.status).toBe(NOT_FOUND);
  });

  it('số ngày gia hạn không hợp lệ bị từ chối', async () => {
    seedJob(ctx, JobStatus.Active);
    const res = await send(ctx, ['post', `${BASE}/${JOB_ID}/extend`], { days: TEN_DAYS });
    expect(res.status).toBe(BAD_REQUEST);
  });

  it('khách bị 401, người tìm việc bị 403', async () => {
    const guest = await request(ctx.h.app.getHttpServer()).get(BASE);
    const seeker = await loginAs(ctx.h as never, UserRole.Seeker, '0911000002');
    const res = await send({ ...ctx, token: seeker.token }, ['get', BASE]);
    expect(guest.status).toBe(UNAUTHORIZED);
    expect(res.status).toBe(FORBIDDEN);
  });
});
