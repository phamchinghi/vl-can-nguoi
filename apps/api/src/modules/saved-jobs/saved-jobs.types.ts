import type { JobListRow } from '../jobs/job-list.types';

export interface SavedJobRow extends JobListRow {
  status: string;
  expiresAt: Date | null;
}

export interface SaveTarget {
  status: string;
  expiresAt: Date | null;
}

// Nơi duy nhất chạm CSDL cho danh sách Đã lưu (chỉ repository dùng Prisma).
export interface SavedJobsStore {
  findTarget(jobId: string): Promise<SaveTarget | null>;
  isSaved(userId: string, jobId: string): Promise<boolean>;
  count(userId: string): Promise<number>;
  add(userId: string, jobId: string): Promise<void>;
  remove(userId: string, jobId: string): Promise<void>;
  listRows(userId: string): Promise<SavedJobRow[]>;
  listIds(userId: string): Promise<string[]>;
  removeMany(userId: string, jobIds: string[]): Promise<void>;
}
