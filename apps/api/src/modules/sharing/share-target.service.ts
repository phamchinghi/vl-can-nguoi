import { Inject, Injectable } from '@nestjs/common';
import { ErrorCode } from '@can-nguoi/shared';
import { Clock } from '../../common/clock/clock';
import { AppError } from '../../common/errors/app-error';
import { JOB_DETAIL_SOURCE } from '../jobs/job-detail.tokens';
import { isRecruiting } from '../jobs/job-detail-rules';
import type { JobDetailRow, JobDetailSource } from '../jobs/job-detail.types';

@Injectable()
export class ShareTargetService {
  constructor(
    @Inject(JOB_DETAIL_SOURCE) private readonly source: JobDetailSource,
    private readonly clock: Clock,
  ) {}

  // FN-12 điều kiện trước: chỉ tin Đang tuyển mới chia sẻ được.
  async findShareable(id: string): Promise<JobDetailRow> {
    const row = await this.source.findById(id);
    if (!row || !isRecruiting(row, this.clock.now())) throw new AppError(ErrorCode.JobNotFound);
    return row;
  }
}
