import { Inject, Injectable } from '@nestjs/common';
import { ErrorCode, LIST_LIMITS, type SavedJobIds, type SavedJobList } from '@can-nguoi/shared';
import { Clock } from '../../common/clock/clock';
import { AppError } from '../../common/errors/app-error';
import { isListable } from '../jobs/job-list-rules';
import { toSavedJobItem } from './saved-job.mapper';
import { SAVED_JOBS_STORE } from './saved-jobs.tokens';
import type { SavedJobsStore } from './saved-jobs.types';

@Injectable()
export class SavedJobsService {
  constructor(
    @Inject(SAVED_JOBS_STORE) private readonly store: SavedJobsStore,
    private readonly clock: Clock,
  ) {}

  // FN-13: lưu lại một tin đã lưu thì không làm gì; đầy 200 tin thì báo (A2).
  async save(userId: string, jobId: string): Promise<void> {
    const target = await this.store.findTarget(jobId);
    if (!target || !isListable(target, this.clock.now())) throw new AppError(ErrorCode.JobNotFound);
    if (await this.store.isSaved(userId, jobId)) return;
    if ((await this.store.count(userId)) >= LIST_LIMITS.maxSavedJobs) {
      throw new AppError(ErrorCode.SavedJobsFull);
    }
    await this.store.add(userId, jobId);
  }

  unsave(userId: string, jobId: string): Promise<void> {
    return this.store.remove(userId, jobId);
  }

  async list(userId: string): Promise<SavedJobList> {
    const now = this.clock.now();
    const rows = await this.store.listRows(userId);
    return { items: rows.map((row) => toSavedJobItem(row, now)), total: rows.length };
  }

  async listIds(userId: string): Promise<SavedJobIds> {
    return { ids: await this.store.listIds(userId) };
  }

  // FN-13 A2: nút "Xóa các tin đã ngừng tuyển".
  async clearStopped(userId: string): Promise<void> {
    const now = this.clock.now();
    const rows = await this.store.listRows(userId);
    const stopped = rows.filter((row) => !isListable(row, now));
    await this.store.removeMany(
      userId,
      stopped.map((row) => row.id),
    );
  }
}
