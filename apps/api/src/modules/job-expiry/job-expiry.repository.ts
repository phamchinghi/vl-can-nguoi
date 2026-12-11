import { Injectable } from '@nestjs/common';
import { JobStatus } from '@can-nguoi/shared';
import { PrismaService } from '../../prisma/prisma.client';
import type { JobExpiryStore, ReminderTarget, TimeWindow } from './job-expiry.types';

const TARGET_SELECT = { id: true, ownerId: true, title: true } as const;

@Injectable()
export class JobExpiryRepository implements JobExpiryStore {
  constructor(private readonly prisma: PrismaService) {}

  async expireDue(now: Date): Promise<number> {
    const result = await this.prisma.job.updateMany({
      where: { status: JobStatus.Active, expiresAt: { lte: now } },
      data: { status: JobStatus.Expired },
    });
    return result.count;
  }

  findExpiringSoon({ from, to }: TimeWindow, limit: number): Promise<ReminderTarget[]> {
    return this.prisma.job.findMany({
      where: {
        status: JobStatus.Active,
        expiringReminderSentAt: null,
        expiresAt: { gt: from, lte: to },
      },
      select: TARGET_SELECT,
      orderBy: { expiresAt: 'asc' },
      take: limit,
    });
  }

  findAskCandidates(cutoff: Date, now: Date, limit: number): Promise<ReminderTarget[]> {
    return this.prisma.job.findMany({
      where: {
        status: JobStatus.Active,
        isUrgent: false,
        askedIfFilledAt: null,
        firstActiveAt: { lte: cutoff },
        expiresAt: { gt: now },
      },
      select: TARGET_SELECT,
      orderBy: { firstActiveAt: 'asc' },
      take: limit,
    });
  }

  async markExpiringReminded(jobId: string, at: Date): Promise<void> {
    await this.prisma.job.update({ where: { id: jobId }, data: { expiringReminderSentAt: at } });
  }

  async markAsked(jobId: string, at: Date): Promise<void> {
    await this.prisma.job.update({ where: { id: jobId }, data: { askedIfFilledAt: at } });
  }
}
