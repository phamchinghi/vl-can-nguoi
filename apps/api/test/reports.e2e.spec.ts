import request from 'supertest';
import {
  ErrorCode,
  FieldErrorCode,
  JobStatus,
  MESSAGES,
  REPORT_LIMITS,
  ReportReason,
  type ReportStatusView,
} from '@can-nguoi/shared';
import {
  createReportsHarness,
  loginReporter,
  type ReportsHarness,
} from './support/reports-harness';

const CREATED = 201;
const BAD_REQUEST = 400;
const UNAUTHORIZED = 401;
const FORBIDDEN = 403;
const NOT_FOUND = 404;
const CONFLICT = 409;
const TOO_MANY = 429;
const JOB_ID = 'job-1';
const OWNER_ID = 'owner-1';
const BODY = { reason: ReportReason.WrongInfo };

function path(jobId = JOB_ID): string {
  return `/api/jobs/${jobId}/reports`;
}

interface Call {
  token: string;
  jobId?: string;
}

function post(h: ReportsHarness, call: Call, body: object): request.Test {
  const agent = request(h.app.getHttpServer()).post(path(call.jobId));
  return agent.set('Authorization', `Bearer ${call.token}`).send(body);
}

async function reporters(h: ReportsHarness, count: number): Promise<string[]> {
  const tokens: string[] = [];
  for (let index = 0; index < count; index += 1) {
    tokens.push((await loginReporter(h, `09110000${String(index).padStart(2, '0')}`)).token);
  }
  return tokens;
}

describe('Báo cáo tin vi phạm (FN-15)', () => {
  let h: ReportsHarness;

  beforeEach(async () => {
    h = await createReportsHarness();
    h.store.seedJob(JOB_ID, { ownerId: OWNER_ID, status: JobStatus.Active });
  });
  afterEach(async () => {
    await h.app.close();
  });

  it('cần đăng nhập', async () => {
    const res = await request(h.app.getHttpServer()).post(path()).send(BODY);
    expect(res.status).toBe(UNAUTHORIZED);
  });

  it('gửi báo cáo thành công và không lộ ai đã báo cáo', async () => {
    const [token] = await reporters(h, 1);
    const res = await post(h, { token: token! }, BODY);
    expect(res.status).toBe(CREATED);
    expect(res.body).toEqual({ isReported: true });
    expect(h.store.reports).toHaveLength(1);
  });

  it('tin không tồn tại hoặc đã bị ẩn trả 404', async () => {
    const [token] = await reporters(h, 1);
    h.store.seedJob('hidden', { ownerId: OWNER_ID, status: JobStatus.Hidden });
    expect((await post(h, { token: token!, jobId: 'none' }, BODY)).status).toBe(NOT_FOUND);
    expect((await post(h, { token: token!, jobId: 'hidden' }, BODY)).status).toBe(NOT_FOUND);
  });

  it('người đăng không tự báo cáo tin của mình', async () => {
    const account = await loginReporter(h, '0911999999');
    h.store.seedJob('mine', { ownerId: account.userId, status: JobStatus.Active });
    expect((await post(h, { token: account.token, jobId: 'mine' }, BODY)).status).toBe(FORBIDDEN);
  });

  it('A1: báo cáo lần hai bị từ chối và trạng thái là Đã báo cáo; AC-02: chỉ tính một', async () => {
    const [token] = await reporters(h, 1);
    await post(h, { token: token! }, BODY);
    const again = await post(h, { token: token! }, BODY);
    expect(again.status).toBe(CONFLICT);
    expect(again.body.code).toBe(ErrorCode.ReportAlreadySent);
    expect(h.store.reports).toHaveLength(1);
    const mine = await request(h.app.getHttpServer())
      .get(`${path()}/mine`)
      .set('Authorization', `Bearer ${token}`);
    expect((mine.body as ReportStatusView).isReported).toBe(true);
  });

  it('A2: chọn Khác mà không ghi chú báo "Vui lòng mô tả vấn đề"', async () => {
    const [token] = await reporters(h, 1);
    const res = await post(h, { token: token! }, { reason: ReportReason.Other });
    expect(res.status).toBe(BAD_REQUEST);
    expect(res.body.details[0].code).toBe(FieldErrorCode.ReportNoteRequired);
    expect(MESSAGES.fieldErrors[FieldErrorCode.ReportNoteRequired]).toBe('Vui lòng mô tả vấn đề');
  });

  it('AC-01: đủ ba người khác nhau báo cáo thì tin bị ẩn ngay ở báo cáo thứ ba', async () => {
    const tokens = await reporters(h, REPORT_LIMITS.reportsToAutoHide);
    for (const token of tokens.slice(0, -1)) await post(h, { token: token }, BODY);
    expect(h.store.hidden).toEqual([]);
    await post(h, { token: tokens[tokens.length - 1]! }, BODY);
    expect(h.store.hidden).toEqual([JOB_ID]);
    expect((await h.store.findTarget(JOB_ID))?.status).toBe(JobStatus.Hidden);
  });

  it('A3: quá hạn mức trong ngày thì không nhận thêm và đánh dấu để xem xét lạm dụng', async () => {
    const [token] = (await reporters(h, 1)) as [string];
    for (let index = 0; index < REPORT_LIMITS.reportsPerUserPerDay; index += 1) {
      h.store.seedJob(`bulk-${index}`, { ownerId: OWNER_ID, status: JobStatus.Active });
      expect((await post(h, { token: token, jobId: `bulk-${index}` }, BODY)).status).toBe(CREATED);
    }
    const over = await post(h, { token: token }, BODY);
    expect(over.status).toBe(TOO_MANY);
    expect(over.body.code).toBe(ErrorCode.ReportDailyLimitReached);
    expect(h.store.reports.every((report) => report.isAbuseFlagged)).toBe(true);
  });

  it('tin đã tuyển đủ vẫn báo cáo được nhưng không bị tự ẩn', async () => {
    h.store.seedJob('filled', { ownerId: OWNER_ID, status: JobStatus.Filled });
    for (const token of await reporters(h, REPORT_LIMITS.reportsToAutoHide)) {
      expect((await post(h, { token: token, jobId: 'filled' }, BODY)).status).toBe(CREATED);
    }
    expect(h.store.hidden).toEqual([]);
  });
});
