import type { JobShift, JobStatus, PayType } from '@can-nguoi/shared';
import type { JobListRow } from './job-list.types';

export interface JobDetailRow {
  id: string;
  title: string;
  description: string | null;
  employerName: string;
  isEmployerVerified: boolean;
  payType: PayType;
  payFrom: number;
  payTo: number | null;
  payNote: string | null;
  shifts: JobShift[];
  workHours: string | null;
  startDate: Date;
  slots: number;
  areaId: string;
  areaName: string;
  categoryId: string;
  addressDetail: string | null;
  isUrgent: boolean;
  status: JobStatus;
  refreshedAt: Date;
  expiresAt: Date | null;
}

export interface SimilarJobsQuery {
  jobId: string;
  categoryId: string;
  areaId: string;
  now: Date;
  limit: number;
}

export interface JobDetailSource {
  findById(id: string): Promise<JobDetailRow | null>;
  findSimilar(query: SimilarJobsQuery): Promise<JobListRow[]>;
}
