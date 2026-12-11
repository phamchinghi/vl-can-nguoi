import { StyleSheet, View } from 'react-native';
import { MESSAGES } from '@can-nguoi/shared';
import { AppText } from '@/components/app-text';
import { BottomSheet } from '@/components/bottom-sheet';
import { Button } from '@/components/button';
import { SPACING } from '@/theme/tokens';

interface LogoutSheetProps {
  isVisible: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

const styles = StyleSheet.create({
  content: { gap: SPACING.md },
  buttons: { flexDirection: 'row', gap: SPACING.md, marginTop: SPACING.lg },
  button: { flex: 1 },
});

// FN-02: hỏi lại trước khi đăng xuất; Hủy thì giữ nguyên phiên (A1).
export function LogoutSheet({ isVisible, onConfirm, onCancel }: LogoutSheetProps) {
  return (
    <BottomSheet isVisible={isVisible} onClose={onCancel}>
      <View style={styles.content}>
        <AppText variant="cardTitle">{MESSAGES.auth.logoutConfirmTitle}</AppText>
        <View style={styles.buttons}>
          <View style={styles.button}>
            <Button label={MESSAGES.common.cancel} variant="secondary" onPress={onCancel} />
          </View>
          <View style={styles.button}>
            <Button label={MESSAGES.auth.logout} variant="danger" onPress={onConfirm} />
          </View>
        </View>
      </View>
    </BottomSheet>
  );
}
