import type { JobShift, PayType } from '../constants/enums';

// Thẻ tin ở danh sách công khai. Không có liên hệ (BR-33).
export interface JobListItem {
  id: string;
  title: string;
  employerName: string;
  isEmployerVerified: boolean;
  payType: PayType;
  payFrom: number;
  payTo: number | null;
  shifts: JobShift[];
  areaName: string;
  isUrgent: boolean;
  slots: number;
  refreshedAt: string;
}

export interface JobListPage {
  items: JobListItem[];
  total: number;
  page: number;
  hasMore: boolean;
}
