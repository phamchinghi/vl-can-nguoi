import { StyleSheet, View } from 'react-native';
import { SKELETON_HEIGHT, SKELETON_WIDTH } from '@/constants/skeleton';
import { BORDER_WIDTH, COLORS, RADIUS, SPACING } from '@/theme/tokens';
import { SkeletonBlock } from './skeleton-block';

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderWidth: BORDER_WIDTH,
    borderColor: COLORS.border,
    borderRadius: RADIUS.card,
    padding: SPACING.lg,
    gap: SPACING.md,
  },
});

export function SkeletonJobCard() {
  return (
    <View style={styles.card}>
      <SkeletonBlock width={SKELETON_WIDTH.badge} height={SKELETON_HEIGHT.badge} />
      <SkeletonBlock width={SKELETON_WIDTH.title} height={SKELETON_HEIGHT.title} />
      <SkeletonBlock width={SKELETON_WIDTH.line} height={SKELETON_HEIGHT.line} />
      <SkeletonBlock width={SKELETON_WIDTH.pay} height={SKELETON_HEIGHT.pay} />
      <SkeletonBlock width={SKELETON_WIDTH.meta} height={SKELETON_HEIGHT.line} />
    </View>
  );
}
