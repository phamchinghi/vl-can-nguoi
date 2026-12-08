import { StyleSheet, TextInput, View, type TextInputProps } from 'react-native';
import {
  BORDER_WIDTH,
  COLORS,
  FONT_FAMILY,
  FONT_SIZE,
  INPUT_HEIGHT,
  RADIUS,
  SPACING,
} from '@/theme/tokens';
import { AppText } from './app-text';

interface TextFieldProps extends TextInputProps {
  label: string;
  errorText?: string;
}

const styles = StyleSheet.create({
  wrapper: { gap: SPACING.xs },
  input: {
    height: INPUT_HEIGHT,
    backgroundColor: COLORS.surface,
    borderWidth: BORDER_WIDTH,
    borderColor: COLORS.border,
    borderRadius: RADIUS.control,
    paddingHorizontal: SPACING.lg,
    fontFamily: FONT_FAMILY.regular,
    fontSize: FONT_SIZE.body,
    color: COLORS.text,
  },
  inputError: { borderColor: COLORS.urgent },
});

export function TextField({ label, errorText, style, ...rest }: TextFieldProps) {
  return (
    <View style={styles.wrapper}>
      <AppText variant="caption" tone="muted">
        {label}
      </AppText>
      <TextInput
        accessibilityLabel={label}
        placeholderTextColor={COLORS.muted}
        style={[styles.input, errorText ? styles.inputError : null, style]}
        {...rest}
      />
      {errorText ? (
        <AppText variant="caption" tone="urgent">
          {errorText}
        </AppText>
      ) : null}
    </View>
  );
}
