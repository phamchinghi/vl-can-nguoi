import { StyleSheet, View } from 'react-native';
import { MESSAGES } from '@can-nguoi/shared';
import { AppText } from '@/components/app-text';
import { Icon } from '@/components/icon';
import { BORDER_WIDTH, COLORS, RADIUS, SPACING } from '@/theme/tokens';

const styles = StyleSheet.create({
  box: {
    flexDirection: 'row',
    gap: SPACING.md,
    backgroundColor: COLORS.warnBg,
    borderWidth: BORDER_WIDTH,
    borderColor: COLORS.warnBorder,
    borderRadius: RADIUS.control,
    padding: SPACING.lg,
  },
  text: { flex: 1 },
});

// BR-55: mọi tin Đang tuyển đều hiện khung nhắc an toàn.
export function SafetyNotice() {
  return (
    <View style={styles.box}>
      <Icon name="shield" color={COLORS.warn} />
      <AppText variant="caption" tone="warn" style={styles.text}>
        {MESSAGES.job.safetyNotice}
      </AppText>
    </View>
  );
}
