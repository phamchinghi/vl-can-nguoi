import { StyleSheet, View } from 'react-native';
import { AppText } from '@/components/app-text';
import { Chip } from '@/components/chip';
import { SPACING } from '@/theme/tokens';

export interface ChipOption {
  id: string;
  label: string;
}

interface ChipGroupProps {
  title: string;
  options: ChipOption[];
  selectedIds: string[];
  onToggle: (id: string) => void;
}

const styles = StyleSheet.create({
  section: { gap: SPACING.md, paddingBottom: SPACING.xl },
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm },
});

// Một nhóm điều kiện chọn nhiều (trong nhóm là HOẶC).
export function ChipGroup({ title, options, selectedIds, onToggle }: ChipGroupProps) {
  return (
    <View style={styles.section}>
      <AppText variant="label">{title}</AppText>
      <View style={styles.wrap}>
        {options.map((option) => (
          <Chip
            key={option.id}
            label={option.label}
            isSelected={selectedIds.includes(option.id)}
            onPress={() => onToggle(option.id)}
          />
        ))}
      </View>
    </View>
  );
}
