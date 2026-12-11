import { StyleSheet, View } from 'react-native';
import { MESSAGES } from '@can-nguoi/shared';
import { AppText } from '@/components/app-text';
import { BottomSheet } from '@/components/bottom-sheet';
import { Button } from '@/components/button';
import { SPACING } from '@/theme/tokens';

interface ConfirmSheetProps {
  isVisible: boolean;
  title: string;
  body: string;
  isBusy: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

const styles = StyleSheet.create({
  content: { gap: SPACING.md },
  buttons: { flexDirection: 'row', gap: SPACING.md, marginTop: SPACING.lg },
  button: { flex: 1 },
});

// Hỏi xác nhận trước khi Đã tuyển đủ hoặc Xóa.
export function ConfirmSheet(props: ConfirmSheetProps) {
  const { isVisible, title, body, isBusy, onConfirm, onCancel } = props;
  return (
    <BottomSheet isVisible={isVisible} onClose={onCancel}>
      <View style={styles.content}>
        <AppText variant="cardTitle">{title}</AppText>
        <AppText tone="muted">{body}</AppText>
        <View style={styles.buttons}>
          <View style={styles.button}>
            <Button label={MESSAGES.common.cancel} variant="secondary" onPress={onCancel} />
          </View>
          <View style={styles.button}>
            <Button label={MESSAGES.common.confirm} disabled={isBusy} onPress={onConfirm} />
          </View>
        </View>
      </View>
    </BottomSheet>
  );
}
