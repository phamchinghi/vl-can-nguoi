import { StyleSheet, View } from 'react-native';
import { COLORS, SPACING } from '@/theme/tokens';
import { AppText } from './app-text';

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.bg, padding: SPACING.xl, gap: SPACING.sm },
});

// Khung tạm cho các tab; mỗi FN sẽ thay bằng màn thật.
export function PlaceholderScreen({ title, hint }: { title: string; hint?: string }) {
  return (
    <View style={styles.screen}>
      <AppText variant="screenTitle">{title}</AppText>
      {hint ? <AppText tone="muted">{hint}</AppText> : null}
    </View>
  );
}
