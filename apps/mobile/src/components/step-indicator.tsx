import { StyleSheet, View } from 'react-native';
import { COLORS, RADIUS, STEP_BAR_HEIGHT, STEP_GAP } from '@/theme/tokens';

interface StepIndicatorProps {
  current: number;
  total: number;
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: STEP_GAP },
  bar: {
    flex: 1,
    height: STEP_BAR_HEIGHT,
    borderRadius: RADIUS.control,
    backgroundColor: COLORS.border,
  },
  on: { backgroundColor: COLORS.accent },
});

export function StepIndicator({ current, total }: StepIndicatorProps) {
  const steps = Array.from({ length: total }, (_, index) => index + 1);
  return (
    <View style={styles.row}>
      {steps.map((step) => (
        <View key={step} style={[styles.bar, step <= current && styles.on]} />
      ))}
    </View>
  );
}
