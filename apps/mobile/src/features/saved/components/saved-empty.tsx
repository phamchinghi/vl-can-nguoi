import { StyleSheet, View } from 'react-native';
import { MESSAGES } from '@can-nguoi/shared';
import { AppText } from '@/components/app-text';
import { SPACING } from '@/theme/tokens';

const styles = StyleSheet.create({ box: { gap: SPACING.sm, paddingTop: SPACING.xxl } });

export function SavedEmpty() {
  return (
    <View style={styles.box}>
      <AppText variant="cardTitle">{MESSAGES.saved.emptyTitle}</AppText>
      <AppText tone="muted">{MESSAGES.saved.emptyHint}</AppText>
    </View>
  );
}
