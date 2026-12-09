import type { JobDetailRow, JobDetailSource, SimilarJobsQuery } from '../job-detail.types';
import { isListable } from '../job-list-rules';
import { compareForList } from '../job-list-rules';
import type { JobListRow } from '../job-list.types';

export interface StoredDetail extends JobDetailRow {
  contactPhone: string;
}

export class InMemoryJobDetailSource implements JobDetailSource {
  readonly jobs: StoredDetail[] = [];

  async findById(id: string): Promise<JobDetailRow | null> {
    return this.jobs.find((job) => job.id === id) ?? null;
  }

  async findSimilar(query: SimilarJobsQuery): Promise<JobListRow[]> {
    const matches = this.jobs.filter((job) => this.isSimilar(job, query));
    return matches
      .map((job) => ({ ...job, areaName: job.areaName }))
      .sort(compareForList)
      .slice(0, query.limit);
  }

  private isSimilar(job: StoredDetail, query: SimilarJobsQuery): boolean {
    if (job.id === query.jobId || !isListable(job, query.now)) return false;
    return job.categoryId === query.categoryId || job.areaId === query.areaId;
  }
}
