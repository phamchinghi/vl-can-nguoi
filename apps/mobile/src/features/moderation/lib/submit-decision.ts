import { MESSAGES, type ModerationActionInput } from '@can-nguoi/shared';
import type { ApiClient } from '@/lib/api/api-client';
import { getErrorMessage } from '@/lib/api/error-message';
import { sendDecision } from '../api/moderation-api';

export interface DecisionDeps {
  api: ApiClient;
  refresh: () => Promise<void>;
  show: (message: string) => void;
  onDone: () => void;
}

// Gửi quyết định; xong thì làm mới hàng chờ, báo đã xử lý và rời màn.
export async function submitDecision(
  deps: DecisionDeps,
  jobId: string,
  input: ModerationActionInput,
): Promise<void> {
  try {
    await sendDecision(deps.api, jobId, input);
    await deps.refresh();
    deps.show(MESSAGES.moderation.done);
    deps.onDone();
  } catch (error) {
    deps.show(getErrorMessage(error));
  }
}
