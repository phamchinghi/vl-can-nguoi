import { Pressable, StyleSheet, type PressableProps } from 'react-native';
import {
  BORDER_WIDTH,
  BUTTON_HEIGHT,
  COLORS,
  FONT_FAMILY,
  FONT_SIZE,
  RADIUS,
  SPACING,
} from '@/theme/tokens';
import { AppText } from './app-text';

export type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'zalo' | 'facebook';

interface ButtonProps extends Omit<PressableProps, 'children'> {
  label: string;
  variant?: ButtonVariant;
}

const VARIANT_STYLES = {
  primary: {
    box: { backgroundColor: COLORS.accent, borderColor: COLORS.accent },
    text: COLORS.onAccent,
  },
  secondary: {
    box: { backgroundColor: COLORS.surface, borderColor: COLORS.border },
    text: COLORS.text,
  },
  danger: {
    box: { backgroundColor: COLORS.surface, borderColor: COLORS.urgent },
    text: COLORS.urgent,
  },
  zalo: {
    box: { backgroundColor: COLORS.zalo, borderColor: COLORS.zalo },
    text: COLORS.onAccent,
  },
  facebook: {
    box: { backgroundColor: COLORS.surface, borderColor: COLORS.border },
    text: COLORS.facebook,
  },
} as const;

const styles = StyleSheet.create({
  base: {
    height: BUTTON_HEIGHT,
    borderRadius: RADIUS.control,
    borderWidth: BORDER_WIDTH,
    paddingHorizontal: SPACING.xl,
    alignItems: 'center',
    justifyContent: 'center',
  },
  disabled: { backgroundColor: COLORS.disabled, borderColor: COLORS.disabled },
  label: { fontFamily: FONT_FAMILY.bold, fontSize: FONT_SIZE.button },
});

export function Button({ label, variant = 'primary', disabled, style, ...rest }: ButtonProps) {
  const palette = VARIANT_STYLES[variant];
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      style={(state) => [
        styles.base,
        palette.box,
        disabled && styles.disabled,
        typeof style === 'function' ? style(state) : style,
      ]}
      {...rest}
    >
      <AppText style={[styles.label, { color: disabled ? COLORS.onAccent : palette.text }]}>
        {label}
      </AppText>
    </Pressable>
  );
}
