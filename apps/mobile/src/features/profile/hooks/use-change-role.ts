import { useCallback, useState } from 'react';
import { useRouter } from 'expo-router';
import { useQueryClient } from '@tanstack/react-query';
import type { ChangeRoleInput } from '@can-nguoi/shared';
import { ROUTES } from '@/constants/routes';
import { useServices } from '@/providers/services-provider';
import { useToastStore } from '@/store/toast-store';
import { submitRoleChange } from '../lib/submit-role-change';
import { useSyncSessionUser } from './use-sync-session-user';

export interface RoleChanger {
  change: (input: ChangeRoleInput) => Promise<void>;
  isBusy: boolean;
}

// FN-03: đổi vai trò, làm mới dữ liệu theo vai trò mới rồi về tab Tài khoản.
export function useChangeRole(): RoleChanger {
  const { api } = useServices();
  const router = useRouter();
  const queryClient = useQueryClient();
  const show = useToastStore((state) => state.show);
  const syncUser = useSyncSessionUser();
  const [isBusy, setIsBusy] = useState(false);
  const refresh = useCallback(() => queryClient.invalidateQueries(), [queryClient]);
  const onDone = useCallback(() => router.replace(ROUTES.account as never), [router]);
  const change = useCallback(
    async (input: ChangeRoleInput) => {
      setIsBusy(true);
      await submitRoleChange({ api, syncUser, refresh, show, onDone }, input);
      setIsBusy(false);
    },
    [api, syncUser, refresh, show, onDone],
  );
  return { change, isBusy };
}
