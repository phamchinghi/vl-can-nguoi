import { StyleSheet, View } from 'react-native';
import {
  BORDER_WIDTH,
  COLORS,
  FOCUS_RING_WIDTH,
  FONT_FAMILY,
  FONT_SIZE,
  LINE_HEIGHT,
  OTP_BOX,
  RADIUS,
} from '@/theme/tokens';
import { AppText } from './app-text';

interface OtpBoxProps {
  digit: string;
  isCurrent: boolean;
  hasError: boolean;
}

const styles = StyleSheet.create({
  box: {
    width: OTP_BOX.width,
    height: OTP_BOX.height,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.surface,
    borderWidth: BORDER_WIDTH,
    borderColor: COLORS.border,
    borderRadius: RADIUS.control,
  },
  current: {
    borderColor: COLORS.accent,
    boxShadow: `0 0 0 ${FOCUS_RING_WIDTH}px ${COLORS.accentSoft}`,
  },
  error: { borderColor: COLORS.urgent },
  digit: {
    fontFamily: FONT_FAMILY.bold,
    fontSize: FONT_SIZE.otp,
    lineHeight: LINE_HEIGHT.otp,
  },
  digitError: { color: COLORS.urgent },
});

export function OtpBox({ digit, isCurrent, hasError }: OtpBoxProps) {
  return (
    <View style={[styles.box, isCurrent && styles.current, hasError && styles.error]}>
      <AppText style={[styles.digit, hasError && styles.digitError]}>{digit}</AppText>
    </View>
  );
}
