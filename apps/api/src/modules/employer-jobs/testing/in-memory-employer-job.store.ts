import { JobStatus } from '@can-nguoi/shared';
import type {
  EmployerJobRecord,
  EmployerJobRow,
  EmployerJobStore,
  JobUpdate,
  StatusCounts,
} from '../employer-jobs.types';

export interface SeedJob {
  record: EmployerJobRecord;
  hiddenReason?: string;
  viewCount?: number;
  contactClickCount?: number;
}

export class InMemoryEmployerJobStore implements EmployerJobStore {
  private readonly jobs = new Map<string, SeedJob>();

  seed(job: SeedJob): void {
    this.jobs.set(job.record.id, job);
  }

  get(jobId: string): EmployerJobRecord {
    return this.jobs.get(jobId)!.record;
  }

  async listByOwner(ownerId: string, status: JobStatus): Promise<EmployerJobRow[]> {
    return [...this.jobs.values()]
      .filter(({ record }) => record.ownerId === ownerId && record.status === status)
      .map(toRow);
  }

  async countByStatus(ownerId: string): Promise<StatusCounts> {
    const counts: StatusCounts = {};
    for (const { record } of this.jobs.values()) {
      if (record.ownerId !== ownerId || record.status === JobStatus.Deleted) continue;
      counts[record.status] = (counts[record.status] ?? 0) + 1;
    }
    return counts;
  }

  async findOwned(ownerId: string, jobId: string): Promise<EmployerJobRecord | null> {
    const found = this.jobs.get(jobId)?.record;
    return found && found.ownerId === ownerId ? found : null;
  }

  async update(jobId: string, change: JobUpdate): Promise<void> {
    const job = this.jobs.get(jobId)!;
    const { content, lifecycle } = change;
    const { status, expiresAt } = lifecycle;
    if (status) job.record.status = status;
    if (expiresAt !== undefined) job.record.expiresAt = expiresAt;
    if (content) job.record.content = content;
  }
}

function toRow({ record, hiddenReason, viewCount, contactClickCount }: SeedJob): EmployerJobRow {
  return {
    id: record.id,
    title: record.content.title,
    status: record.status,
    isUrgent: record.content.isUrgent,
    expiresAt: record.expiresAt,
    firstActiveAt: record.firstActiveAt,
    hiddenReason: hiddenReason ?? null,
    viewCount: viewCount ?? 0,
    contactClickCount: contactClickCount ?? 0,
  };
}
