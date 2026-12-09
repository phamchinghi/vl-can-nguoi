export const ZALO_BASE_URL = 'https://zalo.me/';
export const DEFAULT_API_URL = 'http://localhost:3333/api';

export const API_PATHS = {
  requestOtp: '/auth/otp/request',
  verifyOtp: '/auth/otp/verify',
  register: '/auth/register',
  refresh: '/auth/refresh',
  areas: '/catalog/areas',
  jobs: '/jobs',
  jobDetail: (id: string) => `/jobs/${id}`,
} as const;

export const HTTP_HEADERS = { contentType: 'Content-Type', json: 'application/json' } as const;

export const QUERY_PARAMS = { page: 'page' } as const;
