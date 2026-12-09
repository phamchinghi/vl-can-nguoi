import { MESSAGES } from '@can-nguoi/shared';
import { AppText } from '@/components/app-text';

// Hai liên kết hiện màu nhấn đậm như bản mẫu; trang nội dung làm ở mục 6.4.
export function TermsLabel() {
  return (
    <AppText variant="subtitle">
      {MESSAGES.auth.termsPrefix}{' '}
      <AppText variant="label" tone="accent">
        {MESSAGES.auth.termsLink}
      </AppText>{' '}
      {MESSAGES.auth.termsJoin}{' '}
      <AppText variant="label" tone="accent">
        {MESSAGES.auth.privacyLink}
      </AppText>
    </AppText>
  );
}
