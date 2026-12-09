import { Injectable } from '@nestjs/common';
import { JobStatus } from '@can-nguoi/shared';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.client';
import type { JobDetailRow, JobDetailSource, SimilarJobsQuery } from './job-detail.types';
import { LIST_SELECT, toRow } from './job-list.repository';
import type { JobListRow } from './job-list.types';

const DETAIL_SELECT = {
  id: true,
  title: true,
  description: true,
  payType: true,
  payFrom: true,
  payTo: true,
  payNote: true,
  shifts: true,
  workHours: true,
  startDate: true,
  slots: true,
  areaId: true,
  categoryId: true,
  addressDetail: true,
  isUrgent: true,
  status: true,
  refreshedAt: true,
  expiresAt: true,
  area: { select: { name: true } },
  owner: { select: { displayName: true, isVerified: true } },
} satisfies Prisma.JobSelect;

type PrismaDetailRow = Prisma.JobGetPayload<{ select: typeof DETAIL_SELECT }>;

function toDetailRow(job: PrismaDetailRow): JobDetailRow {
  const { area, owner, ...rest } = job;
  return {
    ...rest,
    areaName: area.name,
    employerName: owner.displayName,
    isEmployerVerified: owner.isVerified,
  };
}

function similarWhere({ jobId, categoryId, areaId, now }: SimilarJobsQuery): Prisma.JobWhereInput {
  return {
    id: { not: jobId },
    status: JobStatus.Active,
    AND: [
      { OR: [{ expiresAt: null }, { expiresAt: { gt: now } }] },
      { OR: [{ categoryId }, { areaId }] },
    ],
  };
}

@Injectable()
export class JobDetailRepository implements JobDetailSource {
  constructor(private readonly prisma: PrismaService) {}

  async findById(id: string): Promise<JobDetailRow | null> {
    const job = await this.prisma.job.findUnique({ where: { id }, select: DETAIL_SELECT });
    return job ? toDetailRow(job) : null;
  }

  async findSimilar(query: SimilarJobsQuery): Promise<JobListRow[]> {
    const jobs = await this.prisma.job.findMany({
      where: similarWhere(query),
      select: LIST_SELECT,
      orderBy: [{ isUrgent: 'desc' }, { refreshedAt: 'desc' }, { id: 'asc' }],
      take: query.limit,
    });
    return jobs.map(toRow);
  }
}
