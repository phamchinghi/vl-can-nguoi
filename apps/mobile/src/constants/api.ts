export const ZALO_BASE_URL = 'https://zalo.me/';
export const TEL_SCHEME = 'tel:';
export const SECURE_URL_PREFIX = 'https://';
export const DEFAULT_API_URL = 'http://localhost:3333/api';

export const API_PATHS = {
  requestOtp: '/auth/otp/request',
  verifyOtp: '/auth/otp/verify',
  register: '/auth/register',
  refresh: '/auth/refresh',
  areas: '/catalog/areas',
  categories: '/catalog/categories',
  templates: '/catalog/templates',
  postingSetup: '/employer/posting-setup',
  jobs: '/jobs',
  employerJobs: '/employer/jobs',
  employerJob: (id: string) => `/employer/jobs/${id}`,
  employerJobFill: (id: string) => `/employer/jobs/${id}/fill`,
  employerJobExtend: (id: string) => `/employer/jobs/${id}/extend`,
  jobDetail: (id: string) => `/jobs/${id}`,
  savedJobs: '/saved-jobs',
  savedJobIds: '/saved-jobs/ids',
  savedJobsStopped: '/saved-jobs/stopped',
  savedJob: (id: string) => `/saved-jobs/${id}`,
  profile: '/me/profile',
  role: '/me/role',
  jobShares: (id: string) => `/jobs/${id}/shares`,
  moderationQueue: '/admin/moderation/queue',
  moderationItem: (id: string) => `/admin/moderation/items/${id}`,
  moderationAction: (id: string) => `/admin/moderation/items/${id}/actions`,
  jobReports: (id: string) => `/jobs/${id}/reports`,
  jobReportMine: (id: string) => `/jobs/${id}/reports/mine`,
  jobContact: (id: string) => `/jobs/${id}/contact`,
  jobContactClicks: (id: string) => `/jobs/${id}/contact/clicks`,
} as const;

export const HTTP_HEADERS = {
  contentType: 'Content-Type',
  json: 'application/json',
  authorization: 'Authorization',
} as const;
export const BEARER_PREFIX = 'Bearer ';
export const UNAUTHORIZED_STATUS = 401;

export const QUERY_PARAMS = { page: 'page', status: 'status' } as const;
