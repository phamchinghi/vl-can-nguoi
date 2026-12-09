import { MESSAGES } from '@can-nguoi/shared';

const SERVER_PREFIX = `${MESSAGES.auth.lockedTitle}. `;

// Máy chủ trả "Tài khoản đã bị khóa. Lý do: ...": màn khóa đã có tiêu đề nên bỏ phần đầu.
export function toLockReasonText(serverMessage: string): string {
  return serverMessage.startsWith(SERVER_PREFIX)
    ? serverMessage.slice(SERVER_PREFIX.length)
    : serverMessage;
}
