import { UserRole } from '@can-nguoi/shared';
import { TABS_BY_ROLE, type TabName } from '@/constants/tabs';
import { useSessionStore } from '@/store/session-store';

export function getVisibleTabs(role: UserRole | null): readonly TabName[] {
  return TABS_BY_ROLE[role ?? UserRole.Seeker];
}

export function useVisibleTabs(): readonly TabName[] {
  const role = useSessionStore((state) => state.user?.role ?? null);
  return getVisibleTabs(role);
}
