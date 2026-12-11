import type { SelectOption } from '@/components/select-options-sheet';
import { usePostCatalog } from './use-post-catalog';

function toOption({ id, icon, name }: { id: string; icon: string; name: string }): SelectOption {
  return { id, label: `${icon} ${name}` };
}

export function useCatalogOptions(): SelectOption[] {
  return usePostCatalog().categories.map(toOption);
}
