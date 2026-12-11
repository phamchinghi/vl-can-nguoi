import { StyleSheet, View } from 'react-native';
import { MESSAGES } from '@can-nguoi/shared';
import { Button } from '@/components/button';
import { SPACING } from '@/theme/tokens';

interface PreviewFooterProps {
  isBusy: boolean;
  onEdit: () => void;
  onSubmit: () => void;
}

const styles = StyleSheet.create({
  buttons: { flexDirection: 'row', gap: SPACING.md },
  edit: { flex: 2 },
  submit: { flex: 3 },
});

export function PreviewFooter({ isBusy, onEdit, onSubmit }: PreviewFooterProps) {
  const label = isBusy ? MESSAGES.post.submitting : MESSAGES.post.submit;
  return (
    <View style={styles.buttons}>
      <View style={styles.edit}>
        <Button label={MESSAGES.post.edit} variant="secondary" onPress={onEdit} />
      </View>
      <View style={styles.submit}>
        <Button label={label} onPress={onSubmit} disabled={isBusy} />
      </View>
    </View>
  );
}
