import type { JobAction, JobShift, JobStatus, PayType } from '../constants/enums';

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

export interface CategoryOption {
  id: string;
  name: string;
  icon: string;
}

// Mẫu tin soạn sẵn theo ngành (FN-05). Dùng để điền sẵn biểu mẫu.
export interface JobTemplateOption {
  id: string;
  categoryId: string;
  name: string;
  hint: string;
  icon: string;
  title: string;
  description: string;
  shifts: JobShift[];
  payType: PayType;
}

export interface CreateJobResponse {
  id: string;
  title: string;
  status: JobStatus;
  durationDays: number;
  expiresAt: string | null;
}

// Hạn mức đăng tin và số đăng ký để điền sẵn biểu mẫu (FN-05).
export interface PostingSetup {
  activeCount: number;
  maxActive: number;
  canPost: boolean;
  defaultPhone: string | null;
}

// FN-06: một dòng trong "Tin của tôi".
export interface EmployerJobSummary {
  id: string;
  title: string;
  status: JobStatus;
  isUrgent: boolean;
  expiresAt: string | null;
  viewCount: number;
  contactClickCount: number;
  hiddenReason: string | null;
  actions: JobAction[];
}

export type EmployerJobCounts = Record<
  'active' | 'pending_review' | 'filled' | 'expired' | 'hidden',
  number
>;

export interface EmployerJobList {
  items: EmployerJobSummary[];
  counts: EmployerJobCounts;
}

// FN-06: dữ liệu để mở lại biểu mẫu khi Sửa hoặc Đăng lại. Có liên hệ vì chỉ chủ tin xem được.
export interface EmployerJobDetail {
  id: string;
  status: JobStatus;
  categoryId: string;
  areaId: string;
  title: string;
  description: string | null;
  shifts: JobShift[];
  workHours: string | null;
  startDate: string;
  payType: PayType;
  payFrom: number;
  payTo: number | null;
  payNote: string | null;
  slots: number;
  addressDetail: string | null;
  isUrgent: boolean;
  contact: JobContact;
}

export interface JobActionResult {
  id: string;
  status: JobStatus;
  expiresAt: string | null;
}

// FN-13: tin đã lưu kèm cờ còn tuyển để app làm mờ tin đã ngừng tuyển. Không có liên hệ (BR-33).
export interface SavedJobItem extends JobListItem {
  isRecruiting: boolean;
}

export interface SavedJobList {
  items: SavedJobItem[];
  total: number;
}

export interface SavedJobIds {
  ids: string[];
}

// Kết quả bấm Chia sẻ (FN-12): liên kết công khai và nội dung sẵn để gửi. Không có liên hệ (BR-33).
export interface JobShareResponse {
  url: string;
  message: string;
}
