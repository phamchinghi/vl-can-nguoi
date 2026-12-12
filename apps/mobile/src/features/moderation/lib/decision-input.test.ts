import { ModerationDecision, ModerationReason } from '@can-nguoi/shared';
import { toDecisionInput } from './decision-input';

describe('toDecisionInput', () => {
  it('AC-02: Ẩn và Xóa cần lý do', () => {
    expect(toDecisionInput(ModerationDecision.Hide, null)).toBeNull();
    expect(toDecisionInput(ModerationDecision.Delete, null)).toBeNull();
    const withReason = toDecisionInput(ModerationDecision.Hide, ModerationReason.Scam);
    expect(withReason?.reason).toBe(ModerationReason.Scam);
  });

  it('Duyệt, Khôi phục, Bỏ qua không cần lý do', () => {
    expect(toDecisionInput(ModerationDecision.Approve, null)).not.toBeNull();
    expect(toDecisionInput(ModerationDecision.Restore, null)).not.toBeNull();
    expect(toDecisionInput(ModerationDecision.Dismiss, null)).not.toBeNull();
  });
});
