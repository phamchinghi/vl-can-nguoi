import type { CreateReportInput, ReportResult, ReportStatusView } from '@can-nguoi/shared';
import { API_PATHS } from '@/constants/api';
import type { ApiClient } from '@/lib/api/api-client';

const AUTHENTICATED = { authenticated: true } as const;

export function fetchReportStatus(client: ApiClient, jobId: string): Promise<ReportStatusView> {
  return client.get(API_PATHS.jobReportMine(jobId), AUTHENTICATED);
}

export function sendReport(
  client: ApiClient,
  jobId: string,
  input: CreateReportInput,
): Promise<ReportResult> {
  return client.post(API_PATHS.jobReports(jobId), input, AUTHENTICATED);
}
