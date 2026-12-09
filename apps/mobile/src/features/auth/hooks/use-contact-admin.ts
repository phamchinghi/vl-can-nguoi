import { useCallback } from 'react';
import { Linking } from 'react-native';
import { ADMIN_ZALO_URL } from '@/config/env';

export interface ContactAdmin {
  isAvailable: boolean;
  open: () => void;
}

export function useContactAdmin(): ContactAdmin {
  const open = useCallback(() => {
    if (ADMIN_ZALO_URL) void Linking.openURL(ADMIN_ZALO_URL);
  }, []);
  return { isAvailable: ADMIN_ZALO_URL !== null, open };
}
