import { Injectable } from '@nestjs/common';
import { JobEventType, JobStatus, type JobShift, type PayType } from '@can-nguoi/shared';
import { PrismaService } from '../../prisma/prisma.client';
import type {
  EditableJobData,
  EmployerJobRecord,
  EmployerJobRow,
  EmployerJobStore,
  JobUpdate,
  StatusCounts,
} from './employer-jobs.types';

const CLICK_TYPES: readonly JobEventType[] = [
  JobEventType.CallClick,
  JobEventType.ZaloClick,
  JobEventType.FacebookClick,
];

const ROW_SELECT = {
  id: true,
  title: true,
  status: true,
  isUrgent: true,
  expiresAt: true,
  firstActiveAt: true,
  hiddenReason: true,
} as const;

@Injectable()
export class EmployerJobsRepository implements EmployerJobStore {
  constructor(private readonly prisma: PrismaService) {}

  async listByOwner(ownerId: string, status: JobStatus): Promise<EmployerJobRow[]> {
    const jobs = await this.prisma.job.findMany({
      where: { ownerId, status },
      orderBy: { refreshedAt: 'desc' },
      select: ROW_SELECT,
    });
    const events = await this.countEvents(jobs.map((job) => job.id));
    return jobs.map((job) => ({ ...job, ...(events.get(job.id) ?? NO_EVENTS) }));
  }

  async countByStatus(ownerId: string): Promise<StatusCounts> {
    const groups = await this.prisma.job.groupBy({
      by: ['status'],
      where: { ownerId, status: { not: JobStatus.Deleted } },
      _count: { _all: true },
    });
    return Object.fromEntries(groups.map((group) => [group.status, group._count._all]));
  }

  async findOwned(ownerId: string, jobId: string): Promise<EmployerJobRecord | null> {
    const job = await this.prisma.job.findFirst({
      where: { id: jobId, ownerId },
      include: { contact: true },
    });
    if (!job) return null;
    return toRecord(job);
  }

  async update(jobId: string, change: JobUpdate): Promise<void> {
    const { content, lifecycle } = change;
    const { contact, ...fields } = content ?? ({} as Partial<EditableJobData>);
    await this.prisma.job.update({
      where: { id: jobId },
      data: {
        ...lifecycle,
        ...fields,
        ...(contact && { contact: { update: contact } }),
      },
    });
  }

  private async countEvents(jobIds: string[]): Promise<Map<string, EventCounts>> {
    const groups = await this.prisma.jobEvent.groupBy({
      by: ['jobId', 'type'],
      where: { jobId: { in: jobIds } },
      _count: { _all: true },
    });
    return foldEvents(groups);
  }
}

interface EventCounts {
  viewCount: number;
  contactClickCount: number;
}

const NO_EVENTS: EventCounts = { viewCount: 0, contactClickCount: 0 };

interface EventGroup {
  jobId: string;
  type: JobEventType;
  _count: { _all: number };
}

function foldEvents(groups: EventGroup[]): Map<string, EventCounts> {
  const result = new Map<string, EventCounts>();
  for (const group of groups) {
    const counts = result.get(group.jobId) ?? { ...NO_EVENTS };
    if (group.type === JobEventType.View) counts.viewCount += group._count._all;
    if (CLICK_TYPES.includes(group.type)) counts.contactClickCount += group._count._all;
    result.set(group.jobId, counts);
  }
  return result;
}

interface JobWithContact {
  id: string;
  ownerId: string;
  status: JobStatus;
  expiresAt: Date | null;
  firstActiveAt: Date | null;
  categoryId: string;
  areaId: string;
  title: string;
  description: string | null;
  shifts: JobShift[];
  workHours: string | null;
  startDate: Date;
  payType: PayType;
  payFrom: number;
  payTo: number | null;
  payNote: string | null;
  slots: number;
  addressDetail: string | null;
  isUrgent: boolean;
  contact: { phone: string | null; zaloPhone: string | null; facebookUrl: string | null } | null;
}

function toRecord(job: JobWithContact): EmployerJobRecord {
  const { id, ownerId, status, expiresAt, firstActiveAt, contact, ...content } = job;
  const emptyContact = { phone: null, zaloPhone: null, facebookUrl: null };
  const { phone, zaloPhone, facebookUrl } = contact ?? emptyContact;
  return {
    id,
    ownerId,
    status,
    expiresAt,
    firstActiveAt,
    content: { ...content, contact: { phone, zaloPhone, facebookUrl } },
  };
}
