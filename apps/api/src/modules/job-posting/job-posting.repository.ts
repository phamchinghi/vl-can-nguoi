import { Injectable } from '@nestjs/common';
import { JobStatus } from '@can-nguoi/shared';
import { PrismaService } from '../../prisma/prisma.client';
import type { JobPostingStore, NewJobData } from './job-posting.types';

const OPEN_STATUSES = [JobStatus.Active, JobStatus.PendingReview];

@Injectable()
export class JobPostingRepository implements JobPostingStore {
  constructor(private readonly prisma: PrismaService) {}

  countOpenByOwner(ownerId: string): Promise<number> {
    return this.prisma.job.count({ where: { ownerId, status: { in: OPEN_STATUSES } } });
  }

  countCreatedSince(ownerId: string, since: Date): Promise<number> {
    return this.prisma.job.count({ where: { ownerId, createdAt: { gte: since } } });
  }

  async findOwnerPhone(ownerId: string): Promise<string | null> {
    const owner = await this.prisma.user.findUnique({
      where: { id: ownerId },
      select: { phone: true },
    });
    return owner?.phone ?? null;
  }

  async create(data: NewJobData): Promise<{ id: string }> {
    const { contact, ...job } = data;
    const created = await this.prisma.job.create({
      data: { ...job, contact: { create: { ...contact, consentShown: true } } },
      select: { id: true },
    });
    return created;
  }
}
