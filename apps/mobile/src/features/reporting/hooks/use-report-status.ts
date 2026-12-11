import { useQuery } from '@tanstack/react-query';
import { QUERY_KEYS } from '@/constants/query-keys';
import { useServices } from '@/providers/services-provider';
import { useSessionStore } from '@/store/session-store';
import { fetchReportStatus } from '../api/reports-api';

// FN-15 A1: đã báo cáo thì nút đổi thành "Đã báo cáo". Khách chưa đăng nhập thì chưa hỏi máy chủ.
export function useReportStatus(jobId: string): boolean {
  const { api } = useServices();
  const userId = useSessionStore((state) => state.user?.id ?? '');
  const query = useQuery({
    queryKey: QUERY_KEYS.report.mine(userId, jobId),
    queryFn: () => fetchReportStatus(api, jobId),
    enabled: userId !== '',
  });
  return query.data?.isReported ?? false;
}
