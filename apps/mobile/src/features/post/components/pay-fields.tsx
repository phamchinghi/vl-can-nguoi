import { StyleSheet, View } from 'react-native';
import { useController, type Control } from 'react-hook-form';
import { MESSAGES, PayType } from '@can-nguoi/shared';
import { FieldLabel } from '@/components/field-label';
import { SegmentedControl, type SegmentOption } from '@/components/segmented-control';
import { SPACING } from '@/theme/tokens';
import type { PostFormValues } from '../lib/post-form-values';
import { PostTextField } from './post-text-field';

const PAY_TYPE_OPTIONS: SegmentOption<PayType>[] = Object.values(PayType).map((value) => ({
  value,
  label: MESSAGES.labels.payTypeOption[value],
}));

const styles = StyleSheet.create({
  group: { gap: SPACING.xs },
  row: { flexDirection: 'row', gap: SPACING.md },
  half: { flex: 1 },
});

type FieldProps = { control: Control<PostFormValues> };

export function PayTypeField({ control }: FieldProps) {
  const { field } = useController({ control, name: 'payType' });
  return (
    <View style={styles.group}>
      <FieldLabel label={MESSAGES.post.fieldPayType} isRequired />
      <SegmentedControl options={PAY_TYPE_OPTIONS} value={field.value} onChange={field.onChange} />
    </View>
  );
}

function PayFrom({ control }: FieldProps) {
  return (
    <PostTextField
      control={control}
      name="payFrom"
      label={MESSAGES.post.fieldPayFrom}
      isRequired
      keyboardType="number-pad"
    />
  );
}

function PayTo({ control }: FieldProps) {
  return (
    <PostTextField
      control={control}
      name="payTo"
      label={MESSAGES.post.fieldPayTo}
      placeholder={MESSAGES.post.fieldPayToPlaceholder}
      keyboardType="number-pad"
    />
  );
}

export function PayAmountFields({ control }: FieldProps) {
  return (
    <>
      <View style={styles.row}>
        <View style={styles.half}>
          <PayFrom control={control} />
        </View>
        <View style={styles.half}>
          <PayTo control={control} />
        </View>
      </View>
      <PostTextField control={control} name="payNote" label={MESSAGES.post.fieldPayNote} />
    </>
  );
}
