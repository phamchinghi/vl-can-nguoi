import { useReducer, type Dispatch } from 'react';
import type { PayType } from '@can-nguoi/shared';
import { toggleItem } from '../lib/conditions';
import { EMPTY_FILTERS, type SearchFilters } from '../lib/search-filters';

export type ListKey = 'categoryIds' | 'areaIds' | 'shifts';

export type DraftAction =
  | { type: 'toggle'; key: ListKey; id: string }
  | { type: 'pay'; payType: PayType | null; minPay: number | null }
  | { type: 'urgent'; value: boolean }
  | { type: 'clear' };

function reduceDraft(draft: SearchFilters, action: DraftAction): SearchFilters {
  switch (action.type) {
    case 'toggle':
      return { ...draft, [action.key]: toggleItem<string>(draft[action.key], action.id) };
    case 'pay':
      return { ...draft, payType: action.payType, minPay: action.minPay };
    case 'urgent':
      return { ...draft, urgentOnly: action.value };
    case 'clear':
      return { ...EMPTY_FILTERS, q: draft.q };
  }
}

// Bản nháp điều kiện trong bảng Bộ lọc; chỉ áp dụng khi bấm "Xem N tin". Bảng được dựng lại mỗi lần mở.
export function useFilterDraft(applied: SearchFilters): [SearchFilters, Dispatch<DraftAction>] {
  return useReducer(reduceDraft, applied);
}
