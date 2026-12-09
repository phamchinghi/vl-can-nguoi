import { useCallback } from 'react';
import { useRouter } from 'expo-router';
import type { AuthenticatedResult } from '@can-nguoi/shared';
import { useServices } from '@/providers/services-provider';
import { useSessionStore } from '@/store/session-store';
import { useAuthFlowStore } from '../state/auth-flow-store';
import { resolvePostLoginRoute } from './post-login-route';

// Lưu phiên, cập nhật trạng thái đăng nhập rồi chuyển tới đích (BR-31).
export function useFinishLogin(): (result: AuthenticatedResult) => Promise<void> {
  const { sessionStorage } = useServices();
  const router = useRouter();
  const setUser = useSessionStore((state) => state.setUser);
  const flow = useAuthFlowStore();
  return useCallback(
    async ({ tokens, user }: AuthenticatedResult) => {
      await sessionStorage.save({ tokens, user });
      setUser(user);
      const destination = resolvePostLoginRoute({ role: user.role, returnTo: flow.returnTo });
      flow.reset();
      router.replace(destination as never);
    },
    [sessionStorage, setUser, flow, router],
  );
}
