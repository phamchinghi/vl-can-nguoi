import type { SearchFilters } from './search-filters';
import { EMPTY_FILTERS } from './search-filters';

// Một điều kiện lọc đang bật, hiện thành một chip có nút ✕ (FSD FN-09).
export type Condition =
  | { kind: 'category'; id: string }
  | { kind: 'area'; id: string }
  | { kind: 'shift'; id: string }
  | { kind: 'pay' }
  | { kind: 'urgent' };

export function listConditions(filters: SearchFilters): Condition[] {
  return [
    ...filters.categoryIds.map((id) => ({ kind: 'category', id }) as const),
    ...filters.shifts.map((id) => ({ kind: 'shift', id }) as const),
    ...(filters.payType ? [{ kind: 'pay' } as const] : []),
    ...filters.areaIds.map((id) => ({ kind: 'area', id }) as const),
    ...(filters.urgentOnly ? [{ kind: 'urgent' } as const] : []),
  ];
}

export function conditionKey(condition: Condition): string {
  return 'id' in condition ? `${condition.kind}:${condition.id}` : condition.kind;
}

function without<T>(items: T[], item: string): T[] {
  return items.filter((value) => value !== item);
}

export function removeCondition(filters: SearchFilters, condition: Condition): SearchFilters {
  switch (condition.kind) {
    case 'category':
      return { ...filters, categoryIds: without(filters.categoryIds, condition.id) };
    case 'area':
      return { ...filters, areaIds: without(filters.areaIds, condition.id) };
    case 'shift':
      return { ...filters, shifts: without(filters.shifts, condition.id) };
    case 'pay':
      return { ...filters, payType: EMPTY_FILTERS.payType, minPay: EMPTY_FILTERS.minPay };
    case 'urgent':
      return { ...filters, urgentOnly: false };
  }
}

// FN-09 A1: điều kiện thu hẹp mạnh nhất bị bỏ trước: Cần gấp, lương, ca, khu vực, ngành.
const NARROWEST_ORDER: readonly Condition['kind'][] = [
  'urgent',
  'pay',
  'shift',
  'area',
  'category',
];

export function narrowestCondition(filters: SearchFilters): Condition | null {
  const conditions = listConditions(filters);
  const present = new Set(conditions.map((condition) => condition.kind));
  const kind = NARROWEST_ORDER.find((candidate) => present.has(candidate));
  return conditions.find((condition) => condition.kind === kind) ?? null;
}

export function toggleItem<T>(items: T[], item: T): T[] {
  return items.includes(item) ? items.filter((value) => value !== item) : [...items, item];
}
