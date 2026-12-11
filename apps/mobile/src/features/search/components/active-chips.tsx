import { Pressable, ScrollView, StyleSheet } from 'react-native';
import { MESSAGES, formatMessage } from '@can-nguoi/shared';
import { AppText } from '@/components/app-text';
import { Chip } from '@/components/chip';
import { SPACING } from '@/theme/tokens';
import { conditionKey, type Condition } from '../lib/conditions';
import { conditionLabel, type CatalogNames } from '../lib/condition-label';
import type { SearchFilters } from '../lib/search-filters';

interface ActiveChipsProps {
  filters: SearchFilters;
  conditions: Condition[];
  catalog: CatalogNames;
  onRemove: (condition: Condition) => void;
  onClearAll: () => void;
}

const styles = StyleSheet.create({
  scroll: { flexGrow: 0 },
  row: {
    gap: SPACING.sm,
    paddingHorizontal: SPACING.xl,
    paddingBottom: SPACING.md,
    alignItems: 'center',
  },
});

const REMOVE_MARK = ' ✕';

interface ConditionChipProps {
  condition: Condition;
  filters: SearchFilters;
  catalog: CatalogNames;
  onRemove: (condition: Condition) => void;
}

function ConditionChip({ condition, filters, catalog, onRemove }: ConditionChipProps) {
  const label = conditionLabel(condition, filters, catalog);
  return (
    <Chip
      label={`${label}${REMOVE_MARK}`}
      isSelected
      accessibilityLabel={formatMessage(MESSAGES.search.removeCondition, { name: label })}
      onPress={() => onRemove(condition)}
    />
  );
}

// Các điều kiện đang bật; bấm chip để bỏ từng điều kiện, hoặc "Xóa lọc" để bỏ hết (FSD FN-09).
export function ActiveChips({ conditions, onClearAll, ...chip }: ActiveChipsProps) {
  if (conditions.length === 0) return null;
  return (
    <ScrollView
      style={styles.scroll}
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.row}
    >
      {conditions.map((condition) => (
        <ConditionChip key={conditionKey(condition)} condition={condition} {...chip} />
      ))}
      <Pressable accessibilityRole="button" onPress={onClearAll}>
        <AppText variant="label" tone="accent">
          {MESSAGES.search.clearAll}
        </AppText>
      </Pressable>
    </ScrollView>
  );
}
