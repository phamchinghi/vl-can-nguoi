import { StyleSheet, View } from 'react-native';
import { MESSAGES } from '@can-nguoi/shared';
import { AppText } from '@/components/app-text';
import { Button } from '@/components/button';
import { Icon } from '@/components/icon';
import { BIG_ICON, COLORS, SPACING } from '@/theme/tokens';
import { useSearchFilters } from '../hooks/use-search-filters';
import { narrowestCondition } from '../lib/conditions';

const styles = StyleSheet.create({
  center: { alignItems: 'center', paddingTop: BIG_ICON.topOffset, gap: SPACING.md },
  circle: {
    width: BIG_ICON.size,
    height: BIG_ICON.size,
    borderRadius: BIG_ICON.radius,
    backgroundColor: COLORS.infoBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  hint: { textAlign: 'center' },
});

// FN-09 A1: không có kết quả; gợi ý bỏ điều kiện hẹp nhất.
export function NoResults() {
  const { filters, remove } = useSearchFilters();
  const narrowest = narrowestCondition(filters);
  const label =
    narrowest?.kind === 'urgent' ? MESSAGES.search.removeUrgent : MESSAGES.search.removeNarrowest;
  return (
    <View style={styles.center}>
      <View style={styles.circle}>
        <Icon name="search" color={COLORS.muted} size={BIG_ICON.glyph} />
      </View>
      <AppText variant="cardTitle">{MESSAGES.search.noResults}</AppText>
      <AppText tone="muted" style={styles.hint}>
        {MESSAGES.search.noResultsHint}
      </AppText>
      {narrowest ? (
        <Button label={label} variant="secondary" onPress={() => remove(narrowest)} />
      ) : null}
    </View>
  );
}
