import { StyleSheet, View } from 'react-native';
import { MESSAGES, MIN_PAY_SUGGESTIONS, PayType, formatMoney } from '@can-nguoi/shared';
import { AppText } from '@/components/app-text';
import { Chip } from '@/components/chip';
import { SegmentedControl, type SegmentOption } from '@/components/segmented-control';
import { SPACING } from '@/theme/tokens';

interface PaySectionProps {
  payType: PayType | null;
  minPay: number | null;
  onChange: (payType: PayType | null, minPay: number | null) => void;
}

const styles = StyleSheet.create({
  section: { gap: SPACING.md, paddingBottom: SPACING.xl },
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm },
});

const PAY_OPTIONS: SegmentOption<PayType>[] = Object.values(PayType).map((value) => ({
  value,
  label: MESSAGES.labels.payTypeOption[value],
}));

function Suggestions({ payType, minPay, onChange }: PaySectionProps & { payType: PayType }) {
  return (
    <View style={styles.wrap}>
      {MIN_PAY_SUGGESTIONS[payType].map((amount) => (
        <Chip
          key={amount}
          label={formatMoney(amount)}
          isSelected={minPay === amount}
          onPress={() => onChange(payType, minPay === amount ? null : amount)}
        />
      ))}
    </View>
  );
}

// Hình thức lương + lương tối thiểu; chọn lương tối thiểu thì bắt buộc có hình thức lương.
export function PaySection(props: PaySectionProps) {
  const { payType, onChange } = props;
  return (
    <View style={styles.section}>
      <AppText variant="label">{MESSAGES.search.sectionMinPay}</AppText>
      <SegmentedControl
        options={PAY_OPTIONS}
        value={payType}
        onChange={(next) => onChange(next, null)}
      />
      {payType ? <Suggestions {...props} payType={payType} /> : null}
    </View>
  );
}
