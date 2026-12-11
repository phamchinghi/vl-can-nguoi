import { Inject, Injectable } from '@nestjs/common';
import { ErrorCode, FieldErrorCode, JOB_LIMITS, startOfVietnamDay } from '@can-nguoi/shared';
import { Clock } from '../../common/clock/clock';
import { AppError } from '../../common/errors/app-error';
import { JOB_POSTING_STORE, POSTING_CATALOG } from './job-posting.tokens';
import type {
  JobPostingStore,
  PostingCatalog,
  PostingInput,
  PostingSetup,
} from './job-posting.types';
import { isStartDateAllowed } from './policies/start-date.policy';

function fieldError(field: string, code: string): AppError {
  return new AppError(ErrorCode.ValidationFailed, { details: [{ field, code }] });
}

// Mọi điều kiện phải đạt trước khi tạo tin: giới hạn số tin, danh mục, ngày bắt đầu.
@Injectable()
export class PostingGate {
  constructor(
    @Inject(JOB_POSTING_STORE) private readonly store: JobPostingStore,
    @Inject(POSTING_CATALOG) private readonly catalog: PostingCatalog,
    private readonly clock: Clock,
  ) {}

  async getSetup(ownerId: string): Promise<PostingSetup> {
    const activeCount = await this.store.countOpenByOwner(ownerId);
    const maxActive = JOB_LIMITS.maxActiveJobs;
    const defaultPhone = await this.store.findOwnerPhone(ownerId);
    return { activeCount, maxActive, canPost: activeCount < maxActive, defaultPhone };
  }

  async assertAllowed(ownerId: string, input: PostingInput): Promise<void> {
    await this.assertCanOpenAnother(ownerId);
    await this.assertDailyLimit(ownerId);
    await this.assertCatalog(input);
    this.assertStartDate(input.startDate);
  }

  // A2 của FN-05 và A3 của FN-06 dùng chung hạn mức tin đang mở.
  async assertCanOpenAnother(ownerId: string): Promise<void> {
    const quota = await this.getSetup(ownerId);
    if (quota.canPost) return;
    throw new AppError(ErrorCode.JobActiveLimitReached, { params: { max: quota.maxActive } });
  }

  private async assertDailyLimit(ownerId: string): Promise<void> {
    const since = startOfVietnamDay(this.clock.now());
    const created = await this.store.countCreatedSince(ownerId, since);
    if (created >= JOB_LIMITS.maxJobsCreatedPerDay)
      throw new AppError(ErrorCode.JobCreateDailyLimitReached);
  }

  private async assertCatalog(input: PostingInput): Promise<void> {
    if (!(await this.catalog.isCategoryVisible(input.categoryId)))
      throw fieldError('categoryId', FieldErrorCode.Required);
    if (!(await this.catalog.isAreaVisible(input.areaId)))
      throw fieldError('areaId', FieldErrorCode.Required);
  }

  private assertStartDate(startDate: string): void {
    if (isStartDateAllowed(startDate, this.clock.now())) return;
    throw fieldError('startDate', FieldErrorCode.JobStartDateInvalid);
  }
}
