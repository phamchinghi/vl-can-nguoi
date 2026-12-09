import { StyleSheet, View } from 'react-native';
import { MESSAGES } from '@can-nguoi/shared';
import { AppText } from '@/components/app-text';
import { Button } from '@/components/button';
import { Icon } from '@/components/icon';
import { TEST_IDS } from '@/constants/test-ids';
import { COLORS, SPACING } from '@/theme/tokens';

interface ContactGuestProps {
  onLogin: () => void;
}

const styles = StyleSheet.create({
  masked: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  box: { gap: SPACING.md },
  label: { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm },
});

// FN-11: khách chỉ thấy số che và nút đăng nhập (BR-33).
export function ContactGuest({ onLogin }: ContactGuestProps) {
  return (
    <View testID={TEST_IDS.contactGuest} style={styles.box}>
      <View style={styles.masked}>
        <View style={styles.label}>
          <Icon name="lock" color={COLORS.muted} />
          <AppText variant="caption" tone="muted">
            {MESSAGES.contact.heading}
          </AppText>
        </View>
        <AppText variant="label">{MESSAGES.contact.maskedPhone}</AppText>
      </View>
      <Button label={MESSAGES.contact.loginToView} onPress={onLogin} />
    </View>
  );
}
