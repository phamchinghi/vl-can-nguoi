import { Injectable } from '@nestjs/common';
import { JobStatus } from '@can-nguoi/shared';
import { PrismaService } from '../../prisma/prisma.client';
import { LIST_SELECT, toRow } from '../jobs/job-list.repository';
import type { SaveTarget, SavedJobRow, SavedJobsStore } from './saved-jobs.types';

// FN-13: tin Chờ duyệt, Bị ẩn, Đã xóa tự rời khỏi danh sách Đã lưu.
const VISIBLE_STATUSES = [JobStatus.Active, JobStatus.Filled, JobStatus.Expired];

@Injectable()
export class SavedJobsRepository implements SavedJobsStore {
  constructor(private readonly prisma: PrismaService) {}

  findTarget(jobId: string): Promise<SaveTarget | null> {
    return this.prisma.job.findUnique({
      where: { id: jobId },
      select: { status: true, expiresAt: true },
    });
  }

  async isSaved(userId: string, jobId: string): Promise<boolean> {
    const found = await this.prisma.savedJob.findUnique({
      where: { userId_jobId: { userId, jobId } },
      select: { jobId: true },
    });
    return found !== null;
  }

  count(userId: string): Promise<number> {
    return this.prisma.savedJob.count({
      where: { userId, job: { status: { in: VISIBLE_STATUSES } } },
    });
  }

  async add(userId: string, jobId: string): Promise<void> {
    await this.prisma.savedJob.upsert({
      where: { userId_jobId: { userId, jobId } },
      update: {},
      create: { userId, jobId },
    });
  }

  async remove(userId: string, jobId: string): Promise<void> {
    await this.prisma.savedJob.deleteMany({ where: { userId, jobId } });
  }

  async listRows(userId: string): Promise<SavedJobRow[]> {
    const saved = await this.prisma.savedJob.findMany({
      where: { userId, job: { status: { in: VISIBLE_STATUSES } } },
      orderBy: { savedAt: 'desc' },
      select: { job: { select: { ...LIST_SELECT, status: true, expiresAt: true } } },
    });
    return saved.map(({ job }) => ({
      ...toRow(job),
      status: job.status,
      expiresAt: job.expiresAt,
    }));
  }

  async listIds(userId: string): Promise<string[]> {
    const saved = await this.prisma.savedJob.findMany({
      where: { userId, job: { status: { in: VISIBLE_STATUSES } } },
      select: { jobId: true },
    });
    return saved.map((item) => item.jobId);
  }

  async removeMany(userId: string, jobIds: string[]): Promise<void> {
    await this.prisma.savedJob.deleteMany({ where: { userId, jobId: { in: jobIds } } });
  }
}
