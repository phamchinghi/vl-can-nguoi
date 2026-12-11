import { StyleSheet, View } from 'react-native';
import { MESSAGES } from '@can-nguoi/shared';
import { AppText } from '@/components/app-text';
import { Button } from '@/components/button';
import { ROUTES } from '@/constants/routes';
import { useLoginRedirect } from '@/features/auth';
import { SPACING } from '@/theme/tokens';

const styles = StyleSheet.create({ box: { gap: SPACING.md, paddingTop: SPACING.xxl } });

export function SavedGuest() {
  const login = useLoginRedirect();
  return (
    <View style={styles.box}>
      <AppText variant="cardTitle">{MESSAGES.saved.guestTitle}</AppText>
      <AppText tone="muted">{MESSAGES.saved.guestHint}</AppText>
      <Button label={MESSAGES.saved.login} onPress={() => login(ROUTES.saved)} />
    </View>
  );
}
