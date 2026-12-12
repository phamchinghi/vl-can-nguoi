import type { JobStatus, ModerationAction, ReportReason, ReportStatus } from '@can-nguoi/shared';

export interface OpenReport {
  reason: ReportReason;
  note: string | null;
  createdAt: Date;
}

// Một tin đang chờ xử lý: Chờ duyệt, hoặc có báo cáo mới.
export interface OpenJob {
  jobId: string;
  title: string;
  description: string | null;
  payNote: string | null;
  status: JobStatus;
  isUrgent: boolean;
  createdAt: Date;
  expiresAt: Date | null;
  ownerId: string;
  ownerName: string;
  ownerPhone: string;
  ownerViolations: number;
  reports: OpenReport[];
}

export interface ModerationReader {
  listOpen(): Promise<OpenJob[]>;
  findOpen(jobId: string): Promise<OpenJob | null>;
  listKeywords(): Promise<string[]>;
}

export interface DecisionPatch {
  actorId: string;
  action: ModerationAction;
  logReason: string | null;
  reportStatus: ReportStatus;
  jobStatus?: JobStatus;
  expiresAt?: Date | null;
  hiddenReason?: string | null;
  refreshedAt?: Date;
}

export interface ModerationWriter {
  apply(jobId: string, patch: DecisionPatch): Promise<void>;
}

export interface OwnerMessage {
  ownerId: string;
  text: string;
}

// Gửi thông báo cho người đăng tin; hạ tầng đẩy làm ở mục 6.5.
export interface ModerationNotifier {
  notify(message: OwnerMessage): Promise<void>;
}
