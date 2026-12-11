import { useState } from 'react';
import { StyleSheet, TextInput, View, type TextInputProps } from 'react-native';
import {
  BORDER_WIDTH,
  COLORS,
  FOCUS_RING_WIDTH,
  FONT_FAMILY,
  FONT_SIZE,
  INPUT_HEIGHT,
  PHONE_PREFIX_GAP,
  RADIUS,
  SPACING,
  TEXTAREA_MIN_HEIGHT,
} from '@/theme/tokens';
import { AppText } from './app-text';

export interface TextInputBoxProps extends TextInputProps {
  prefix?: string;
  hasError: boolean;
}

const styles = StyleSheet.create({
  box: {
    height: INPUT_HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderWidth: BORDER_WIDTH,
    borderColor: COLORS.border,
    borderRadius: RADIUS.control,
    paddingHorizontal: SPACING.lg,
    gap: PHONE_PREFIX_GAP,
  },
  focused: {
    borderColor: COLORS.accent,
    boxShadow: `0 0 0 ${FOCUS_RING_WIDTH}px ${COLORS.accentSoft}`,
  },
  error: { borderColor: COLORS.urgent },
  multiline: {
    height: undefined,
    minHeight: TEXTAREA_MIN_HEIGHT,
    alignItems: 'flex-start',
    paddingVertical: SPACING.md,
  },
  prefix: {
    paddingRight: PHONE_PREFIX_GAP,
    borderRightWidth: BORDER_WIDTH,
    borderRightColor: COLORS.border,
  },
  input: { flex: 1, fontFamily: FONT_FAMILY.regular, fontSize: FONT_SIZE.body, color: COLORS.text },
});

interface BoxState {
  isMultiline: boolean | undefined;
  isFocused: boolean;
  hasError: boolean;
}

function boxStyle({ isMultiline, isFocused, hasError }: BoxState) {
  return [
    styles.box,
    isMultiline && styles.multiline,
    isFocused && styles.focused,
    hasError && styles.error,
  ];
}

export function TextInputBox({ prefix, hasError, style, ...rest }: TextInputBoxProps) {
  const [isFocused, setIsFocused] = useState(false);
  return (
    <View style={boxStyle({ isMultiline: rest.multiline, isFocused, hasError })}>
      {prefix ? (
        <AppText tone="muted" style={styles.prefix}>
          {prefix}
        </AppText>
      ) : null}
      <TextInput
        placeholderTextColor={COLORS.placeholder}
        style={[styles.input, style]}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        {...rest}
      />
    </View>
  );
}
