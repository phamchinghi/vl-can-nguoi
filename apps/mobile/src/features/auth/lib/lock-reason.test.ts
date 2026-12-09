import { ErrorCode, MESSAGES, formatMessage } from '@can-nguoi/shared';
import { toLockReasonText } from './lock-reason';

describe('toLockReasonText', () => {
  it('bỏ câu tiêu đề, giữ phần lý do', () => {
    const message = formatMessage(MESSAGES.errors[ErrorCode.AccountLocked], { reason: 'Spam' });
    expect(toLockReasonText(message)).toBe(
      formatMessage(MESSAGES.auth.lockedReason, { reason: 'Spam' }),
    );
  });
  it('giữ nguyên câu lạ', () => {
    expect(toLockReasonText('Khác')).toBe('Khác');
  });
});
