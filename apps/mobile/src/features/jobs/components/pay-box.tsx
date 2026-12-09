import { StyleSheet, View } from 'react-native';
import { AppText } from '@/components/app-text';
import { COLORS, RADIUS, SPACING } from '@/theme/tokens';

interface PayBoxProps {
  payText: string;
  payNote: string | null;
}

const styles = StyleSheet.create({
  box: {
    backgroundColor: COLORS.accentSoft,
    borderRadius: RADIUS.control,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.lg,
    gap: SPACING.xs,
  },
});

export function PayBox({ payText, payNote }: PayBoxProps) {
  return (
    <View style={styles.box}>
      <AppText variant="cardTitle" tone="accent">
        {payText}
      </AppText>
      {payNote ? (
        <AppText variant="caption" tone="muted">
          {payNote}
        </AppText>
      ) : null}
    </View>
  );
}
