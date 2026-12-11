import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import { TOAST_BOTTOM_OFFSET, TOAST_DURATION_MS } from '@/constants/toast';
import { useToastStore } from '@/store/toast-store';
import { COLORS, RADIUS, SPACING } from '@/theme/tokens';
import { AppText } from './app-text';

const styles = StyleSheet.create({
  wrap: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: TOAST_BOTTOM_OFFSET,
    alignItems: 'center',
  },
  toast: {
    backgroundColor: COLORS.text,
    borderRadius: RADIUS.control,
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.md,
  },
});

export function ToastHost() {
  const message = useToastStore((state) => state.message);
  const hide = useToastStore((state) => state.hide);
  useEffect(() => {
    if (!message) return undefined;
    const timer = setTimeout(hide, TOAST_DURATION_MS);
    return () => clearTimeout(timer);
  }, [message, hide]);
  if (!message) return null;
  return (
    <View style={styles.wrap} pointerEvents="none" accessibilityLiveRegion="polite">
      <View style={styles.toast}>
        <AppText tone="onAccent">{message}</AppText>
      </View>
    </View>
  );
}
