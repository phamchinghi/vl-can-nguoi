import { StyleSheet, View } from 'react-native';
import { SPACING } from '@/theme/tokens';
import { AppText } from './app-text';
import { BottomSheet } from './bottom-sheet';
import { Chip } from './chip';

export interface SelectOption {
  id: string;
  label: string;
}

interface OptionListProps {
  options: SelectOption[];
  value: string;
  onSelect: (id: string) => void;
}

interface SelectOptionsSheetProps extends OptionListProps {
  title: string;
  isVisible: boolean;
  onClose: () => void;
}

const styles = StyleSheet.create({
  options: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm },
});

function OptionList({ options, value, onSelect }: OptionListProps) {
  return (
    <View style={styles.options}>
      {options.map((option) => (
        <OptionChip
          key={option.id}
          option={option}
          isSelected={option.id === value}
          onSelect={onSelect}
        />
      ))}
    </View>
  );
}

function OptionChip(props: {
  option: SelectOption;
  isSelected: boolean;
  onSelect: (id: string) => void;
}) {
  const { option, isSelected, onSelect } = props;
  return <Chip label={option.label} isSelected={isSelected} onPress={() => onSelect(option.id)} />;
}

export function SelectOptionsSheet({
  title,
  isVisible,
  onClose,
  ...list
}: SelectOptionsSheetProps) {
  return (
    <BottomSheet isVisible={isVisible} onClose={onClose}>
      <AppText variant="cardTitle">{title}</AppText>
      <OptionList {...list} />
    </BottomSheet>
  );
}
