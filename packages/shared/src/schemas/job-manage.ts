import { z } from 'zod';
import { FieldErrorCode } from '../constants/error-codes';

// FN-06: số ngày gia hạn; máy chủ kiểm tra tiếp theo loại tin (thường hoặc Cần gấp).
export const extendJobSchema = z.object({
  days: z.number({ message: FieldErrorCode.JobDurationNotAllowed }).int({
    message: FieldErrorCode.JobDurationNotAllowed,
  }),
});

export type ExtendJobInput = z.infer<typeof extendJobSchema>;
