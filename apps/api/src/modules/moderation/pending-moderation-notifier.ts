import { Injectable } from '@nestjs/common';
import type { ModerationNotifier, OwnerMessage } from './moderation.types';

// Chưa có hạ tầng đẩy (mục 6.5): không gửi gì, để chỗ cắm sẵn cho bản thật.
@Injectable()
export class PendingModerationNotifier implements ModerationNotifier {
  async notify(message: OwnerMessage): Promise<void> {
    void message;
  }
}
