import { JobStatus } from '@can-nguoi/shared';
import type { JobExpiryStore, ReminderTarget, TimeWindow } from '../job-expiry.types';

export interface FakeJob {
  id: string;
  ownerId: string;
  title: string;
  status: JobStatus;
  isUrgent: boolean;
  expiresAt: Date | null;
  firstActiveAt: Date | null;
  expiringReminderSentAt: Date | null;
  askedIfFilledAt: Date | null;
}

export class InMemoryJobExpiryStore implements JobExpiryStore {
  private readonly jobs = new Map<string, FakeJob>();

  seed(job: FakeJob): void {
    this.jobs.set(job.id, job);
  }

  get(id: string): FakeJob {
    return this.jobs.get(id)!;
  }

  async expireDue(now: Date): Promise<number> {
    const due = this.active().filter((job) => job.expiresAt && job.expiresAt <= now);
    due.forEach((job) => (job.status = JobStatus.Expired));
    return due.length;
  }

  async findExpiringSoon({ from, to }: TimeWindow, limit: number): Promise<ReminderTarget[]> {
    const found = this.active().filter(
      (job) =>
        !job.expiringReminderSentAt && job.expiresAt && job.expiresAt > from && job.expiresAt <= to,
    );
    return found.slice(0, limit).map(toTarget);
  }

  async findAskCandidates(cutoff: Date, now: Date, limit: number): Promise<ReminderTarget[]> {
    const found = this.active().filter(
      (job) =>
        !job.isUrgent &&
        !job.askedIfFilledAt &&
        job.firstActiveAt &&
        job.firstActiveAt <= cutoff &&
        job.expiresAt &&
        job.expiresAt > now,
    );
    return found.slice(0, limit).map(toTarget);
  }

  async markExpiringReminded(jobId: string, at: Date): Promise<void> {
    this.get(jobId).expiringReminderSentAt = at;
  }

  async markAsked(jobId: string, at: Date): Promise<void> {
    this.get(jobId).askedIfFilledAt = at;
  }

  private active(): FakeJob[] {
    return [...this.jobs.values()].filter((job) => job.status === JobStatus.Active);
  }
}

function toTarget({ id, ownerId, title }: FakeJob): ReminderTarget {
  return { id, ownerId, title };
}
