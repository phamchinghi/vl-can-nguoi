export const QUERY_KEYS = {
  jobs: {
    all: ['jobs'] as const,
    list: (filters: object) => ['jobs', 'list', filters] as const,
    count: (filters: object) => ['jobs', 'count', filters] as const,
    detail: (id: string) => ['jobs', 'detail', id] as const,
    // Khóa theo người dùng để liên hệ không lẫn sang tài khoản khác (BR-33).
    contact: (userId: string, id: string) => ['jobs', 'contact', userId, id] as const,
  },
  saved: {
    all: ['saved'] as const,
    ids: (userId: string) => ['saved', 'ids', userId] as const,
    list: (userId: string) => ['saved', 'list', userId] as const,
  },
  catalog: {
    areas: ['catalog', 'areas'] as const,
    categories: ['catalog', 'categories'] as const,
    templates: ['catalog', 'templates'] as const,
  },
  myJobs: {
    all: ['my-jobs'] as const,
    list: (userId: string, status: string) => ['my-jobs', 'list', userId, status] as const,
    detail: (id: string) => ['my-jobs', 'detail', id] as const,
  },
  moderation: {
    all: ['moderation'] as const,
    queue: ['moderation', 'queue'] as const,
    detail: (id: string) => ['moderation', 'detail', id] as const,
  },
  report: { mine: (userId: string, jobId: string) => ['report', userId, jobId] as const },
  profile: { detail: (userId: string) => ['profile', userId] as const },
  post: { setup: (userId: string) => ['post', 'setup', userId] as const },
} as const;
