import { compareForList, isListable } from '../job-list-rules';
import type { JobListQuery, JobListResult, JobListRow } from '../job-list.types';

export interface StoredJob extends JobListRow {
  status: string;
  expiresAt: Date | null;
}

export class InMemoryJobListRepository {
  readonly jobs: StoredJob[] = [];

  async findPage({ now, offset, limit }: JobListQuery): Promise<JobListResult> {
    const listable = this.jobs.filter((job) => isListable(job, now)).sort(compareForList);
    return { rows: listable.slice(offset, offset + limit), total: listable.length };
  }
}
