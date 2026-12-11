import { Inject, Injectable } from '@nestjs/common';
import {
  ErrorCode,
  JobStatus,
  MESSAGES,
  REPORT_LIMITS,
  startOfVietnamDay,
  type CreateReportInput,
  type ReportResult,
  type ReportStatusView,
} from '@can-nguoi/shared';
import { Clock } from '../../common/clock/clock';
import { AppError } from '../../common/errors/app-error';
import { canTransition } from '../jobs/job-state-machine';
import { REPORT_STORE } from './reports.tokens';
import type { ReportStore, ReportTarget } from './reports.types';

const REPORTABLE: readonly JobStatus[] = [JobStatus.Active, JobStatus.Filled, JobStatus.Expired];

@Injectable()
export class ReportsService {
  constructor(
    @Inject(REPORT_STORE) private readonly store: ReportStore,
    private readonly clock: Clock,
  ) {}

  async status(userId: string, jobId: string): Promise<ReportStatusView> {
    return { isReported: await this.store.hasReported(userId, jobId) };
  }

  async submit(userId: string, jobId: string, input: CreateReportInput): Promise<ReportResult> {
    const target = await this.loadTarget(jobId);
    this.assertNotOwner(target, userId);
    if (await this.store.hasReported(userId, jobId))
      throw new AppError(ErrorCode.ReportAlreadySent);
    await this.assertWithinDailyLimit(userId);
    await this.store.add({
      jobId,
      reporterId: userId,
      reason: input.reason,
      note: input.note ?? null,
    });
    await this.hideIfThresholdReached(jobId, target);
    return { isReported: true };
  }

  private async loadTarget(jobId: string): Promise<ReportTarget> {
    const target = await this.store.findTarget(jobId);
    if (!target || !REPORTABLE.includes(target.status)) throw new AppError(ErrorCode.JobNotFound);
    return target;
  }

  private assertNotOwner(target: ReportTarget, userId: string): void {
    if (target.ownerId === userId) throw new AppError(ErrorCode.Forbidden);
  }

  // A3: quá hạn mức thì không nhận thêm và đánh dấu các báo cáo trong ngày để quản trị viên xem.
  private async assertWithinDailyLimit(userId: string): Promise<void> {
    const since = startOfVietnamDay(this.clock.now());
    if ((await this.store.countSince(userId, since)) < REPORT_LIMITS.reportsPerUserPerDay) return;
    await this.store.flagSince(userId, since);
    throw new AppError(ErrorCode.ReportDailyLimitReached);
  }

  // AC-01: đủ ngưỡng người khác nhau báo cáo thì tin bị ẩn ngay.
  private async hideIfThresholdReached(jobId: string, target: ReportTarget): Promise<void> {
    if (!canTransition(target.status, JobStatus.Hidden)) return;
    const reporters = await this.store.countNewReporters(jobId);
    if (reporters >= REPORT_LIMITS.reportsToAutoHide) {
      await this.store.hideJob(jobId, MESSAGES.report.autoHideReason);
    }
  }
}
