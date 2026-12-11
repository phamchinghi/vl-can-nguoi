import { StyleSheet, View } from 'react-native';
import { MESSAGES, formatMessage } from '@can-nguoi/shared';
import { AppText } from '@/components/app-text';
import { BottomSheet } from '@/components/bottom-sheet';
import { Button } from '@/components/button';
import { SPACING } from '@/theme/tokens';

interface LimitSheetProps {
  isVisible: boolean;
  maxActive: number;
  onLater: () => void;
  onManage: () => void;
}

const styles = StyleSheet.create({
  content: { gap: SPACING.md },
  buttons: { flexDirection: 'row', gap: SPACING.md, marginTop: SPACING.lg },
  button: { flex: 1 },
});

// A2: đã đủ 10 tin Đang tuyển/Chờ duyệt.
export function LimitSheet({ isVisible, maxActive, onLater, onManage }: LimitSheetProps) {
  return (
    <BottomSheet isVisible={isVisible} onClose={onLater}>
      <View style={styles.content}>
        <AppText variant="cardTitle">
          {formatMessage(MESSAGES.post.limitTitle, { max: maxActive })}
        </AppText>
        <AppText tone="muted">{MESSAGES.post.limitBody}</AppText>
        <View style={styles.buttons}>
          <View style={styles.button}>
            <Button label={MESSAGES.post.later} variant="secondary" onPress={onLater} />
          </View>
          <View style={styles.button}>
            <Button label={MESSAGES.post.manageJobs} onPress={onManage} />
          </View>
        </View>
      </View>
    </BottomSheet>
  );
}
