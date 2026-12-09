import type { JobListItem } from '@can-nguoi/shared';
import type { JobListRow } from '../job-list.types';

// BR-33: chỉ trả các trường công khai, không bao giờ có liên hệ.
export function toJobListItem(row: JobListRow): JobListItem {
  return {
    id: row.id,
    title: row.title,
    employerName: row.employerName,
    isEmployerVerified: row.isEmployerVerified,
    payType: row.payType,
    payFrom: row.payFrom,
    payTo: row.payTo,
    shifts: row.shifts,
    areaName: row.areaName,
    isUrgent: row.isUrgent,
    slots: row.slots,
    refreshedAt: row.refreshedAt.toISOString(),
  };
}
