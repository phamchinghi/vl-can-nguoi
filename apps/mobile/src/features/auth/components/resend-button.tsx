import { Pressable, StyleSheet } from 'react-native';
import { MESSAGES } from '@can-nguoi/shared';
import { AppText } from '@/components/app-text';
import { FONT_FAMILY } from '@/theme/tokens';
import { formatCountdown } from '../lib/format-display';

interface ResendButtonProps {
  remaining: number;
  onResend: () => void;
}

const styles = StyleSheet.create({
  link: { alignItems: 'center' },
  time: { fontFamily: FONT_FAMILY.bold },
});

function ResendLabel({ remaining }: { remaining: number }) {
  return (
    <AppText variant="caption" tone="muted">
      {MESSAGES.auth.resendPrefix}{' '}
      <AppText variant="caption" style={styles.time}>
        {formatCountdown(remaining)}
      </AppText>
    </AppText>
  );
}

export function ResendButton({ remaining, onResend }: ResendButtonProps) {
  const isWaiting = remaining > 0;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: isWaiting }}
      disabled={isWaiting}
      onPress={onResend}
      style={styles.link}
    >
      {isWaiting ? (
        <ResendLabel remaining={remaining} />
      ) : (
        <AppText variant="label" tone="accent">
          {MESSAGES.auth.resend}
        </AppText>
      )}
    </Pressable>
  );
}
