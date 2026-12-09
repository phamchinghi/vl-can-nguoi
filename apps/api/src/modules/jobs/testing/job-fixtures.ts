import { JobStatus, PayType } from '@can-nguoi/shared';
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
