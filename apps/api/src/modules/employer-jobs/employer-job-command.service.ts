import { Injectable } from '@nestjs/common';
import { JobAction, JobStatus, type ExtendJobInput, type JobActionResult } from '@can-nguoi/shared';
import { ExtensionPlanner } from './extension.planner';
import { JobLifecycleWriter } from './job-lifecycle.writer';
import { OwnedJobLoader } from './owned-job.loader';

@Injectable()
export class EmployerJobCommandService {
  constructor(
    private readonly loader: OwnedJobLoader,
    private readonly writer: JobLifecycleWriter,
    private readonly extension: ExtensionPlanner,
  ) {}

  async fill(ownerId: string, jobId: string): Promise<JobActionResult> {
    const record = await this.loader.loadFor(ownerId, jobId, JobAction.Fill);
    return this.writer.apply(record, { status: JobStatus.Filled });
  }

  async remove(ownerId: string, jobId: string): Promise<JobActionResult> {
    const record = await this.loader.loadFor(ownerId, jobId, JobAction.Delete);
    return this.writer.apply(record, { status: JobStatus.Deleted });
  }

  async extend(ownerId: string, jobId: string, input: ExtendJobInput): Promise<JobActionResult> {
    const record = await this.loader.loadFor(ownerId, jobId, JobAction.Extend);
    const lifecycle = await this.extension.plan(record, input.days);
    return this.writer.apply(record, lifecycle);
  }
}
