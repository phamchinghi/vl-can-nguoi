import type { JobDetail } from '@can-nguoi/shared';
import type { JobDetailRow } from '../job-detail.types';

function toPay({ payType, payFrom, payTo, payNote }: JobDetailRow) {
  return { payType, payFrom, payTo, payNote };
}

function toSchedule({ shifts, workHours, startDate, slots }: JobDetailRow) {
  return { shifts, workHours, startDate: startDate.toISOString(), slots };
}

// BR-33: chỉ các trường công khai; không có liên hệ.
export function toJobDetail(row: JobDetailRow, isRecruiting: boolean): JobDetail {
  return {
    id: row.id,
    title: row.title,
    description: row.description,
    employerName: row.employerName,
    isEmployerVerified: row.isEmployerVerified,
    ...toPay(row),
    ...toSchedule(row),
    areaName: row.areaName,
    addressDetail: row.addressDetail,
    isUrgent: row.isUrgent,
    isRecruiting,
    refreshedAt: row.refreshedAt.toISOString(),
    expiresAt: row.expiresAt ? row.expiresAt.toISOString() : null,
  };
}
