import { useSearchHeader, type SearchHeaderState } from '../hooks/use-search-header';
import { ActiveChips } from './active-chips';
import { CategoryChipsRow } from './category-chips-row';
import { FilterSheet } from './filter-sheet';
import { SearchBar } from './search-bar';

function InputRow({ state }: { state: SearchHeaderState }) {
  return (
    <SearchBar
      text={state.keyword.text}
      filterCount={state.conditions.length}
      onChangeText={state.keyword.setText}
      onOpenFilters={state.openSheet}
    />
  );
}

function Chips({ state }: { state: SearchHeaderState }) {
  const { filters, catalog, conditions } = state;
  return (
    <>
      <CategoryChipsRow
        categories={catalog.categories}
        selectedIds={filters.categoryIds}
        onToggle={state.toggleCategory}
      />
      <ActiveChips
        filters={filters}
        conditions={conditions}
        catalog={catalog}
        onRemove={state.remove}
        onClearAll={state.clearAll}
      />
    </>
  );
}

// Ô tìm kiếm, hàng chip ngành, các điều kiện đang bật và bảng Bộ lọc (FN-09).
export function SearchHeader() {
  const state = useSearchHeader();
  return (
    <>
      <InputRow state={state} />
      <Chips state={state} />
      {state.isSheetVisible ? (
        <FilterSheet
          applied={state.filters}
          catalog={state.catalog}
          onApply={state.applyFilters}
          onClose={state.closeSheet}
        />
      ) : null}
    </>
  );
}
