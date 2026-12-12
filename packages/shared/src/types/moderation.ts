import type {
  JobStatus,
  ModerationDecision,
  ModerationGroup,
  ModerationReason,
  ReportReason,
} from '../constants/enums';

export interface ModerationQueueItem {
  jobId: string;
  title: string;
  ownerName: string;
  group: ModerationGroup;
  reportCount: number;
  ownerViolations: number;
  waitingHours: number;
  isLate: boolean;
  // Từ khóa đáng ngờ bị bắt, chỉ có ở nhóm Từ khóa.
  keyword: string | null;
}

export interface ModerationQueue {
  counts: Record<ModerationGroup, number>;
  total: number;
  items: ModerationQueueItem[];
}

export interface ModerationReportView {
  reason: ReportReason;
  note: string | null;
  createdAt: string;
}

export interface ModerationDetail {
  jobId: string;
  title: string;
  description: string | null;
  payNote: string | null;
  status: JobStatus;
  group: ModerationGroup;
  matchedKeywords: string[];
  reports: ModerationReportView[];
  owner: { name: string; phone: string; violations: number };
  suggestLockOwner: boolean;
  decisions: ModerationDecision[];
}

export interface ModerationResult {
  jobId: string;
  status: JobStatus;
}

export type { ModerationReason };
