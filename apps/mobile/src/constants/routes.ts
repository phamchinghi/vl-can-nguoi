export const ROUTES = {
  home: '/',
  saved: '/saved',
  post: '/post',
  account: '/account',
  login: '/login',
  otp: '/otp',
  role: '/role',
  profile: '/profile',
  locked: '/locked',
  newJobTemplate: '/new-job/template',
  newJobForm: '/new-job/form',
  newJobPreview: '/new-job/preview',
  newJobResult: '/new-job/result',
  // FN-06 (Tin của tôi) chưa làm: tạm đưa về tab Tài khoản.
  myJobs: '/account',
  jobDetail: (id: string) => `/jobs/${id}`,
} as const;

export const ROUTE_PARAMS = { returnTo: 'returnTo' } as const;
