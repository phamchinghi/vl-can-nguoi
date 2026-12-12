import { Inject, Injectable } from '@nestjs/common';
import type { ModerationActionInput } from '@can-nguoi/shared';
import { buildOwnerText } from './moderation-rules';
import { MODERATION_NOTIFIER, MODERATION_WRITER } from './moderation.tokens';
import type {
  DecisionPatch,
  ModerationNotifier,
  ModerationWriter,
  OpenJob,
} from './moderation.types';

// Ghi quyết định rồi báo người đăng (BR-54): chỉ báo sau khi đã ghi thành công.
@Injectable()
export class DecisionApplier {
  constructor(
    @Inject(MODERATION_WRITER) private readonly writer: ModerationWriter,
    @Inject(MODERATION_NOTIFIER) private readonly notifier: ModerationNotifier,
  ) {}

  async apply(job: OpenJob, input: ModerationActionInput, patch: DecisionPatch): Promise<void> {
    await this.writer.apply(job.jobId, patch);
    const text = buildOwnerText(job, input);
    if (text) await this.notifier.notify({ ownerId: job.ownerId, text });
  }
}
