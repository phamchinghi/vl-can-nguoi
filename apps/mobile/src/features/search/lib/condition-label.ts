import {
  MESSAGES,
  formatMessage,
  formatMoney,
  type AreaOption,
  type CategoryOption,
} from '@can-nguoi/shared';
import type { Condition } from './conditions';
import type { SearchFilters } from './search-filters';

export interface CatalogNames {
  categories: CategoryOption[];
  areas: AreaOption[];
}

function nameOf(options: { id: string; name: string }[], id: string): string {
  return options.find((option) => option.id === id)?.name ?? id;
}

function payLabel({ payType, minPay }: SearchFilters): string {
  if (!payType) return '';
  if (minPay === null) return MESSAGES.labels.payTypeOption[payType];
  return formatMessage(MESSAGES.search.minPayChip, {
    amount: formatMoney(minPay),
    unit: MESSAGES.labels.payUnit[payType],
  });
}

export function conditionLabel(
  condition: Condition,
  filters: SearchFilters,
  catalog: CatalogNames,
): string {
  switch (condition.kind) {
    case 'category':
      return nameOf(catalog.categories, condition.id);
    case 'area':
      return nameOf(catalog.areas, condition.id);
    case 'shift':
      return MESSAGES.labels.shift[condition.id as keyof typeof MESSAGES.labels.shift];
    case 'pay':
      return payLabel(filters);
    case 'urgent':
      return MESSAGES.search.urgentChip;
  }
}
