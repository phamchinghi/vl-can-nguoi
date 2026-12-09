import {
  MESSAGES,
  formatMessage,
  formatPay,
  formatShifts,
  formatTimeAgo,
  type JobListItem,
} from '@can-nguoi/shared';
import type { JobCardData } from '@/components/job-card';

export function toJobCard(item: JobListItem, now: Date): JobCardData {
  return {
    id: item.id,
    title: item.title,
    shopName: item.employerName,
    payText: formatPay({ from: item.payFrom, to: item.payTo, type: item.payType }),
    shiftText: formatShifts(item.shifts),
    areaName: item.areaName,
    slotsText: formatMessage(MESSAGES.job.slotsNeeded, { count: item.slots }),
    postedText: formatTimeAgo(item.refreshedAt, now),
    isUrgent: item.isUrgent,
    isVerified: item.isEmployerVerified,
  };
}
