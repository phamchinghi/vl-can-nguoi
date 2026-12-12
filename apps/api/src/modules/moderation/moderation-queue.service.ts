import { Inject, Injectable } from '@nestjs/common';
import { ErrorCode, type ModerationDetail, type ModerationQueue } from '@can-nguoi/shared';
import { Clock } from '../../common/clock/clock';
import { AppError } from '../../common/errors/app-error';
import { toDetail, toQueue, toQueueItem } from './mappers/moderation.mapper';
import { MODERATION_READER } from './moderation.tokens';
import type { ModerationReader } from './moderation.types';

@Injectable()
export class ModerationQueueService {
  constructor(
    @Inject(MODERATION_READER) private readonly reader: ModerationReader,
    private readonly clock: Clock,
  ) {}

  async list(): Promise<ModerationQueue> {
    const [jobs, keywords] = await Promise.all([
      this.reader.listOpen(),
      this.reader.listKeywords(),
    ]);
    const now = this.clock.now();
    return toQueue(jobs.map((job) => toQueueItem(job, keywords, now)));
  }

  async detail(jobId: string): Promise<ModerationDetail> {
    const job = await this.reader.findOpen(jobId);
    if (!job) throw new AppError(ErrorCode.ModerationItemNotFound);
    return toDetail(job, await this.reader.listKeywords());
  }
}
