export const QUERY_KEYS = {
  jobs: {
    all: ['jobs'] as const,
    list: (filters: object) => ['jobs', 'list', filters] as const,
    detail: (id: string) => ['jobs', 'detail', id] as const,
  },
  catalog: { areas: ['catalog', 'areas'] as const },
} as const;
