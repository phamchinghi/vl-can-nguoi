import { JobStatus } from '@can-nguoi/shared';
import { Clock } from '../../../common/clock/clock';
import type { JobPostingStore, NewJobData } from '../job-posting.types';

export interface StoredJob extends NewJobData {
  id: string;
  createdAt: Date;
}

export interface SeedOptions {
  ownerId: string;
  status: JobStatus;
  count: number;
  createdAt?: Date;
}

const OPEN_STATUSES: readonly JobStatus[] = [JobStatus.Active, JobStatus.PendingReview];

export class InMemoryJobPostingStore implements JobPostingStore {
  readonly jobs: StoredJob[] = [];

  constructor(private readonly clock: Clock) {}

  async countOpenByOwner(ownerId: string): Promise<number> {
    return this.jobs.filter((job) => job.ownerId === ownerId && OPEN_STATUSES.includes(job.status))
      .length;
  }

  async countCreatedSince(ownerId: string, since: Date): Promise<number> {
    return this.jobs.filter((job) => job.ownerId === ownerId && job.createdAt >= since).length;
  }

  readonly ownerPhones = new Map<string, string>();

  async findOwnerPhone(ownerId: string): Promise<string | null> {
    return this.ownerPhones.get(ownerId) ?? null;
  }

  async create(data: NewJobData): Promise<{ id: string }> {
    const id = `job-${this.jobs.length + 1}`;
    this.jobs.push({ ...data, id, createdAt: this.clock.now() });
    return { id };
  }

  // Dựng sẵn tin cũ cho test giới hạn.
  seed({ ownerId, status, count, createdAt }: SeedOptions): void {
    for (let index = 0; index < count; index += 1) {
      const base = this.jobs[0] ?? ({} as NewJobData);
      this.jobs.push({
        ...base,
        ownerId,
        status,
        id: `seed-${this.jobs.length + 1}`,
        createdAt: createdAt ?? this.clock.now(),
      });
    }
  }
}
