import { Injectable } from '@nestjs/common';
import type { OwnerNotifier } from './job-expiry.types';

// Chưa có hạ tầng thông báo đẩy (CLAUDE.md mục 6.5): không gửi gì và báo "chưa gửi",
// nên tin chưa bị đánh dấu đã nhắc và sẽ được nhắc khi có bản gửi thật.
@Injectable()
export class PendingOwnerNotifier implements OwnerNotifier {
  async send(): Promise<boolean> {
    return false;
  }
}
