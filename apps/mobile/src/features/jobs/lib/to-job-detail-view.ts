import {
  MESSAGES,
  formatDate,
  formatExpiry,
  formatMessage,
  formatPay,
  formatShifts,
  type JobDetail,
} from '@can-nguoi/shared';

export interface JobFact {
  label: string;
  value: string;
}

export interface JobDetailView {
  title: string;
  employerName: string;
  payText: string;
  payNote: string | null;
  facts: JobFact[];
  description: string | null;
  expiryText: string | null;
}

function joinParts(parts: (string | null)[]): string {
  return parts.filter(Boolean).join(', ');
}

function buildFacts(job: JobDetail): JobFact[] {
  const shift = joinParts([formatShifts(job.shifts), job.workHours]);
  return [
    { label: MESSAGES.job.factShift, value: shift },
    { label: MESSAGES.job.factStart, value: formatDate(job.startDate) },
    {
      label: MESSAGES.job.factSlots,
      value: formatMessage(MESSAGES.job.slotsPeople, { count: job.slots }),
    },
    { label: MESSAGES.job.factArea, value: joinParts([job.areaName, job.addressDetail]) },
  ];
}

export function toJobDetailView(job: JobDetail, now: Date): JobDetailView {
  return {
    title: job.title,
    employerName: job.employerName,
    payText: formatPay({ from: job.payFrom, to: job.payTo, type: job.payType }),
    payNote: job.payNote,
    facts: buildFacts(job),
    description: job.description,
    expiryText: job.isRecruiting ? formatExpiry(job.expiresAt, now) : null,
  };
}
