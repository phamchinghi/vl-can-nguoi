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
  jobDetail: (id: string) => `/jobs/${id}`,
} as const;

export const ROUTE_PARAMS = { returnTo: 'returnTo' } as const;
