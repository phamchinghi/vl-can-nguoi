import { useSessionStore } from '@/store/session-store';

export function useViewerId(): string | null {
  return useSessionStore((state) => state.user?.id ?? null);
}
