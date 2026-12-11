import { compareForList, isListable } from '../job-list-rules';
import type { JobSearchCriteria } from '@can-nguoi/shared';
import type { JobListQuery, JobListResult, JobListRow } from '../job-list.types';

export interface StoredJob extends JobListRow {
  status: string;
  expiresAt: Date | null;
}

export class InMemoryJobListRepository {
  readonly jobs: StoredJob[] = [];
  lastCriteria: JobSearchCriteria = {};

  async findPage({ now, offset, limit, criteria }: JobListQuery): Promise<JobListResult> {
    this.lastCriteria = criteria;
    const listable = this.jobs.filter((job) => isListable(job, now)).sort(compareForList);
    return { rows: listable.slice(offset, offset + limit), total: listable.length };
  }
}
