import {
  JOB_DURATION_DAYS,
  JobStatus,
  MESSAGES,
  MODERATION_LIMITS,
  ModerationAction,
  ModerationDecision,
  ModerationGroup,
  ReportReason,
  ReportStatus,
  formatMessage,
  type ModerationActionInput,
} from '@can-nguoi/shared';
import { canTransition } from '../jobs/job-state-machine';
import { normalizeForMatch } from '../job-posting/policies/suspicious-text.policy';
import type { DecisionPatch, OpenJob } from './moderation.types';

const MS_PER_HOUR = 3_600_000;
const HOURS_PER_DAY = 24;
const MS_PER_DAY = HOURS_PER_DAY * MS_PER_HOUR;

// FN-16: thứ tự ưu tiên của hàng chờ (đứng trước = xử lý trước).
export const GROUP_PRIORITY: readonly ModerationGroup[] = [
  ModerationGroup.Scam,
  ModerationGroup.AutoHidden,
  ModerationGroup.Keyword,
  ModerationGroup.Other,
];

export function resolveGroup(job: OpenJob): ModerationGroup {
  if (job.reports.some((report) => report.reason === ReportReason.Scam)) {
    return ModerationGroup.Scam;
  }
  if (job.status === JobStatus.Hidden && job.reports.length > 0) return ModerationGroup.AutoHidden;
  if (job.status === JobStatus.PendingReview) return ModerationGroup.Keyword;
  return ModerationGroup.Other;
}

export function findMatchedKeywords(job: OpenJob, keywords: readonly string[]): string[] {
  const haystack = normalizeForMatch([job.title, job.description ?? ''].join(' '));
  return keywords.filter((keyword) => haystack.includes(normalizeForMatch(keyword)));
}

// Tính từ lúc tin vào hàng chờ: lúc đăng (Chờ duyệt) hoặc báo cáo mới cũ nhất.
export function waitingSince(job: OpenJob): Date {
  const times = job.reports.map((report) => report.createdAt.getTime());
  if (job.status === JobStatus.PendingReview) times.push(job.createdAt.getTime());
  return new Date(Math.min(...times));
}

export function waitingHours(job: OpenJob, now: Date): number {
  return Math.max(0, Math.floor((now.getTime() - waitingSince(job).getTime()) / MS_PER_HOUR));
}

export function isLate(hours: number): boolean {
  return hours >= MODERATION_LIMITS.handleWithinHours;
}

export function availableDecisions(job: OpenJob): ModerationDecision[] {
  const found: ModerationDecision[] = [];
  if (job.status === JobStatus.PendingReview) found.push(ModerationDecision.Approve);
  if (job.status === JobStatus.Hidden) found.push(ModerationDecision.Restore);
  if (canTransition(job.status, JobStatus.Hidden) && job.status !== JobStatus.Hidden) {
    found.push(ModerationDecision.Hide);
  }
  if (canTransition(job.status, JobStatus.Deleted)) found.push(ModerationDecision.Delete);
  if (job.reports.length > 0) found.push(ModerationDecision.Dismiss);
  return found;
}

function describeReason(input: ModerationActionInput): string | null {
  if (!input.reason) return null;
  const label = MESSAGES.moderation.reason[input.reason];
  return input.note ? `${label}: ${input.note}` : label;
}

// A1: tin được duyệt có hạn tính từ lúc duyệt.
function approvedExpiry(job: OpenJob, now: Date): Date {
  const days = job.isUrgent ? JOB_DURATION_DAYS.urgentDefault : JOB_DURATION_DAYS.normalDefault;
  return new Date(now.getTime() + days * MS_PER_DAY);
}

// A2: tin đã quá hạn thì khôi phục thành Hết hạn thay vì Đang tuyển.
function restoredStatus(job: OpenJob, now: Date): JobStatus {
  const isStillValid = job.expiresAt !== null && job.expiresAt.getTime() > now.getTime();
  return isStillValid ? JobStatus.Active : JobStatus.Expired;
}

interface PatchContext {
  job: OpenJob;
  input: ModerationActionInput;
  actorId: string;
  now: Date;
}

type PatchBuilder = (context: PatchContext) => Partial<DecisionPatch>;

const PATCH_BUILDERS: Record<ModerationDecision, PatchBuilder> = {
  [ModerationDecision.Approve]: ({ job, now }) => ({
    action: ModerationAction.Approve,
    jobStatus: JobStatus.Active,
    expiresAt: approvedExpiry(job, now),
    hiddenReason: null,
    refreshedAt: now,
  }),
  [ModerationDecision.Restore]: ({ job, now }) => ({
    action: ModerationAction.Restore,
    jobStatus: restoredStatus(job, now),
    hiddenReason: null,
  }),
  [ModerationDecision.Hide]: ({ input }) => ({
    action: ModerationAction.Hide,
    jobStatus: JobStatus.Hidden,
    hiddenReason: describeReason(input),
  }),
  [ModerationDecision.Delete]: () => ({
    action: ModerationAction.Delete,
    jobStatus: JobStatus.Deleted,
  }),
  [ModerationDecision.Dismiss]: () => ({
    action: ModerationAction.DismissReport,
    reportStatus: ReportStatus.Dismissed,
  }),
};

export function buildPatch(context: PatchContext): DecisionPatch {
  const { input, actorId } = context;
  const base = { actorId, logReason: describeReason(input), reportStatus: ReportStatus.Resolved };
  return { ...base, ...PATCH_BUILDERS[input.decision](context) } as DecisionPatch;
}

const OWNER_TEXTS: Partial<Record<ModerationDecision, string>> = {
  [ModerationDecision.Approve]: MESSAGES.moderation.notifyApproved,
  [ModerationDecision.Restore]: MESSAGES.moderation.notifyApproved,
  [ModerationDecision.Hide]: MESSAGES.moderation.notifyHidden,
  [ModerationDecision.Delete]: MESSAGES.moderation.notifyDeleted,
};

export function buildOwnerText(job: OpenJob, input: ModerationActionInput): string | null {
  const template = OWNER_TEXTS[input.decision];
  if (!template) return null;
  return formatMessage(template, { title: job.title, reason: describeReason(input) ?? '' });
}
