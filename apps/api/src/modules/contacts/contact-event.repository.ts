import { Injectable } from '@nestjs/common';
import { JobEventType } from '@can-nguoi/shared';
import { PrismaService } from '../../prisma/prisma.client';
import type { ContactEventStore } from './contact.types';

@Injectable()
export class ContactEventRepository implements ContactEventStore {
  constructor(private readonly prisma: PrismaService) {}

  async hasViewedSince(actorKey: string, jobId: string, since: Date): Promise<boolean> {
    const count = await this.prisma.jobEvent.count({
      where: { actorKey, jobId, type: JobEventType.ContactView, createdAt: { gte: since } },
    });
    return count > 0;
  }

  async countViewedJobsSince(actorKey: string, since: Date): Promise<number> {
    const groups = await this.prisma.jobEvent.groupBy({
      by: ['jobId'],
      where: { actorKey, type: JobEventType.ContactView, createdAt: { gte: since } },
    });
    return groups.length;
  }

  async record(jobId: string, actorKey: string, type: JobEventType): Promise<void> {
    await this.prisma.jobEvent.create({ data: { jobId, actorKey, type } });
  }
}
