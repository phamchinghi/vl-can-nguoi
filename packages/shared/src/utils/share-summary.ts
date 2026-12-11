import type { JobShift, PayType } from '../constants/enums';
import { MESSAGES } from '../messages/vi';
import { formatMessage } from './format-message';
import { formatPay } from './format-pay';
import { formatShifts } from './format-shifts';

export interface ShareSummarySource {
  payType: PayType;
  payFrom: number;
  payTo: number | null;
  shifts: readonly JobShift[];
  areaName: string;
}

// FN-12: "Lương … · Ca … · Khu vực …". Không có liên hệ (BR-33).
export function buildShareSummary(job: ShareSummarySource): string {
  return formatMessage(MESSAGES.share.summary, {
    pay: formatPay({ from: job.payFrom, to: job.payTo, type: job.payType }),
    shift: formatShifts(job.shifts),
    area: job.areaName,
  });
}

export function buildShareMessage(title: string, summary: string, url: string): string {
  return formatMessage(MESSAGES.share.message, { title, summary, url });
}
