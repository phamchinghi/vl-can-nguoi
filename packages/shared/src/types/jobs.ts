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

// Chi tiết một tin công khai. Không có liên hệ (BR-33); liên hệ đi qua API riêng (FN-11).
export interface JobDetail {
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
  startDate: string;
  slots: number;
  areaName: string;
  addressDetail: string | null;
  isUrgent: boolean;
  isRecruiting: boolean;
  refreshedAt: string;
  expiresAt: string | null;
}

export interface JobDetailResponse {
  job: JobDetail;
  similar: JobListItem[];
}

// Chỉ trả cho người đã đăng nhập qua API riêng (BR-33); không bao giờ nằm trong JobDetail.
export interface JobContact {
  phone: string | null;
  zaloPhone: string | null;
  facebookUrl: string | null;
}
