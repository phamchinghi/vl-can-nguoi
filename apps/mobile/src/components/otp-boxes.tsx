import { StyleSheet, TextInput, View } from 'react-native';
import { OTP_BOX } from '@/theme/tokens';
import { OtpBox } from './otp-box';

interface OtpBoxesProps {
  label: string;
  length: number;
  value: string;
  hasError: boolean;
  onChange: (text: string) => void;
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'space-between', gap: OTP_BOX.gap },
  overlay: { ...StyleSheet.absoluteFill, opacity: 0 },
});

function OtpOverlayInput({ label, length, value, onChange }: Omit<OtpBoxesProps, 'hasError'>) {
  return (
    <TextInput
      accessibilityLabel={label}
      keyboardType="number-pad"
      autoComplete="sms-otp"
      maxLength={length}
      value={value}
      onChangeText={onChange}
      style={styles.overlay}
      autoFocus
    />
  );
}

// Ô nhập trong suốt phủ lên các ô hiển thị: bấm đâu cũng gõ được.
export function OtpBoxes(props: OtpBoxesProps) {
  const slots = Array.from({ length: props.length }, (_, index) => index);
  return (
    <View style={styles.row}>
      {slots.map((slot) => (
        <OtpBox
          key={slot}
          digit={props.value[slot] ?? ''}
          isCurrent={slot === props.value.length}
          hasError={props.hasError}
        />
      ))}
      <OtpOverlayInput {...props} />
    </View>
  );
}
