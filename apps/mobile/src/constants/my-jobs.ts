import { JobStatus } from '@can-nguoi/shared';

// Thứ tự thẻ lọc ở "Tin của tôi" (FN-06).
export const MY_JOB_TABS = [
  JobStatus.Active,
  JobStatus.PendingReview,
  JobStatus.Filled,
  JobStatus.Expired,
  JobStatus.Hidden,
] as const;

export type MyJobTab = (typeof MY_JOB_TABS)[number];
export const DEFAULT_MY_JOB_TAB: MyJobTab = JobStatus.Active;
