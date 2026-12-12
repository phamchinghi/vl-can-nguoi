import {
  MODERATION_LIMITS,
  type ModerationDetail,
  type ModerationGroup,
  type ModerationQueue,
  type ModerationQueueItem,
} from '@can-nguoi/shared';
import {
  GROUP_PRIORITY,
  availableDecisions,
  findMatchedKeywords,
  isLate,
  resolveGroup,
  waitingHours,
} from '../moderation-rules';
import type { OpenJob } from '../moderation.types';

export function toQueueItem(
  job: OpenJob,
  keywords: readonly string[],
  now: Date,
): ModerationQueueItem {
  const hours = waitingHours(job, now);
  const matched = findMatchedKeywords(job, keywords);
  return {
    jobId: job.jobId,
    title: job.title,
    ownerName: job.ownerName,
    group: resolveGroup(job),
    reportCount: job.reports.length,
    ownerViolations: job.ownerViolations,
    waitingHours: hours,
    isLate: isLate(hours),
    keyword: matched[0] ?? null,
  };
}

function compareItems(a: ModerationQueueItem, b: ModerationQueueItem): number {
  const byGroup = GROUP_PRIORITY.indexOf(a.group) - GROUP_PRIORITY.indexOf(b.group);
  return byGroup !== 0 ? byGroup : b.waitingHours - a.waitingHours;
}

function countGroups(items: readonly ModerationQueueItem[]): Record<ModerationGroup, number> {
  const counts = Object.fromEntries(GROUP_PRIORITY.map((group) => [group, 0])) as Record<
    ModerationGroup,
    number
  >;
  for (const item of items) counts[item.group] += 1;
  return counts;
}

export function toQueue(items: ModerationQueueItem[]): ModerationQueue {
  const sorted = [...items].sort(compareItems);
  return { counts: countGroups(sorted), total: sorted.length, items: sorted };
}

export function toDetail(job: OpenJob, keywords: readonly string[]): ModerationDetail {
  return {
    jobId: job.jobId,
    title: job.title,
    description: job.description,
    payNote: job.payNote,
    status: job.status,
    group: resolveGroup(job),
    matchedKeywords: findMatchedKeywords(job, keywords),
    reports: job.reports.map((report) => ({
      reason: report.reason,
      note: report.note,
      createdAt: report.createdAt.toISOString(),
    })),
    owner: { name: job.ownerName, phone: job.ownerPhone, violations: job.ownerViolations },
    suggestLockOwner: job.ownerViolations >= MODERATION_LIMITS.repeatScamSuggestLock,
    decisions: availableDecisions(job),
  };
}
