import {
  moderationActionSchema,
  type ModerationActionInput,
  type ModerationDecision,
  type ModerationReason,
} from '@can-nguoi/shared';

// Trả về dữ liệu gửi đi, hoặc null khi chưa hợp lệ (Ẩn/Xóa mà chưa chọn lý do, AC-02).
export function toDecisionInput(
  decision: ModerationDecision,
  reason: ModerationReason | null,
): ModerationActionInput | null {
  const result = moderationActionSchema.safeParse({ decision, reason: reason ?? undefined });
  return result.success ? result.data : null;
}
