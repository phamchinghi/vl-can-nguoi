import { StyleSheet, View } from 'react-native';
import { SPACING } from '@/theme/tokens';
import { AppText } from './app-text';
import { FieldLabel } from './field-label';
import { SelectOptionsSheet, type SelectOption } from './select-options-sheet';
import { SelectTrigger } from './select-trigger';
import { useSelectState } from './use-select-state';

interface SelectFieldProps {
  label: string;
  placeholder: string;
  options: SelectOption[];
  value: string;
  onChange: (id: string) => void;
  errorText?: string;
}

const styles = StyleSheet.create({ wrapper: { gap: SPACING.xs } });

function SelectInput({ label, placeholder, options, value, onChange }: SelectFieldProps) {
  const state = useSelectState(onChange);
  const text = options.find((option) => option.id === value)?.label;
  return (
    <>
      <SelectTrigger
        label={label}
        text={text ?? placeholder}
        isPlaceholder={!text}
        onPress={state.open}
      />
      <SelectOptionsSheet title={label} options={options} value={value} {...state.sheet} />
    </>
  );
}

export function SelectField(props: SelectFieldProps) {
  return (
    <View style={styles.wrapper}>
      <FieldLabel label={props.label} isRequired />
      <SelectInput {...props} />
      {props.errorText ? (
        <AppText variant="caption" tone="urgent">
          {props.errorText}
        </AppText>
      ) : null}
    </View>
  );
}
