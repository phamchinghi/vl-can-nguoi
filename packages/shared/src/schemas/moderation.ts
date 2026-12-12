import { z } from 'zod';
import { ModerationDecision, ModerationReason } from '../constants/enums';
import { FieldErrorCode } from '../constants/error-codes';
import { REPORT_LIMITS } from '../constants/limits';

const DECISIONS = Object.values(ModerationDecision) as [
  ModerationDecision,
  ...ModerationDecision[],
];
const REASONS = Object.values(ModerationReason) as [ModerationReason, ...ModerationReason[]];
const NEEDS_REASON: readonly ModerationDecision[] = [
  ModerationDecision.Hide,
  ModerationDecision.Delete,
];

// FN-16 AC-02: Ẩn hoặc Xóa bắt buộc có lý do.
export const moderationActionSchema = z
  .object({
    decision: z.enum(DECISIONS, { message: FieldErrorCode.ModerationDecisionInvalid }),
    reason: z.enum(REASONS, { message: FieldErrorCode.ModerationReasonRequired }).optional(),
    note: z.string().trim().max(REPORT_LIMITS.noteMaxLength).optional(),
  })
  .refine((value) => !NEEDS_REASON.includes(value.decision) || Boolean(value.reason), {
    path: ['reason'],
    message: FieldErrorCode.ModerationReasonRequired,
  });

export type ModerationActionInput = z.infer<typeof moderationActionSchema>;
