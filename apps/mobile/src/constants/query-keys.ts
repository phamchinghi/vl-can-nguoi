export const QUERY_KEYS = {
  jobs: {
    all: ['jobs'] as const,
    list: (filters: object) => ['jobs', 'list', filters] as const,
    detail: (id: string) => ['jobs', 'detail', id] as const,
    // Khóa theo người dùng để liên hệ không lẫn sang tài khoản khác (BR-33).
    contact: (userId: string, id: string) => ['jobs', 'contact', userId, id] as const,
  },
  catalog: { areas: ['catalog', 'areas'] as const },
} as const;
