import type { CreateJobInput, JobShift, JobStatus, PayType } from '@can-nguoi/shared';

export interface NewJobData {
  ownerId: string;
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
  status: JobStatus;
  firstActiveAt: Date | null;
  expiresAt: Date | null;
  contact: { phone: string | null; zaloPhone: string | null; facebookUrl: string | null };
}

export type { PostingSetup } from '@can-nguoi/shared';

// Chỉ phần kho dữ liệu mà luồng đăng tin cần (nguyên tắc I).
export interface JobPostingStore {
  countOpenByOwner(ownerId: string): Promise<number>;
  countCreatedSince(ownerId: string, since: Date): Promise<number>;
  create(data: NewJobData): Promise<{ id: string }>;
  findOwnerPhone(ownerId: string): Promise<string | null>;
}

export interface PostingCatalog {
  isCategoryVisible(id: string): Promise<boolean>;
  isAreaVisible(id: string): Promise<boolean>;
}

export interface SuspiciousKeywordSource {
  listActive(): Promise<string[]>;
}

export type PostingInput = CreateJobInput;
