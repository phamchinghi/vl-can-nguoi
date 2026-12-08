import type { ReactNode } from 'react';
import { Modal, Pressable, StyleSheet, View, useWindowDimensions } from 'react-native';
import { COLORS, RADIUS, SHEET_MAX_HEIGHT_RATIO, SPACING } from '@/theme/tokens';
import { MESSAGES } from '@can-nguoi/shared';

interface BottomSheetProps {
  isVisible: boolean;
  onClose: () => void;
  children: ReactNode;
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: COLORS.overlay, justifyContent: 'flex-end' },
  sheet: {
    backgroundColor: COLORS.surface,
    borderTopLeftRadius: RADIUS.card,
    borderTopRightRadius: RADIUS.card,
    padding: SPACING.xl,
  },
});

export function BottomSheet({ isVisible, onClose, children }: BottomSheetProps) {
  const { height } = useWindowDimensions();
  return (
    <Modal transparent animationType="slide" visible={isVisible} onRequestClose={onClose}>
      <Pressable
        accessibilityLabel={MESSAGES.common.close}
        style={styles.backdrop}
        onPress={onClose}
      >
        <View style={[styles.sheet, { maxHeight: height * SHEET_MAX_HEIGHT_RATIO }]}>
          {children}
        </View>
      </Pressable>
    </Modal>
  );
}
