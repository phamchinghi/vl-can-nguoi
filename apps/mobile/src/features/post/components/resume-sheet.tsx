import { StyleSheet, View } from 'react-native';
import { MESSAGES } from '@can-nguoi/shared';
import { AppText } from '@/components/app-text';
import { BottomSheet } from '@/components/bottom-sheet';
import { Button } from '@/components/button';
import { SPACING } from '@/theme/tokens';

interface ResumeSheetProps {
  isVisible: boolean;
  onContinue: () => void;
  onDiscard: () => void;
}

const styles = StyleSheet.create({
  content: { gap: SPACING.md },
  buttons: { flexDirection: 'row', gap: SPACING.md, marginTop: SPACING.lg },
  button: { flex: 1 },
});

// A6: có tin soạn dở từ lần trước.
export function ResumeSheet({ isVisible, onContinue, onDiscard }: ResumeSheetProps) {
  return (
    <BottomSheet isVisible={isVisible} onClose={onDiscard}>
      <View style={styles.content}>
        <AppText variant="cardTitle">{MESSAGES.post.resumeTitle}</AppText>
        <AppText tone="muted">{MESSAGES.post.resumeBody}</AppText>
        <View style={styles.buttons}>
          <View style={styles.button}>
            <Button label={MESSAGES.post.discardDraft} variant="secondary" onPress={onDiscard} />
          </View>
          <View style={styles.button}>
            <Button label={MESSAGES.post.resume} onPress={onContinue} />
          </View>
        </View>
      </View>
    </BottomSheet>
  );
}
