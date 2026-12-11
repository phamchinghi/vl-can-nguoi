import { Injectable } from '@nestjs/common';
import type { JobEventType } from '@can-nguoi/shared';
import { PrismaService } from '../../prisma/prisma.client';
import type { ShareEventStore } from './share.types';

@Injectable()
export class ShareEventRepository implements ShareEventStore {
  constructor(private readonly prisma: PrismaService) {}

  async record(jobId: string, actorKey: string, type: JobEventType): Promise<void> {
    await this.prisma.jobEvent.create({ data: { jobId, actorKey, type } });
  }
}
