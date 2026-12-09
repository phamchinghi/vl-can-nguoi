import { Injectable } from '@nestjs/common';
import type { JobStatus } from '@can-nguoi/shared';
import { PrismaService } from '../../prisma/prisma.client';
import type { ContactSource, ContactTarget } from './contact.types';

const TARGET_SELECT = {
  id: true,
  ownerId: true,
  status: true,
  expiresAt: true,
  contact: { select: { phone: true, zaloPhone: true, facebookUrl: true } },
} as const;

@Injectable()
export class ContactRepository implements ContactSource {
  constructor(private readonly prisma: PrismaService) {}

  async findTarget(jobId: string): Promise<ContactTarget | null> {
    const job = await this.prisma.job.findUnique({ where: { id: jobId }, select: TARGET_SELECT });
    if (!job?.contact) return null;
    const { id, ownerId, expiresAt, contact } = job;
    return { jobId: id, ownerId, status: job.status as JobStatus, expiresAt, ...contact };
  }
}
