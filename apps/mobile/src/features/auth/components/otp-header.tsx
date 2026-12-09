import { MESSAGES } from '@can-nguoi/shared';
import { AppText } from '@/components/app-text';
import { PageTitle } from '@/components/page-title';
import { formatPhoneDisplay } from '../lib/format-display';

interface OtpHeaderProps {
  phone: string;
  onChangePhone: () => void;
}

export function OtpHeader({ phone, onChangePhone }: OtpHeaderProps) {
  return (
    <PageTitle title={MESSAGES.auth.otpTitle}>
      {MESSAGES.auth.otpSentPrefix} <AppText variant="label">{formatPhoneDisplay(phone)}</AppText>
      {MESSAGES.auth.otpSentSuffix}{' '}
      <AppText variant="label" tone="accent" onPress={onChangePhone}>
        {MESSAGES.auth.changePhone}
      </AppText>
    </PageTitle>
  );
}
