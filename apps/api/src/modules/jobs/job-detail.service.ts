import { Inject, Injectable } from '@nestjs/common';
import { ErrorCode, LIST_LIMITS, type JobDetailResponse } from '@can-nguoi/shared';
import { Clock } from '../../common/clock/clock';
import { AppError } from '../../common/errors/app-error';
import { JOB_DETAIL_SOURCE } from './job-detail.tokens';
import { isPubliclyViewable, isRecruiting } from './job-detail-rules';
import type { JobDetailSource } from './job-detail.types';
import { toJobDetail } from './mappers/job-detail.mapper';
import { toJobListItem } from './mappers/job-list.mapper';

@Injectable()
export class JobDetailService {
  constructor(
    @Inject(JOB_DETAIL_SOURCE) private readonly source: JobDetailSource,
    private readonly clock: Clock,
  ) {}

  async getPublicDetail(id: string): Promise<JobDetailResponse> {
    const row = await this.source.findById(id);
    if (!row || !isPubliclyViewable(row.status)) throw new AppError(ErrorCode.JobNotFound);
    const now = this.clock.now();
    const similar = await this.source.findSimilar({
      jobId: row.id,
      categoryId: row.categoryId,
      areaId: row.areaId,
      now,
      limit: LIST_LIMITS.similarJobs,
    });
    return { job: toJobDetail(row, isRecruiting(row, now)), similar: similar.map(toJobListItem) };
  }
}
