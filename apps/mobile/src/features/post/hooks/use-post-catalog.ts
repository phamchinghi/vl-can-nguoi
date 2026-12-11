import { useCallback } from 'react';
import { useQuery } from '@tanstack/react-query';
import type { CategoryOption, JobTemplateOption } from '@can-nguoi/shared';
import { QUERY_KEYS } from '@/constants/query-keys';
import { useServices } from '@/providers/services-provider';
import { fetchCategories, fetchTemplates } from '../api/post-api';

export interface PostCatalog {
  templates: JobTemplateOption[];
  categories: CategoryOption[];
  isLoading: boolean;
  hasError: boolean;
  retry: () => void;
}

function useTemplatesQuery() {
  const { api } = useServices();
  return useQuery({
    queryKey: QUERY_KEYS.catalog.templates,
    queryFn: () => fetchTemplates(api),
  });
}

function useCategoriesQuery() {
  const { api } = useServices();
  return useQuery({
    queryKey: QUERY_KEYS.catalog.categories,
    queryFn: () => fetchCategories(api),
  });
}

export function usePostCatalog(): PostCatalog {
  const templates = useTemplatesQuery();
  const categories = useCategoriesQuery();
  const { refetch: refetchTemplates } = templates;
  const { refetch: refetchCategories } = categories;
  const retry = useCallback(() => {
    void refetchTemplates();
    void refetchCategories();
  }, [refetchTemplates, refetchCategories]);
  return {
    templates: templates.data ?? [],
    categories: categories.data ?? [],
    isLoading: templates.isLoading || categories.isLoading,
    hasError: templates.isError || categories.isError,
    retry,
  };
}
