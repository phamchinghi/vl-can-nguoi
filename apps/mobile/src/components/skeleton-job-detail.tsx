import { StyleSheet, View } from 'react-native';
import { MESSAGES } from '@can-nguoi/shared';
import { SKELETON_HEIGHT, SKELETON_WIDTH } from '@/constants/skeleton';
import { SPACING } from '@/theme/tokens';
import { SkeletonBlock } from './skeleton-block';

const styles = StyleSheet.create({ detail: { gap: SPACING.lg } });

export function SkeletonJobDetail() {
  return (
    <View style={styles.detail} accessibilityLabel={MESSAGES.common.loading} accessible>
      <SkeletonBlock width={SKELETON_WIDTH.badge} height={SKELETON_HEIGHT.badge} />
      <SkeletonBlock width={SKELETON_WIDTH.title} height={SKELETON_HEIGHT.title} />
      <SkeletonBlock width={SKELETON_WIDTH.pay} height={SKELETON_HEIGHT.pay} />
      <SkeletonBlock width="100%" height={SKELETON_HEIGHT.detailBody} />
    </View>
  );
}
