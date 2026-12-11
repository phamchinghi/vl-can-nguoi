import { StyleSheet, View } from 'react-native';
import { MESSAGES } from '@can-nguoi/shared';
import { SKELETON_CARD_COUNT } from '@/constants/skeleton';
import { SPACING } from '@/theme/tokens';
import { SkeletonJobCard } from './skeleton-job-card';

const CARD_KEYS = Array.from({ length: SKELETON_CARD_COUNT }, (_, index) => `skeleton-${index}`);

const styles = StyleSheet.create({
  list: { gap: SPACING.lg, paddingHorizontal: SPACING.xl, paddingTop: SPACING.sm },
});

export function SkeletonJobList() {
  return (
    <View style={styles.list} accessibilityLabel={MESSAGES.common.loading} accessible>
      {CARD_KEYS.map((key) => (
        <SkeletonJobCard key={key} />
      ))}
    </View>
  );
}
