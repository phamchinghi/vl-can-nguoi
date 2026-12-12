import type {
  DecisionPatch,
  ModerationReader,
  ModerationWriter,
  OpenJob,
} from '../moderation.types';

export interface AppliedDecision {
  jobId: string;
  patch: DecisionPatch;
}

export class InMemoryModerationStore implements ModerationReader, ModerationWriter {
  readonly jobs = new Map<string, OpenJob>();
  readonly applied: AppliedDecision[] = [];
  keywords: string[] = [];

  seed(job: OpenJob): void {
    this.jobs.set(job.jobId, job);
  }

  async listOpen(): Promise<OpenJob[]> {
    return [...this.jobs.values()];
  }

  async findOpen(jobId: string): Promise<OpenJob | null> {
    return this.jobs.get(jobId) ?? null;
  }

  async listKeywords(): Promise<string[]> {
    return this.keywords;
  }

  async apply(jobId: string, patch: DecisionPatch): Promise<void> {
    this.applied.push({ jobId, patch });
    this.jobs.delete(jobId);
  }
}
