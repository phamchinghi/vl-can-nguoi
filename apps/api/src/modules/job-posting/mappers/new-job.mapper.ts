import { JobStatus, addDays } from '@can-nguoi/shared';
import type { NewJobData, PostingInput } from '../job-posting.types';

export interface NewJobContext {
  ownerId: string;
  input: PostingInput;
  status: JobStatus;
  now: Date;
}

const orNull = <T>(value: T | undefined): T | null => value ?? null;

function toContent(input: PostingInput) {
  return {
    categoryId: input.categoryId,
    areaId: input.areaId,
    title: input.title,
    description: orNull(input.description),
    shifts: input.shifts,
    workHours: orNull(input.workHours),
    startDate: new Date(input.startDate),
    slots: input.slots,
    addressDetail: orNull(input.addressDetail),
    isUrgent: input.isUrgent,
  };
}

function toPay(input: PostingInput) {
  return {
    payType: input.payType,
    payFrom: input.payFrom,
    payTo: orNull(input.payTo),
    payNote: orNull(input.payNote),
  };
}

// BR-33: liên hệ đi vào bảng riêng, không lẫn vào nội dung tin.
function toContact(input: PostingInput): NewJobData['contact'] {
  return {
    phone: orNull(input.phone),
    zaloPhone: orNull(input.zaloPhone),
    facebookUrl: orNull(input.facebookUrl),
  };
}

function toLifecycle({ input, status, now }: NewJobContext) {
  const isActive = status === JobStatus.Active;
  return {
    status,
    firstActiveAt: isActive ? now : null,
    expiresAt: isActive ? addDays(now, input.durationDays) : null,
  };
}

export function toNewJobData(context: NewJobContext): NewJobData {
  const { ownerId, input } = context;
  return {
    ownerId,
    ...toContent(input),
    ...toPay(input),
    ...toLifecycle(context),
    contact: toContact(input),
  };
}
