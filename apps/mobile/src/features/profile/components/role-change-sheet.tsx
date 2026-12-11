import { StyleSheet, View } from 'react-native';
import { MESSAGES, type ChangeRoleInput } from '@can-nguoi/shared';
import { AppText } from '@/components/app-text';
import { BottomSheet } from '@/components/bottom-sheet';
import { Button } from '@/components/button';
import { SPACING } from '@/theme/tokens';
import type { RoleChangeCopy } from '../lib/role-change-copy';

interface RoleChangeSheetProps {
  isVisible: boolean;
  copy: RoleChangeCopy;
  isBusy: boolean;
  onChoose: (input: ChangeRoleInput) => void;
  onCancel: () => void;
}

const styles = StyleSheet.create({
  content: { gap: SPACING.md },
  buttons: { gap: SPACING.md, marginTop: SPACING.lg },
});

function Choices({ copy, isBusy, onChoose }: Omit<RoleChangeSheetProps, 'isVisible' | 'onCancel'>) {
  return (
    <>
      {copy.choices.map((choice) => (
        <Button
          key={choice.label}
          label={choice.label}
          disabled={isBusy}
          onPress={() => onChoose(choice.input)}
        />
      ))}
    </>
  );
}

// Hộp xác nhận đổi vai trò; mỗi lựa chọn là một nút (FN-03 A2 có hai nút).
export function RoleChangeSheet({ isVisible, onCancel, ...choices }: RoleChangeSheetProps) {
  return (
    <BottomSheet isVisible={isVisible} onClose={onCancel}>
      <View style={styles.content}>
        <AppText variant="cardTitle">{choices.copy.title}</AppText>
        <AppText tone="muted">{choices.copy.body}</AppText>
        <View style={styles.buttons}>
          <Choices {...choices} />
          <Button label={MESSAGES.common.cancel} variant="secondary" onPress={onCancel} />
        </View>
      </View>
    </BottomSheet>
  );
}
