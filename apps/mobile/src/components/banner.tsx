import { StyleSheet, View } from 'react-native';
import { COLORS, RADIUS, SPACING } from '@/theme/tokens';
import { AppText } from './app-text';
import { Icon } from './icon';

const styles = StyleSheet.create({
  banner: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: SPACING.md,
    backgroundColor: COLORS.infoBg,
    borderRadius: RADIUS.control,
    padding: SPACING.lg,
  },
  text: { flex: 1 },
});

export function Banner({ text }: { text: string }) {
  return (
    <View style={styles.banner}>
      <Icon name="info" color={COLORS.text} />
      <AppText variant="caption" style={styles.text}>
        {text}
      </AppText>
    </View>
  );
}
