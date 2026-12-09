import { StyleSheet, View, type TextInputProps } from 'react-native';
import { SPACING } from '@/theme/tokens';
import { AppText } from './app-text';
import { FieldLabel } from './field-label';
import { TextInputBox } from './text-input-box';

interface TextFieldProps extends TextInputProps {
  label: string;
  errorText?: string;
  helpText?: string;
  prefix?: string;
  isRequired?: boolean;
}

const styles = StyleSheet.create({ wrapper: { gap: SPACING.xs } });

export function TextField({ label, errorText, helpText, isRequired, ...rest }: TextFieldProps) {
  return (
    <View style={styles.wrapper}>
      <FieldLabel label={label} isRequired={isRequired} />
      <TextInputBox accessibilityLabel={label} hasError={Boolean(errorText)} {...rest} />
      {errorText ? (
        <AppText variant="caption" tone="urgent">
          {errorText}
        </AppText>
      ) : null}
      {!errorText && helpText ? (
        <AppText variant="caption" tone="muted">
          {helpText}
        </AppText>
      ) : null}
    </View>
  );
}
