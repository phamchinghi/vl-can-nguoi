import { z } from 'zod';
import { JobStatus } from '@can-nguoi/shared';

const TAB_STATUSES = [
  JobStatus.Active,
  JobStatus.PendingReview,
  JobStatus.Filled,
  JobStatus.Expired,
  JobStatus.Hidden,
] as const;

export const listQuerySchema = z.object({
  status: z.enum(TAB_STATUSES).default(JobStatus.Active),
});

export type ListQuery = z.infer<typeof listQuerySchema>;
