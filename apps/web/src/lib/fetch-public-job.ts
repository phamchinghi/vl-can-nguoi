import { parseJobId, type JobDetail, type JobDetailResponse } from '@can-nguoi/shared';
import { API_URL } from './web-config';

const NOT_FOUND = 404;

// BR-33: chỉ gọi API công khai, không bao giờ có liên hệ.
export async function fetchPublicJob(slug: string): Promise<JobDetail | null> {
  const id = parseJobId(slug);
  if (!id) return null;
  const response = await fetch(`${API_URL}/jobs/${id}`);
  if (response.status === NOT_FOUND) return null;
  if (!response.ok) throw new Error(`Job API responded ${response.status}`);
  const body = (await response.json()) as JobDetailResponse;
  return body.job;
}
