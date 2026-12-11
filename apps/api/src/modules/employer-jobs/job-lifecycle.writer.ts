import { Inject, Injectable } from '@nestjs/common';
import type { JobActionResult } from '@can-nguoi/shared';
import { assertTransition } from '../jobs/job-state-machine';
import { EMPLOYER_JOB_STORE } from './employer-jobs.tokens';
import type { EmployerJobRecord, EmployerJobStore, JobLifecyclePatch } from './employer-jobs.types';
import { toActionResult } from './mappers/employer-job.mapper';

// Nơi duy nhất đổi vòng đời tin: kiểm máy trạng thái rồi mới ghi.
@Injectable()
export class JobLifecycleWriter {
  constructor(@Inject(EMPLOYER_JOB_STORE) private readonly store: EmployerJobStore) {}

  async apply(record: EmployerJobRecord, lifecycle: JobLifecyclePatch): Promise<JobActionResult> {
    if (lifecycle.status && lifecycle.status !== record.status) {
      assertTransition(record.status, lifecycle.status);
    }
    await this.store.update(record.id, { lifecycle });
    return toActionResult(record, lifecycle);
  }
}
