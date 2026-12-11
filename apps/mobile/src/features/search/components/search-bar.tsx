import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { MESSAGES } from '@can-nguoi/shared';
import { AppText } from '@/components/app-text';
import { Icon } from '@/components/icon';
import {
  BORDER_WIDTH,
  COLORS,
  FONT_FAMILY,
  FONT_SIZE,
  HIT_SLOP_MIN,
  INPUT_HEIGHT,
  RADIUS,
  SPACING,
} from '@/theme/tokens';

interface SearchBarProps {
  text: string;
  filterCount: number;
  onChangeText: (text: string) => void;
  onOpenFilters: () => void;
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: SPACING.md,
    paddingHorizontal: SPACING.xl,
    paddingBottom: SPACING.md,
  },
  box: {
    flex: 1,
    height: INPUT_HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    paddingHorizontal: SPACING.lg,
    backgroundColor: COLORS.surface,
    borderWidth: BORDER_WIDTH,
    borderColor: COLORS.border,
    borderRadius: RADIUS.control,
  },
  input: { flex: 1, fontFamily: FONT_FAMILY.regular, fontSize: FONT_SIZE.body, color: COLORS.text },
  button: {
    minWidth: HIT_SLOP_MIN,
    height: INPUT_HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.xs,
    paddingHorizontal: SPACING.md,
    backgroundColor: COLORS.surface,
    borderWidth: BORDER_WIDTH,
    borderColor: COLORS.border,
    borderRadius: RADIUS.control,
  },
});

function FilterButton({ count, onPress }: { count: number; onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={MESSAGES.search.openFilters}
      onPress={onPress}
      style={styles.button}
    >
      <Icon name="filter" color={COLORS.accent} />
      {count > 0 ? (
        <AppText variant="label" tone="accent">
          {count}
        </AppText>
      ) : null}
    </Pressable>
  );
}

export function SearchBar({ text, filterCount, onChangeText, onOpenFilters }: SearchBarProps) {
  return (
    <View style={styles.row}>
      <View style={styles.box}>
        <Icon name="search" color={COLORS.muted} />
        <TextInput
          accessibilityLabel={MESSAGES.search.searchLabel}
          style={styles.input}
          value={text}
          onChangeText={onChangeText}
          placeholder={MESSAGES.search.placeholder}
          placeholderTextColor={COLORS.placeholder}
          returnKeyType="search"
        />
      </View>
      <FilterButton count={filterCount} onPress={onOpenFilters} />
    </View>
  );
}
