import { Inject, Injectable } from '@nestjs/common';
import { ErrorCode, JobAction, JobStatus } from '@can-nguoi/shared';
import { Clock } from '../../common/clock/clock';
import { AppError } from '../../common/errors/app-error';
import { EMPLOYER_JOB_STORE } from './employer-jobs.tokens';
import type { EmployerJobRecord, EmployerJobStore } from './employer-jobs.types';
import { canDo } from './policies/job-actions.policy';

// Chỉ chủ tin thao tác được; tin của người khác hoặc đã xóa coi như không tồn tại.
@Injectable()
export class OwnedJobLoader {
  constructor(
    @Inject(EMPLOYER_JOB_STORE) private readonly store: EmployerJobStore,
    private readonly clock: Clock,
  ) {}

  async load(ownerId: string, jobId: string): Promise<EmployerJobRecord> {
    const record = await this.store.findOwned(ownerId, jobId);
    if (!record || record.status === JobStatus.Deleted) throw new AppError(ErrorCode.JobNotFound);
    return record;
  }

  async loadFor(ownerId: string, jobId: string, action: JobAction): Promise<EmployerJobRecord> {
    const record = await this.load(ownerId, jobId);
    if (canDo(record, action, this.clock.now())) return record;
    throw new AppError(ErrorCode.JobActionNotAllowed);
  }
}
