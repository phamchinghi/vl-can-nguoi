import { ModerationDecision, ModerationReason } from '../constants/enums';
import { FieldErrorCode } from '../constants/error-codes';
import { moderationActionSchema } from './moderation';

describe('moderationActionSchema', () => {
  it.each([ModerationDecision.Hide, ModerationDecision.Delete])(
    'AC-02: %s needs a reason',
    (decision) => {
      const result = moderationActionSchema.safeParse({ decision });
      expect(result.success).toBe(false);
      expect(result.error?.issues[0]?.message).toBe(FieldErrorCode.ModerationReasonRequired);
    },
  );

  it('accepts hide with a reason', () => {
    const input = { decision: ModerationDecision.Hide, reason: ModerationReason.Scam };
    expect(moderationActionSchema.safeParse(input).success).toBe(true);
  });

  it.each([ModerationDecision.Approve, ModerationDecision.Restore, ModerationDecision.Dismiss])(
    '%s needs no reason',
    (decision) => {
      expect(moderationActionSchema.safeParse({ decision }).success).toBe(true);
    },
  );

  it('rejects unknown decisions', () => {
    expect(moderationActionSchema.safeParse({ decision: 'nuke' }).success).toBe(false);
  });
});
