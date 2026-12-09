import { JobStatus, PayType } from '@can-nguoi/shared';
import type { StoredDetail } from './in-memory-job-detail.source';
import type { StoredJob } from './in-memory-job-list.repository';

let counter = 0;

export function buildJob(overrides: Partial<StoredJob> = {}): StoredJob {
  counter += 1;
  return {
    id: `job-${counter}`,
    title: `Phụ quán ${counter}`,
    payType: PayType.Daily,
    payFrom: 200_000,
    payTo: 250_000,
    shifts: [],
    isUrgent: false,
    slots: 1,
    refreshedAt: new Date('2026-12-08T03:00:00.000Z'),
    areaName: 'Thị trấn Bình Đại',
    employerName: 'Quán Gió Biển',
    isEmployerVerified: false,
    status: JobStatus.Active,
    expiresAt: null,
    ...overrides,
  };
}

let detailCounter = 0;

const DETAIL_DEFAULTS = {
  description: 'Làm theo ca, có ăn trưa',
  employerName: 'Đầm tôm Út Hiền',
  isEmployerVerified: true,
  payType: PayType.Daily,
  payFrom: 200_000,
  payTo: 250_000,
  payNote: 'Trả cuối ngày',
  shifts: [],
  workHours: '5:00–11:00',
  startDate: new Date('2026-12-10T00:00:00.000Z'),
  slots: 3,
  areaId: 'area-1',
  areaName: 'Thị trấn Bình Đại',
  categoryId: 'cat-1',
  addressDetail: 'Ấp 3',
  isUrgent: false,
  status: JobStatus.Active,
  refreshedAt: new Date('2026-12-08T03:00:00.000Z'),
  expiresAt: null,
  contactPhone: '0912345678',
};

export function buildDetail(overrides: Partial<StoredDetail> = {}): StoredDetail {
  detailCounter += 1;
  const id = `detail-${detailCounter}`;
  return { ...DETAIL_DEFAULTS, id, title: `Thu hoạch tôm ${detailCounter}`, ...overrides };
}
