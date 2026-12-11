import { Injectable } from '@nestjs/common';
import { JobStatus } from '@can-nguoi/shared';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.client';
import { JobFilterChain } from './filters/job-filter-chain';
import type { JobListQuery, JobListResult, JobListRow } from './job-list.types';

export const LIST_SELECT = {
  id: true,
  title: true,
  payType: true,
  payFrom: true,
  payTo: true,
  shifts: true,
  isUrgent: true,
  slots: true,
  refreshedAt: true,
  area: { select: { name: true } },
  owner: { select: { displayName: true, isVerified: true } },
} satisfies Prisma.JobSelect;

// Cùng quy tắc với isListable() trong job-list-rules.ts.
function listableWhere(now: Date): Prisma.JobWhereInput {
  return {
    status: JobStatus.Active,
    OR: [{ expiresAt: null }, { expiresAt: { gt: now } }],
  };
}

type PrismaListRow = Prisma.JobGetPayload<{ select: typeof LIST_SELECT }>;

export function toRow(job: PrismaListRow): JobListRow {
  const { area, owner, ...rest } = job;
  return {
    ...rest,
    areaName: area.name,
    employerName: owner.displayName,
    isEmployerVerified: owner.isVerified,
  };
}

@Injectable()
export class JobListRepository {
  constructor(
    private readonly prisma: PrismaService,
    private readonly filters: JobFilterChain,
  ) {}

  async findPage({ now, offset, limit, criteria }: JobListQuery): Promise<JobListResult> {
    const where: Prisma.JobWhereInput = {
      AND: [listableWhere(now), ...(await this.filters.buildWhere(criteria))],
    };
    const [jobs, total] = await this.prisma.$transaction([
      this.prisma.job.findMany({
        where,
        select: LIST_SELECT,
        orderBy: [{ isUrgent: 'desc' }, { refreshedAt: 'desc' }, { id: 'asc' }],
        skip: offset,
        take: limit,
      }),
      this.prisma.job.count({ where }),
    ]);
    return { rows: jobs.map(toRow), total };
  }
}
