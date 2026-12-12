import {
  JobStatus,
  MESSAGES,
  ModerationAction,
  ModerationDecision,
  ModerationGroup,
  ModerationReason,
  ReportReason,
  ReportStatus,
} from '@can-nguoi/shared';
import { NOW } from '../../../test/support/posting-harness';
import {
  availableDecisions,
  buildPatch,
  findMatchedKeywords,
  isLate,
  resolveGroup,
  waitingHours,
} from './moderation-rules';
import type { OpenJob } from './moderation.types';

const HOUR_MS = 3_600_000;
const HOURS = 5;

function job(overrides: Partial<OpenJob> = {}): OpenJob {
  return {
    jobId: 'job-1',
    title: 'Giữ trẻ',
    description: 'Đặt cọc 500k',
    payNote: null,
    status: JobStatus.PendingReview,
    isUrgent: false,
    createdAt: new Date(NOW.getTime() - HOURS * HOUR_MS),
    expiresAt: null,
    ownerId: 'o',
    ownerName: 'Chủ',
    ownerPhone: '0900000001',
    ownerViolations: 0,
    reports: [],
    ...overrides,
  };
}

const scamReport = { reason: ReportReason.Scam, note: null, createdAt: NOW };
const otherReport = { reason: ReportReason.WrongInfo, note: null, createdAt: NOW };

describe('moderation rules', () => {
  it('groups by severity: scam first, then auto-hidden, keyword, other', () => {
    expect(resolveGroup(job({ reports: [scamReport] }))).toBe(ModerationGroup.Scam);
    const hidden = job({ status: JobStatus.Hidden, reports: [otherReport] });
    expect(resolveGroup(hidden)).toBe(ModerationGroup.AutoHidden);
    expect(resolveGroup(job())).toBe(ModerationGroup.Keyword);
    const active = job({ status: JobStatus.Active, reports: [otherReport] });
    expect(resolveGroup(active)).toBe(ModerationGroup.Other);
  });

  it('matches keywords ignoring case and diacritics', () => {
    expect(findMatchedKeywords(job(), ['dat coc', 'thu phi'])).toEqual(['dat coc']);
  });

  it('counts waiting time and flags items past 24 hours', () => {
    expect(waitingHours(job(), NOW)).toBe(HOURS);
    expect(isLate(23)).toBe(false);
    expect(isLate(24)).toBe(true);
  });

  it('offers only decisions the state machine allows', () => {
    expect(availableDecisions(job())).toEqual([
      ModerationDecision.Approve,
      ModerationDecision.Hide,
      ModerationDecision.Delete,
    ]);
    const hidden = job({ status: JobStatus.Hidden, reports: [otherReport] });
    expect(availableDecisions(hidden)).toEqual([
      ModerationDecision.Restore,
      ModerationDecision.Delete,
      ModerationDecision.Dismiss,
    ]);
    const filled = job({ status: JobStatus.Filled, reports: [otherReport] });
    expect(availableDecisions(filled)).toEqual([
      ModerationDecision.Delete,
      ModerationDecision.Dismiss,
    ]);
  });

  it('A1: approve starts a fresh expiry from the approval time', () => {
    const patch = buildPatch({
      job: job(),
      input: { decision: ModerationDecision.Approve },
      actorId: 'a',
      now: NOW,
    });
    expect(patch.jobStatus).toBe(JobStatus.Active);
    expect(patch.expiresAt?.getTime()).toBeGreaterThan(NOW.getTime());
  });

  it('A2: restoring an expired job makes it Expired, not Active', () => {
    const past = new Date(NOW.getTime() - HOUR_MS);
    const hidden = job({ status: JobStatus.Hidden, expiresAt: past });
    const patch = buildPatch({
      job: hidden,
      input: { decision: ModerationDecision.Restore },
      actorId: 'a',
      now: NOW,
    });
    expect(patch.jobStatus).toBe(JobStatus.Expired);
  });

  it('A3: dismissing keeps the job and marks reports dismissed', () => {
    const patch = buildPatch({
      job: job({ reports: [otherReport] }),
      input: { decision: ModerationDecision.Dismiss },
      actorId: 'a',
      now: NOW,
    });
    expect(patch.jobStatus).toBeUndefined();
    expect(patch.reportStatus).toBe(ReportStatus.Dismissed);
    expect(patch.action).toBe(ModerationAction.DismissReport);
  });

  it('hide records the reason on the job', () => {
    const input = { decision: ModerationDecision.Hide, reason: ModerationReason.FeeRequired };
    const patch = buildPatch({ job: job(), input, actorId: 'a', now: NOW });
    expect(patch.jobStatus).toBe(JobStatus.Hidden);
    expect(patch.hiddenReason).toContain(MESSAGES.moderation.reason[ModerationReason.FeeRequired]);
  });
});
