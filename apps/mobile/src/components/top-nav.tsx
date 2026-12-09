import { Pressable, StyleSheet, View } from 'react-native';
import { MESSAGES } from '@can-nguoi/shared';
import type { IconName } from '@/constants/icon-paths';
import {
  BORDER_WIDTH,
  COLORS,
  ICON_BUTTON_RADIUS,
  ICON_BUTTON_SIZE,
  SPACING,
} from '@/theme/tokens';
import { Icon } from './icon';

interface TopNavProps {
  onBack?: () => void;
  onClose?: () => void;
}

const styles = StyleSheet.create({
  bar: {
    minHeight: ICON_BUTTON_SIZE + SPACING.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.xl,
    paddingTop: SPACING.xs,
    backgroundColor: COLORS.surface,
  },
  button: {
    width: ICON_BUTTON_SIZE,
    height: ICON_BUTTON_SIZE,
    borderRadius: ICON_BUTTON_RADIUS,
    borderWidth: BORDER_WIDTH,
    borderColor: COLORS.border,
    backgroundColor: COLORS.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

interface IconButtonProps {
  icon: IconName;
  label: string;
  onPress: () => void;
}

function IconButton({ icon, label, onPress }: IconButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={styles.button}
    >
      <Icon name={icon} color={COLORS.text} />
    </Pressable>
  );
}

export function TopNav({ onBack, onClose }: TopNavProps) {
  return (
    <View style={styles.bar}>
      {onBack ? <IconButton icon="back" label={MESSAGES.common.back} onPress={onBack} /> : <View />}
      {onClose ? (
        <IconButton icon="close" label={MESSAGES.common.close} onPress={onClose} />
      ) : (
        <View />
      )}
    </View>
  );
}
