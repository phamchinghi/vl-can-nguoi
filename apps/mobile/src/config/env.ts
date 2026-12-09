import { DEFAULT_API_URL, ZALO_BASE_URL } from '@/constants/api';

export const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL ?? DEFAULT_API_URL;

const ADMIN_ZALO_ID = process.env.EXPO_PUBLIC_ADMIN_ZALO ?? '';

// Để trống thì ẩn nút "Liên hệ quản trị viên".
export const ADMIN_ZALO_URL = ADMIN_ZALO_ID ? `${ZALO_BASE_URL}${ADMIN_ZALO_ID}` : null;
