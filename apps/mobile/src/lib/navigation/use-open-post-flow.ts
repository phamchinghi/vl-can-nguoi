import { useCallback } from 'react';
import { useRouter } from 'expo-router';
import { ROUTES } from '@/constants/routes';

// Mở luồng đăng tin (bước 1) từ tab "+ Đăng tin" hoặc nút "Đăng tin đầu tiên".
export function useOpenPostFlow(): () => void {
  const router = useRouter();
  return useCallback(() => router.push(ROUTES.newJobTemplate as never), [router]);
}
