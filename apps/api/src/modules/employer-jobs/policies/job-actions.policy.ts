import { JOB_LIMITS, JobAction, JobStatus, daysToMillis } from '@can-nguoi/shared';

const { Edit, Fill, Extend, Repost, Delete, ViewReason } = JobAction;

// FSD FN-06, quy tắc xử lý: thao tác theo trạng thái.
const ACTIONS_BY_STATUS: Readonly<Record<JobStatus, readonly JobAction[]>> = {
  [JobStatus.Active]: [Edit, Fill, Extend, Repost, Delete],
  [JobStatus.PendingReview]: [Edit, Delete],
  [JobStatus.Filled]: [Repost, Delete],
  [JobStatus.Expired]: [Extend, Repost, Delete],
  [JobStatus.Hidden]: [ViewReason, Delete],
  [JobStatus.Deleted]: [],
};

export interface ActionSubject {
  status: JobStatus;
  expiresAt: Date | null;
}

export function isExpiredTooLong(expiresAt: Date | null, now: Date): boolean {
  if (!expiresAt) return false;
  return now.getTime() - expiresAt.getTime() > daysToMillis(JOB_LIMITS.reopenExpiredWithinDays);
}

export function listAvailableActions(job: ActionSubject, now: Date): JobAction[] {
  const actions = ACTIONS_BY_STATUS[job.status];
  const isStale = job.status === JobStatus.Expired && isExpiredTooLong(job.expiresAt, now);
  return actions.filter((action) => !(isStale && action === Extend));
}

export function canDo(job: ActionSubject, action: JobAction, now: Date): boolean {
  return listAvailableActions(job, now).includes(action);
}
