import { AUTH_LIMITS, MESSAGES } from '@can-nguoi/shared';
import { StyleSheet, View } from 'react-native';
import { AppText } from '@/components/app-text';
import { OtpBoxes } from '@/components/otp-boxes';
import { SPACING } from '@/theme/tokens';
import type { VerifyCodeState } from '../hooks/use-verify-code';

interface OtpCodeFieldProps {
  verify: VerifyCodeState;
  resendErrorText: string | null;
}

const styles = StyleSheet.create({
  wrapper: { gap: SPACING.md },
  error: { textAlign: 'center' },
});

export function OtpCodeField({ verify, resendErrorText }: OtpCodeFieldProps) {
  const errorText = verify.errorText ?? resendErrorText;
  return (
    <View style={styles.wrapper}>
      <OtpBoxes
        label={MESSAGES.auth.otpLabel}
        length={AUTH_LIMITS.otpLength}
        value={verify.code}
        hasError={Boolean(verify.errorText)}
        onChange={verify.onChangeCode}
      />
      {errorText ? (
        <AppText variant="caption" tone="urgent" style={styles.error}>
          {errorText}
        </AppText>
      ) : null}
    </View>
  );
}
