import type { Dispatch } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { JobShift, MESSAGES, formatMessage } from '@can-nguoi/shared';
import { AppText } from '@/components/app-text';
import { BottomSheet } from '@/components/bottom-sheet';
import { Button } from '@/components/button';
import { SPACING } from '@/theme/tokens';
import { useFilterDraft, type DraftAction, type ListKey } from '../hooks/use-filter-draft';
import { useResultCount } from '../hooks/use-result-count';
import type { CatalogNames } from '../lib/condition-label';
import type { SearchFilters } from '../lib/search-filters';
import { ChipGroup, type ChipOption } from './chip-group';
import { PaySection } from './pay-section';
import { UrgentSwitch } from './urgent-switch';

interface FilterSheetProps {
  applied: SearchFilters;
  catalog: CatalogNames;
  onApply: (filters: SearchFilters) => void;
  onClose: () => void;
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', justifyContent: 'space-between', paddingBottom: SPACING.lg },
  body: { flexGrow: 0 },
});

const SHIFT_OPTIONS: ChipOption[] = Object.values(JobShift).map((id) => ({
  id,
  label: MESSAGES.labels.shift[id],
}));

function toOptions(items: { id: string; name: string; icon?: string }[]): ChipOption[] {
  return items.map(({ id, name, icon }) => ({ id, label: icon ? `${icon} ${name}` : name }));
}

function SheetHeader({ onClear }: { onClear: () => void }) {
  return (
    <View style={styles.header}>
      <AppText variant="cardTitle">{MESSAGES.search.filterTitle}</AppText>
      <Pressable accessibilityRole="button" onPress={onClear}>
        <AppText variant="label" tone="accent">
          {MESSAGES.search.clearAll}
        </AppText>
      </Pressable>
    </View>
  );
}

interface FieldsProps {
  draft: SearchFilters;
  catalog: CatalogNames;
  dispatch: Dispatch<DraftAction>;
}

function toggleHandler(dispatch: Dispatch<DraftAction>, key: ListKey) {
  return (id: string) => dispatch({ type: 'toggle', key, id });
}

function ListFields({ draft, catalog, dispatch }: FieldsProps) {
  return (
    <>
      <ChipGroup
        title={MESSAGES.search.sectionCategories}
        options={toOptions(catalog.categories)}
        selectedIds={draft.categoryIds}
        onToggle={toggleHandler(dispatch, 'categoryIds')}
      />
      <ChipGroup
        title={MESSAGES.search.sectionShifts}
        options={SHIFT_OPTIONS}
        selectedIds={draft.shifts}
        onToggle={toggleHandler(dispatch, 'shifts')}
      />
    </>
  );
}

function PayField({ draft, dispatch }: Pick<FieldsProps, 'draft' | 'dispatch'>) {
  return (
    <PaySection
      payType={draft.payType}
      minPay={draft.minPay}
      onChange={(payType, minPay) => dispatch({ type: 'pay', payType, minPay })}
    />
  );
}

function OtherFields({ draft, catalog, dispatch }: FieldsProps) {
  return (
    <>
      <PayField draft={draft} dispatch={dispatch} />
      <ChipGroup
        title={MESSAGES.search.sectionAreas}
        options={toOptions(catalog.areas)}
        selectedIds={draft.areaIds}
        onToggle={toggleHandler(dispatch, 'areaIds')}
      />
      <UrgentSwitch
        value={draft.urgentOnly}
        onChange={(value) => dispatch({ type: 'urgent', value })}
      />
    </>
  );
}

// Dựng lại mỗi lần mở để bản nháp luôn bắt đầu từ điều kiện đang áp dụng.
export function FilterSheet({ applied, catalog, onApply, onClose }: FilterSheetProps) {
  const [draft, dispatch] = useFilterDraft(applied);
  const count = useResultCount(draft);
  const seeCount = formatMessage(MESSAGES.search.seeCount, { count: count ?? 0 });
  return (
    <BottomSheet isVisible onClose={onClose}>
      <SheetHeader onClear={() => dispatch({ type: 'clear' })} />
      <ScrollView style={styles.body}>
        <ListFields draft={draft} catalog={catalog} dispatch={dispatch} />
        <OtherFields draft={draft} catalog={catalog} dispatch={dispatch} />
      </ScrollView>
      <Button label={seeCount} onPress={() => onApply(draft)} />
    </BottomSheet>
  );
}
