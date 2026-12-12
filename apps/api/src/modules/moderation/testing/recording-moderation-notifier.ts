import type { ModerationNotifier, OwnerMessage } from '../moderation.types';

export class RecordingModerationNotifier implements ModerationNotifier {
  readonly sent: OwnerMessage[] = [];

  async notify(message: OwnerMessage): Promise<void> {
    this.sent.push(message);
  }
}
