import type { JobSearchCriteria, JobShift, PayType } from '@can-nguoi/shared';

export interface JobListRow {
  id: string;
  title: string;
  payType: PayType;
  payFrom: number;
  payTo: number | null;
  shifts: JobShift[];
  isUrgent: boolean;
  slots: number;
  refreshedAt: Date;
  areaName: string;
  employerName: string;
  isEmployerVerified: boolean;
}

export interface JobListQuery {
  now: Date;
  offset: number;
  limit: number;
  criteria: JobSearchCriteria;
}

export interface JobListResult {
  rows: JobListRow[];
  total: number;
}
