import { useEffect, useState } from 'react';
import { Animated, StyleSheet } from 'react-native';
import type { DimensionValue } from 'react-native';
import { SKELETON_MIN_OPACITY, SKELETON_PULSE_MS, SKELETON_RADIUS } from '@/constants/skeleton';
import { COLORS } from '@/theme/tokens';

interface SkeletonBlockProps {
  width: DimensionValue;
  height: number;
}

const styles = StyleSheet.create({
  block: { backgroundColor: COLORS.border, borderRadius: SKELETON_RADIUS },
});

function createPulse(opacity: Animated.Value) {
  const timing = { duration: SKELETON_PULSE_MS, useNativeDriver: true };
  const fadeOut = Animated.timing(opacity, { toValue: SKELETON_MIN_OPACITY, ...timing });
  const fadeIn = Animated.timing(opacity, { toValue: 1, ...timing });
  return Animated.loop(Animated.sequence([fadeOut, fadeIn]));
}

export function SkeletonBlock({ width, height }: SkeletonBlockProps) {
  const [opacity] = useState(() => new Animated.Value(1));
  useEffect(() => {
    const pulse = createPulse(opacity);
    pulse.start();
    return () => pulse.stop();
  }, [opacity]);
  return <Animated.View style={[styles.block, { width, height, opacity }]} />;
}
