import { useMemo } from 'react';
import { useServices } from '@/providers/services-provider';
import { createAuthApi, type AuthApi } from '../api/auth-api';

export function useAuthApi(): AuthApi {
  const { api } = useServices();
  return useMemo(() => createAuthApi(api), [api]);
}
