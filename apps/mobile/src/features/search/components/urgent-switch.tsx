import { StyleSheet, Switch, View } from 'react-native';
import { MESSAGES } from '@can-nguoi/shared';
import { AppText } from '@/components/app-text';
import { COLORS, SPACING } from '@/theme/tokens';

interface UrgentSwitchProps {
  value: boolean;
  onChange: (value: boolean) => void;
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: SPACING.xl,
  },
});

export function UrgentSwitch({ value, onChange }: UrgentSwitchProps) {
  return (
    <View style={styles.row}>
      <AppText variant="label">{MESSAGES.search.urgentOnly}</AppText>
      <Switch
        value={value}
        onValueChange={onChange}
        trackColor={{ false: COLORS.border, true: COLORS.accent }}
      />
    </View>
  );
}
