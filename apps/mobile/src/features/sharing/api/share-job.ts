import { Share } from 'react-native';
import type { ApiClient } from '@/lib/api/api-client';
import { requestJobShare } from './sharing-api';

// FN-12: lấy liên kết từ máy chủ (kèm ghi nhận lượt chia sẻ) rồi mở bảng chia sẻ của hệ điều hành.
export async function shareJob(client: ApiClient, jobId: string): Promise<void> {
  const { message } = await requestJobShare(client, jobId);
  await Share.share({ message });
}
