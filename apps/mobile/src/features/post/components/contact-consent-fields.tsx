import { StyleSheet, View } from 'react-native';
import { useController, type Control } from 'react-hook-form';
import { MESSAGES } from '@can-nguoi/shared';
import { AppText } from '@/components/app-text';
import { Checkbox } from '@/components/checkbox';
import { FieldLabel } from '@/components/field-label';
import { SPACING } from '@/theme/tokens';
import { getPostFieldMessage } from '../lib/post-field-message';
import type { PostFormValues } from '../lib/post-form-values';
import { PostTextField } from './post-text-field';

type FieldProps = { control: Control<PostFormValues> };

const styles = StyleSheet.create({ group: { gap: SPACING.md }, consent: { gap: SPACING.xs } });

function FacebookField({ control }: FieldProps) {
  return (
    <PostTextField
      control={control}
      name="facebookUrl"
      label={MESSAGES.post.fieldFacebook}
      autoCapitalize="none"
      keyboardType="url"
    />
  );
}

// A4: cần ít nhất một kênh; lỗi hiện ở ô điện thoại đầu tiên.
export function ContactFields({ control }: FieldProps) {
  return (
    <View style={styles.group}>
      <FieldLabel label={MESSAGES.post.fieldContact} />
      <PostTextField
        control={control}
        name="phone"
        label={MESSAGES.post.fieldPhone}
        keyboardType="phone-pad"
      />
      <PostTextField
        control={control}
        name="zaloPhone"
        label={MESSAGES.post.fieldZalo}
        keyboardType="phone-pad"
      />
      <FacebookField control={control} />
    </View>
  );
}

// QT-09: bắt buộc đồng ý hiển thị liên hệ cho người đã đăng nhập.
export function ConsentField({ control }: FieldProps) {
  const { field, fieldState } = useController({ control, name: 'isConsentGiven' });
  return (
    <View style={styles.consent}>
      <Checkbox label={MESSAGES.post.consent} isChecked={field.value} onToggle={field.onChange} />
      <AppText variant="caption" tone="urgent">
        {getPostFieldMessage(fieldState.error?.message)}
      </AppText>
    </View>
  );
}
