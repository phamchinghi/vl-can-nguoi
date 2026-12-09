import type { JobEventType, JobStatus } from '@can-nguoi/shared';

// Liên hệ đọc từ bảng job_contacts cùng thông tin tin cần để kiểm quyền (BR-33).
export interface ContactTarget {
  jobId: string;
  ownerId: string;
  status: JobStatus;
  expiresAt: Date | null;
  phone: string | null;
  zaloPhone: string | null;
  facebookUrl: string | null;
}

export interface ContactSource {
  findTarget(jobId: string): Promise<ContactTarget | null>;
}

export interface ContactEventStore {
  hasViewedSince(actorKey: string, jobId: string, since: Date): Promise<boolean>;
  countViewedJobsSince(actorKey: string, since: Date): Promise<number>;
  record(jobId: string, actorKey: string, type: JobEventType): Promise<void>;
}

// Bộ đếm tần suất truy vấn liên hệ (FN-11 A3).
export interface ContactRateStore {
  isBlocked(userId: string): Promise<boolean>;
  countQuery(userId: string, windowSeconds: number): Promise<number>;
  block(userId: string, seconds: number): Promise<void>;
}
