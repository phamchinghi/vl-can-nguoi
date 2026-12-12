import { Injectable } from '@nestjs/common';
import {
  JobStatus,
  ReportStatus,
  type JobStatus as JobStatusType,
  type ReportReason,
} from '@can-nguoi/shared';
import { PrismaService } from '../../prisma/prisma.client';
import type {
  DecisionPatch,
  ModerationReader,
  ModerationWriter,
  OpenJob,
} from './moderation.types';
import { countViolationsByOwner } from './violation-counter';

const JOB_TARGET_TYPE = 'job';

const OPEN_FILTER = {
  status: { not: JobStatus.Deleted },
  OR: [{ status: JobStatus.PendingReview }, { reports: { some: { status: ReportStatus.New } } }],
};

const OPEN_SELECT = {
  id: true,
  title: true,
  description: true,
  payNote: true,
  status: true,
  isUrgent: true,
  createdAt: true,
  expiresAt: true,
  owner: { select: { id: true, displayName: true, phone: true } },
  reports: {
    where: { status: ReportStatus.New },
    select: { reason: true, note: true, createdAt: true },
  },
};

@Injectable()
export class ModerationRepository implements ModerationReader, ModerationWriter {
  constructor(private readonly prisma: PrismaService) {}

  async listOpen(): Promise<OpenJob[]> {
    const rows = await this.prisma.job.findMany({ where: OPEN_FILTER, select: OPEN_SELECT });
    const violations = await countViolationsByOwner(
      this.prisma,
      rows.map((r) => r.owner.id),
    );
    return rows.map((row) => this.toOpenJob(row, violations.get(row.owner.id) ?? 0));
  }

  async findOpen(jobId: string): Promise<OpenJob | null> {
    const row = await this.prisma.job.findFirst({
      where: { ...OPEN_FILTER, id: jobId },
      select: OPEN_SELECT,
    });
    if (!row) return null;
    const violations = await countViolationsByOwner(this.prisma, [row.owner.id]);
    return this.toOpenJob(row, violations.get(row.owner.id) ?? 0);
  }

  async listKeywords(): Promise<string[]> {
    const rows = await this.prisma.suspiciousKeyword.findMany({
      where: { isActive: true },
      select: { keyword: true },
    });
    return rows.map((row) => row.keyword);
  }

  async apply(jobId: string, patch: DecisionPatch): Promise<void> {
    await this.prisma.$transaction([
      this.prisma.job.update({ where: { id: jobId }, data: this.toJobData(patch) }),
      this.prisma.report.updateMany({
        where: { jobId, status: ReportStatus.New },
        data: this.toReportData(patch),
      }),
      this.prisma.moderationLog.create({ data: this.toLogData(jobId, patch) }),
    ]);
  }

  private toReportData(patch: DecisionPatch) {
    return { status: patch.reportStatus, handledById: patch.actorId, handledAt: new Date() };
  }

  private toLogData(jobId: string, patch: DecisionPatch) {
    return {
      actorId: patch.actorId,
      action: patch.action,
      targetType: JOB_TARGET_TYPE,
      targetId: jobId,
      reason: patch.logReason,
    };
  }

  private toJobData(patch: DecisionPatch) {
    return {
      status: patch.jobStatus,
      expiresAt: patch.expiresAt,
      hiddenReason: patch.hiddenReason,
      refreshedAt: patch.refreshedAt,
    };
  }

  private toOpenJob(row: OpenRow, ownerViolations: number): OpenJob {
    return {
      jobId: row.id,
      title: row.title,
      description: row.description,
      payNote: row.payNote,
      status: row.status as JobStatusType,
      isUrgent: row.isUrgent,
      createdAt: row.createdAt,
      expiresAt: row.expiresAt,
      ownerId: row.owner.id,
      ownerName: row.owner.displayName,
      ownerPhone: row.owner.phone,
      ownerViolations,
      reports: row.reports.map((r) => ({ ...r, reason: r.reason as ReportReason })),
    };
  }
}

interface OpenRow {
  id: string;
  title: string;
  description: string | null;
  payNote: string | null;
  status: string;
  isUrgent: boolean;
  createdAt: Date;
  expiresAt: Date | null;
  owner: { id: string; displayName: string; phone: string };
  reports: { reason: string; note: string | null; createdAt: Date }[];
}
