import { Injectable } from '@nestjs/common';
import {
  JobStatus,
  ModerationAction,
  ReportStatus,
  type JobStatus as JobStatusType,
} from '@can-nguoi/shared';
import { PrismaService } from '../../prisma/prisma.client';
import type { NewReport, ReportStore, ReportTarget } from './reports.types';

const JOB_TARGET_TYPE = 'job';

@Injectable()
export class ReportsRepository implements ReportStore {
  constructor(private readonly prisma: PrismaService) {}

  async findTarget(jobId: string): Promise<ReportTarget | null> {
    const job = await this.prisma.job.findUnique({
      where: { id: jobId },
      select: { ownerId: true, status: true },
    });
    return job ? { ownerId: job.ownerId, status: job.status as JobStatusType } : null;
  }

  async hasReported(userId: string, jobId: string): Promise<boolean> {
    const found = await this.prisma.report.findUnique({
      where: { jobId_reporterId: { jobId, reporterId: userId } },
      select: { id: true },
    });
    return found !== null;
  }

  countSince(userId: string, since: Date): Promise<number> {
    return this.prisma.report.count({
      where: { reporterId: userId, createdAt: { gte: since } },
    });
  }

  async flagSince(userId: string, since: Date): Promise<void> {
    await this.prisma.report.updateMany({
      where: { reporterId: userId, createdAt: { gte: since } },
      data: { isAbuseFlagged: true },
    });
  }

  async add(report: NewReport): Promise<void> {
    await this.prisma.report.create({ data: report });
  }

  // Mỗi người chỉ có một báo cáo cho một tin (ràng buộc duy nhất), nên đếm dòng là đếm người.
  countNewReporters(jobId: string): Promise<number> {
    return this.prisma.report.count({ where: { jobId, status: ReportStatus.New } });
  }

  async hideJob(jobId: string, reason: string): Promise<void> {
    const log = {
      action: ModerationAction.Hide,
      targetType: JOB_TARGET_TYPE,
      targetId: jobId,
      reason,
    };
    await this.prisma.$transaction([
      this.prisma.job.update({
        where: { id: jobId },
        data: { status: JobStatus.Hidden, hiddenReason: reason },
      }),
      this.prisma.moderationLog.create({ data: log }),
    ]);
  }
}
