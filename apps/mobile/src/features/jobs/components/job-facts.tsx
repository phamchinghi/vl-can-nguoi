import { StyleSheet, View } from 'react-native';
import { AppText } from '@/components/app-text';
import { BORDER_WIDTH, COLORS, RADIUS, SPACING } from '@/theme/tokens';
import type { JobFact } from '../lib/to-job-detail-view';

const FACT_BASIS = '45%';

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm },
  fact: {
    flexGrow: 1,
    flexBasis: FACT_BASIS,
    backgroundColor: COLORS.surface,
    borderWidth: BORDER_WIDTH,
    borderColor: COLORS.border,
    borderRadius: RADIUS.control,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.lg,
  },
});

export function JobFacts({ facts }: { facts: JobFact[] }) {
  return (
    <View style={styles.grid}>
      {facts.map((fact) => (
        <View key={fact.label} style={styles.fact}>
          <AppText variant="caption" tone="muted">
            {fact.label}
          </AppText>
          <AppText variant="label">{fact.value}</AppText>
        </View>
      ))}
    </View>
  );
}
