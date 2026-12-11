import type { JobStatus, ReportReason } from '@can-nguoi/shared';

export interface ReportTarget {
  ownerId: string;
  status: JobStatus;
}

export interface NewReport {
  jobId: string;
  reporterId: string;
  reason: ReportReason;
  note: string | null;
}

// Nơi duy nhất chạm CSDL cho báo cáo (chỉ repository dùng Prisma).
export interface ReportStore {
  findTarget(jobId: string): Promise<ReportTarget | null>;
  hasReported(userId: string, jobId: string): Promise<boolean>;
  countSince(userId: string, since: Date): Promise<number>;
  flagSince(userId: string, since: Date): Promise<void>;
  add(report: NewReport): Promise<void>;
  countNewReporters(jobId: string): Promise<number>;
  hideJob(jobId: string, reason: string): Promise<void>;
}
