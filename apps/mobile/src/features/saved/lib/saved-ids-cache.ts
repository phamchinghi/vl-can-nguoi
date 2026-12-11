import type { SavedJobIds } from '@can-nguoi/shared';

// Cập nhật tạm danh sách mã đã lưu để biểu tượng đổi ngay, không chờ máy chủ.
export function withSavedState(
  data: SavedJobIds | undefined,
  jobId: string,
  shouldSave: boolean,
): SavedJobIds {
  const rest = (data?.ids ?? []).filter((id) => id !== jobId);
  return { ids: shouldSave ? [...rest, jobId] : rest };
}
