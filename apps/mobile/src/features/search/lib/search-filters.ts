import type { JobShift, PayType } from '@can-nguoi/shared';
import { LIST_SEPARATOR, SEARCH_PARAMS, TRUE_VALUE } from '@/constants/search';

export interface SearchFilters {
  q: string;
  categoryIds: string[];
  areaIds: string[];
  shifts: JobShift[];
  payType: PayType | null;
  minPay: number | null;
  urgentOnly: boolean;
}

export const EMPTY_FILTERS: SearchFilters = {
  q: '',
  categoryIds: [],
  areaIds: [],
  shifts: [],
  payType: null,
  minPay: null,
  urgentOnly: false,
};

export type SearchParams = Record<string, string>;

const LIST_KEYS = ['categoryIds', 'areaIds', 'shifts'] as const;

function listParams(filters: SearchFilters): SearchParams {
  const entries = LIST_KEYS.filter((key) => filters[key].length > 0).map(
    (key) => [SEARCH_PARAMS[key], filters[key].join(LIST_SEPARATOR)] as const,
  );
  return Object.fromEntries(entries);
}

// Điều kiện đang bật dưới dạng tham số; dùng cho cả yêu cầu API lẫn địa chỉ trang.
export function toSearchParams(filters: SearchFilters): SearchParams {
  const params = listParams(filters);
  if (filters.q.trim()) params[SEARCH_PARAMS.q] = filters.q.trim();
  if (filters.payType) params[SEARCH_PARAMS.payType] = filters.payType;
  if (filters.minPay !== null) params[SEARCH_PARAMS.minPay] = String(filters.minPay);
  if (filters.urgentOnly) params[SEARCH_PARAMS.urgentOnly] = TRUE_VALUE;
  return params;
}

function splitList(value: string | undefined): string[] {
  return value ? value.split(LIST_SEPARATOR).filter(Boolean) : [];
}

function parseMinPay(value: string | undefined): number | null {
  const amount = Number(value);
  return value && Number.isFinite(amount) && amount >= 0 ? amount : null;
}

export function fromSearchParams(params: Record<string, string | undefined>): SearchFilters {
  return {
    q: params[SEARCH_PARAMS.q] ?? '',
    categoryIds: splitList(params[SEARCH_PARAMS.categoryIds]),
    areaIds: splitList(params[SEARCH_PARAMS.areaIds]),
    shifts: splitList(params[SEARCH_PARAMS.shifts]) as JobShift[],
    payType: (params[SEARCH_PARAMS.payType] as PayType | undefined) ?? null,
    minPay: parseMinPay(params[SEARCH_PARAMS.minPay]),
    urgentOnly: params[SEARCH_PARAMS.urgentOnly] === TRUE_VALUE,
  };
}

export function hasAnyFilter(filters: SearchFilters): boolean {
  return Object.keys(toSearchParams(filters)).length > 0;
}

// Địa chỉ trang cần ghi rõ khóa nào bị bỏ (undefined) thì mới xóa được khỏi URL.
export function toUrlParams(filters: SearchFilters): Record<string, string | undefined> {
  const params = toSearchParams(filters);
  return Object.fromEntries(Object.values(SEARCH_PARAMS).map((key) => [key, params[key]]));
}
