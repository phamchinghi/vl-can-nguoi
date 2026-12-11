import { z } from 'zod';
import { ReportReason } from '../constants/enums';
import { FieldErrorCode } from '../constants/error-codes';
import { REPORT_LIMITS } from '../constants/limits';

const REASONS = Object.values(ReportReason) as [ReportReason, ...ReportReason[]];

// FN-15: chọn "Khác" thì bắt buộc có ghi chú (A2).
export const createReportSchema = z
  .object({
    reason: z.enum(REASONS, { message: FieldErrorCode.ReportReasonInvalid }),
    note: z
      .string()
      .trim()
      .max(REPORT_LIMITS.noteMaxLength, { message: FieldErrorCode.ReportNoteTooLong })
      .optional(),
  })
  .refine((value) => value.reason !== ReportReason.Other || Boolean(value.note), {
    path: ['note'],
    message: FieldErrorCode.ReportNoteRequired,
  });

export type CreateReportInput = z.infer<typeof createReportSchema>;
