import { StyleSheet, View } from 'react-native';
import { MESSAGES } from '@can-nguoi/shared';
import { AppText } from '@/components/app-text';
import { Button } from '@/components/button';
import { Icon } from '@/components/icon';
import { Screen } from '@/components/screen';
import { TopNav } from '@/components/top-nav';
import { BIG_ICON, COLORS, SPACING } from '@/theme/tokens';
import { useAuthNav } from '../hooks/use-auth-nav';
import { useContactAdmin } from '../hooks/use-contact-admin';
import { toLockReasonText } from '../lib/lock-reason';
import { useAuthFlowStore } from '../state/auth-flow-store';

const styles = StyleSheet.create({
  center: { alignItems: 'center', paddingTop: BIG_ICON.topOffset, gap: SPACING.md },
  circle: {
    width: BIG_ICON.size,
    height: BIG_ICON.size,
    borderRadius: BIG_ICON.radius,
    backgroundColor: COLORS.infoBg,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.lg,
  },
  text: { textAlign: 'center' },
});

function ContactAdminButton() {
  const contact = useContactAdmin();
  if (!contact.isAvailable) return null;
  return <Button variant="secondary" label={MESSAGES.auth.contactAdmin} onPress={contact.open} />;
}

export function LockedScreen() {
  const reason = useAuthFlowStore((state) => state.lockReason);
  const nav = useAuthNav();
  return (
    <Screen topBar={<TopNav onBack={nav.close} />}>
      <View style={styles.center}>
        <View style={styles.circle}>
          <Icon name="lock" color={COLORS.muted} size={BIG_ICON.glyph} />
        </View>
        <AppText variant="cardTitle" style={styles.text}>
          {MESSAGES.auth.lockedTitle}
        </AppText>
        <AppText variant="subtitle" tone="muted" style={styles.text}>
          {toLockReasonText(reason)}
        </AppText>
        <ContactAdminButton />
      </View>
    </Screen>
  );
}
