import { MESSAGES, type CreateReportInput } from '@can-nguoi/shared';
import type { ApiClient } from '@/lib/api/api-client';
import { getErrorMessage } from '@/lib/api/error-message';
import { sendReport } from '../api/reports-api';

export interface ReportDeps {
  api: ApiClient;
  markReported: () => void;
  show: (message: string) => void;
  onDone: () => void;
}

// Gửi báo cáo; thành công thì cảm ơn, báo cáo trùng cũng đánh dấu "Đã báo cáo".
export async function submitReport(
  deps: ReportDeps,
  jobId: string,
  input: CreateReportInput,
): Promise<void> {
  try {
    await sendReport(deps.api, jobId, input);
    deps.markReported();
    deps.show(MESSAGES.report.thanks);
    deps.onDone();
  } catch (error) {
    deps.show(getErrorMessage(error));
  }
}
