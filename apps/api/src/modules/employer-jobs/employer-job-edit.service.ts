import { Inject, Injectable } from '@nestjs/common';
import {
  JobAction,
  JobStatus,
  type EditJobInput,
  type EmployerJobDetail,
  type JobActionResult,
} from '@can-nguoi/shared';
import { assertTransition } from '../jobs/job-state-machine';
import { PostingReview } from '../job-posting/posting-review.service';
import { EMPLOYER_JOB_STORE } from './employer-jobs.tokens';
import type { EmployerJobRecord, EmployerJobStore, JobLifecyclePatch } from './employer-jobs.types';
import { toActionResult, toDetail, toEditableData } from './mappers/employer-job.mapper';
import { OwnedJobLoader } from './owned-job.loader';

@Injectable()
export class EmployerJobEditService {
  constructor(
    @Inject(EMPLOYER_JOB_STORE) private readonly store: EmployerJobStore,
    private readonly loader: OwnedJobLoader,
    private readonly review: PostingReview,
  ) {}

  async getDetail(ownerId: string, jobId: string): Promise<EmployerJobDetail> {
    const record = await this.loader.load(ownerId, jobId);
    return toDetail(record);
  }

  // A1: sửa xong mà có từ khóa đáng ngờ thì tin Đang tuyển quay về Chờ duyệt.
  async edit(ownerId: string, jobId: string, input: EditJobInput): Promise<JobActionResult> {
    const record = await this.loader.loadFor(ownerId, jobId, JobAction.Edit);
    const lifecycle = await this.resolveLifecycle(record, input);
    await this.store.update(jobId, { lifecycle, content: toEditableData(input) });
    return toActionResult(record, lifecycle);
  }

  private async resolveLifecycle(
    record: EmployerJobRecord,
    input: EditJobInput,
  ): Promise<JobLifecyclePatch> {
    if (record.status !== JobStatus.Active) return {};
    const status = await this.review.resolveStatus(input);
    if (status === record.status) return {};
    assertTransition(record.status, status);
    return { status };
  }
}
