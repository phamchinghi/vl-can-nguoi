export const ROUTES = {
  home: '/',
  saved: '/saved',
  post: '/post',
  account: '/account',
  moderation: '/moderation',
  review: (id: string) => `/review/${id}`,
  login: '/login',
  otp: '/otp',
  role: '/role',
  profile: '/profile',
  myProfile: '/my-profile',
  locked: '/locked',
  newJobTemplate: '/new-job/template',
  newJobForm: '/new-job/form',
  newJobPreview: '/new-job/preview',
  newJobResult: '/new-job/result',
  myJobs: '/my-jobs',
  myJobEdit: (id: string) => `/my-jobs/${id}/edit`,
  jobDetail: (id: string) => `/jobs/${id}`,
} as const;

export const ROUTE_PARAMS = { returnTo: 'returnTo' } as const;
