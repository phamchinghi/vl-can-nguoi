import { Inject, Injectable } from '@nestjs/common';
import { JobStatus, type EmployerJobCounts, type EmployerJobList } from '@can-nguoi/shared';
import { Clock } from '../../common/clock/clock';
import { EMPLOYER_JOB_STORE } from './employer-jobs.tokens';
import type { EmployerJobStore, StatusCounts } from './employer-jobs.types';
import { toSummary } from './mappers/employer-job.mapper';

function toCounts(counts: StatusCounts): EmployerJobCounts {
  return {
    active: counts[JobStatus.Active] ?? 0,
    pending_review: counts[JobStatus.PendingReview] ?? 0,
    filled: counts[JobStatus.Filled] ?? 0,
    expired: counts[JobStatus.Expired] ?? 0,
    hidden: counts[JobStatus.Hidden] ?? 0,
  };
}

@Injectable()
export class EmployerJobListService {
  constructor(
    @Inject(EMPLOYER_JOB_STORE) private readonly store: EmployerJobStore,
    private readonly clock: Clock,
  ) {}

  async list(ownerId: string, status: JobStatus): Promise<EmployerJobList> {
    const rows = await this.store.listByOwner(ownerId, status);
    const counts = await this.store.countByStatus(ownerId);
    const now = this.clock.now();
    return { items: rows.map((row) => toSummary(row, now)), counts: toCounts(counts) };
  }
}
