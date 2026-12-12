import type { INestApplication } from '@nestjs/common';
import request from 'supertest';
import {
  ErrorCode,
  FieldErrorCode,
  JobStatus,
  MESSAGES,
  ModerationDecision,
  ModerationGroup,
  ModerationReason,
  ReportReason,
  ReportStatus,
  UserRole,
  formatMessage,
  type ModerationQueue,
} from '@can-nguoi/shared';
import {
  createModerationHarness,
  loginAs,
  openJob,
  type ModerationHarness,
} from './support/moderation-harness';

const QUEUE = '/api/admin/moderation/queue';
const LATE_HOURS = 26;
const report = (reason: ReportReason) => ({ reason, note: null, createdAt: new Date() });
const itemPath = (id: string) => `/api/admin/moderation/items/${id}`;

interface ActionCall {
  app: INestApplication;
  token: string;
  id: string;
}

function postAction(call: ActionCall, body: object): request.Test {
  return request(call.app.getHttpServer())
    .post(`${itemPath(call.id)}/actions`)
    .set('Authorization', `Bearer ${call.token}`)
    .send(body);
}

describe('Kiểm duyệt (FN-16)', () => {
  let h: ModerationHarness;
  let app: INestApplication;
  let admin: string;

  beforeEach(async () => {
    h = await createModerationHarness();
    app = h.app;
    admin = await loginAs(h, UserRole.Admin);
  });
  afterEach(() => app.close());

  it('chỉ quản trị viên mới xem được hàng chờ', async () => {
    const seeker = await loginAs(h, UserRole.Seeker);
    await request(app.getHttpServer()).get(QUEUE).expect(401);
    await request(app.getHttpServer())
      .get(QUEUE)
      .set('Authorization', `Bearer ${seeker}`)
      .expect(403);
  });

  it('xếp hàng chờ: lừa đảo, tự ẩn, từ khóa, khác; cùng nhóm thì cũ nhất trước; quá 24 giờ thì báo đỏ', async () => {
    h.store.seed(
      openJob({
        jobId: 'other',
        status: JobStatus.Active,
        reports: [report(ReportReason.WrongInfo)],
        waitingHours: 2,
      }),
    );
    h.store.seed(openJob({ jobId: 'kw-new', waitingHours: 1 }));
    h.store.seed(openJob({ jobId: 'kw-old', waitingHours: 5 }));
    h.store.seed(
      openJob({
        jobId: 'auto',
        status: JobStatus.Hidden,
        reports: [report(ReportReason.Inappropriate)],
        waitingHours: 3,
      }),
    );
    h.store.seed(
      openJob({
        jobId: 'scam',
        status: JobStatus.Active,
        reports: [
          {
            ...report(ReportReason.Scam),
            createdAt: new Date(Date.now() - LATE_HOURS * 3_600_000),
          },
        ],
      }),
    );
    const res = await request(app.getHttpServer())
      .get(QUEUE)
      .set('Authorization', `Bearer ${admin}`)
      .expect(200);
    const queue = res.body as ModerationQueue;
    expect(queue.items.map((i) => i.jobId)).toEqual(['scam', 'auto', 'kw-old', 'kw-new', 'other']);
    expect(queue.total).toBe(5);
    expect(queue.counts[ModerationGroup.Keyword]).toBe(2);
  });

  it('chi tiết: tô từ khóa bị bắt, báo cáo, người đăng và gợi ý khóa khi có nhiều vi phạm', async () => {
    h.store.keywords = ['đặt cọc'];
    h.store.seed(openJob({ jobId: 'j', description: 'Cần đặt cọc 500k', ownerViolations: 2 }));
    const res = await request(app.getHttpServer())
      .get(itemPath('j'))
      .set('Authorization', `Bearer ${admin}`)
      .expect(200);
    expect(res.body.matchedKeywords).toEqual(['đặt cọc']);
    expect(res.body.suggestLockOwner).toBe(true);
    expect(res.body.decisions).toContain(ModerationDecision.Approve);
  });

  it('AC-01: duyệt tin Chờ duyệt thì thành Đang tuyển, có hạn mới và người đăng được báo', async () => {
    h.store.seed(openJob({ jobId: 'j', title: 'Giữ trẻ' }));
    const res = await postAction(
      { app, token: admin, id: 'j' },
      { decision: ModerationDecision.Approve },
    ).expect(201);
    expect(res.body).toEqual({ jobId: 'j', status: JobStatus.Active });
    const [applied] = h.store.applied;
    expect(applied?.patch.expiresAt).toBeInstanceOf(Date);
    expect(h.notifier.sent).toEqual([
      {
        ownerId: 'owner-1',
        text: formatMessage(MESSAGES.moderation.notifyApproved, { title: 'Giữ trẻ' }),
      },
    ]);
  });

  it('AC-02: Ẩn hoặc Xóa không có lý do bị từ chối', async () => {
    h.store.seed(openJob({ jobId: 'j' }));
    const res = await postAction(
      { app, token: admin, id: 'j' },
      { decision: ModerationDecision.Hide },
    ).expect(400);
    expect(JSON.stringify(res.body)).toContain(FieldErrorCode.ModerationReasonRequired);
    await postAction(
      { app, token: admin, id: 'j' },
      { decision: ModerationDecision.Delete },
    ).expect(400);
    expect(h.store.applied).toHaveLength(0);
  });

  it('Ẩn có lý do: ghi lý do vào tin, đóng báo cáo và báo người đăng', async () => {
    h.store.seed(
      openJob({ jobId: 'j', status: JobStatus.Active, reports: [report(ReportReason.Scam)] }),
    );
    const body = { decision: ModerationDecision.Hide, reason: ModerationReason.Scam };
    await postAction({ app, token: admin, id: 'j' }, body).expect(201);
    const [applied] = h.store.applied;
    expect(applied?.patch.jobStatus).toBe(JobStatus.Hidden);
    expect(applied?.patch.reportStatus).toBe(ReportStatus.Resolved);
    expect(h.notifier.sent[0]?.text).toContain(MESSAGES.moderation.reason[ModerationReason.Scam]);
  });

  it('A3: bỏ qua báo cáo thì tin giữ nguyên trạng thái và không báo người đăng', async () => {
    h.store.seed(
      openJob({ jobId: 'j', status: JobStatus.Active, reports: [report(ReportReason.WrongInfo)] }),
    );
    const res = await postAction(
      { app, token: admin, id: 'j' },
      { decision: ModerationDecision.Dismiss },
    ).expect(201);
    expect(res.body.status).toBe(JobStatus.Active);
    expect(h.store.applied[0]?.patch.reportStatus).toBe(ReportStatus.Dismissed);
    expect(h.notifier.sent).toHaveLength(0);
  });

  it('hành động không hợp lệ với trạng thái hiện tại thì 409, mục không có thì 404', async () => {
    h.store.seed(
      openJob({ jobId: 'j', status: JobStatus.Active, reports: [report(ReportReason.WrongInfo)] }),
    );
    const res = await postAction(
      { app, token: admin, id: 'j' },
      { decision: ModerationDecision.Approve },
    ).expect(409);
    expect(res.body.code).toBe(ErrorCode.ModerationDecisionNotAllowed);
    const missing = await postAction(
      { app, token: admin, id: 'nope' },
      { decision: ModerationDecision.Dismiss },
    ).expect(404);
    expect(missing.body.code).toBe(ErrorCode.ModerationItemNotFound);
  });
});
