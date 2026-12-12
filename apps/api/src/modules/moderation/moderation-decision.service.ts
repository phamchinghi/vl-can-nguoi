import { Inject, Injectable } from '@nestjs/common';
import { ErrorCode, type ModerationActionInput, type ModerationResult } from '@can-nguoi/shared';
import { Clock } from '../../common/clock/clock';
import { AppError } from '../../common/errors/app-error';
import { assertTransition } from '../jobs/job-state-machine';
import { DecisionApplier } from './decision-applier';
import { availableDecisions, buildPatch } from './moderation-rules';
import { MODERATION_READER } from './moderation.tokens';
import type { ModerationReader, OpenJob } from './moderation.types';

interface DecisionRequest {
  adminId: string;
  jobId: string;
  input: ModerationActionInput;
}

@Injectable()
export class ModerationDecisionService {
  constructor(
    @Inject(MODERATION_READER) private readonly reader: ModerationReader,
    private readonly applier: DecisionApplier,
    private readonly clock: Clock,
  ) {}

  async decide({ adminId, jobId, input }: DecisionRequest): Promise<ModerationResult> {
    const job = await this.loadAllowed(jobId, input);
    const patch = buildPatch({ job, input, actorId: adminId, now: this.clock.now() });
    if (patch.jobStatus) assertTransition(job.status, patch.jobStatus);
    await this.applier.apply(job, input, patch);
    return { jobId, status: patch.jobStatus ?? job.status };
  }

  private async loadAllowed(jobId: string, input: ModerationActionInput): Promise<OpenJob> {
    const job = await this.reader.findOpen(jobId);
    if (!job) throw new AppError(ErrorCode.ModerationItemNotFound);
    if (!availableDecisions(job).includes(input.decision)) {
      throw new AppError(ErrorCode.ModerationDecisionNotAllowed);
    }
    return job;
  }
}
