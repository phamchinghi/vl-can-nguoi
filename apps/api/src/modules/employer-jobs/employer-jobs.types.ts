import type { JobContact, JobShift, JobStatus, PayType } from '@can-nguoi/shared';

export interface EmployerJobRow {
  id: string;
  title: string;
  status: JobStatus;
  isUrgent: boolean;
  expiresAt: Date | null;
  firstActiveAt: Date | null;
  hiddenReason: string | null;
  viewCount: number;
  contactClickCount: number;
}

// Nội dung tin người tuyển sửa được (không gồm trạng thái và hạn).
export interface EditableJobData {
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
  contact: JobContact;
}

export interface EmployerJobRecord {
  id: string;
  ownerId: string;
  status: JobStatus;
  expiresAt: Date | null;
  firstActiveAt: Date | null;
  content: EditableJobData;
}

export interface JobLifecyclePatch {
  status?: JobStatus;
  expiresAt?: Date | null;
  refreshedAt?: Date;
  // FN-21: gia hạn thì được nhắc lại cho kỳ hạn mới.
  expiringReminderSentAt?: null;
}

export interface JobUpdate {
  lifecycle: JobLifecyclePatch;
  content?: EditableJobData;
}

export type StatusCounts = Partial<Record<JobStatus, number>>;

export interface EmployerJobReader {
  listByOwner(ownerId: string, status: JobStatus): Promise<EmployerJobRow[]>;
  countByStatus(ownerId: string): Promise<StatusCounts>;
  findOwned(ownerId: string, jobId: string): Promise<EmployerJobRecord | null>;
}

export interface EmployerJobWriter {
  update(jobId: string, change: JobUpdate): Promise<void>;
}

export type EmployerJobStore = EmployerJobReader & EmployerJobWriter;
