import { ScrollView, StyleSheet } from 'react-native';
import type { CategoryOption } from '@can-nguoi/shared';
import { Chip } from '@/components/chip';
import { SPACING } from '@/theme/tokens';

interface CategoryChipsRowProps {
  categories: CategoryOption[];
  selectedIds: string[];
  onToggle: (id: string) => void;
}

const styles = StyleSheet.create({
  scroll: { flexGrow: 0 },
  row: { gap: SPACING.sm, paddingHorizontal: SPACING.xl, paddingBottom: SPACING.md },
});

// Hàng chip ngành nghề phía trên danh sách; bấm để bật/tắt nhanh một ngành.
export function CategoryChipsRow({ categories, selectedIds, onToggle }: CategoryChipsRowProps) {
  return (
    <ScrollView
      style={styles.scroll}
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.row}
    >
      {categories.map((category) => (
        <Chip
          key={category.id}
          label={`${category.icon} ${category.name}`}
          isSelected={selectedIds.includes(category.id)}
          onPress={() => onToggle(category.id)}
        />
      ))}
    </ScrollView>
  );
}
