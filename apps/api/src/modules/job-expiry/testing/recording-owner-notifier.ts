import type { OwnerNotifier, OwnerReminder } from '../job-expiry.types';

export class RecordingOwnerNotifier implements OwnerNotifier {
  readonly sent: OwnerReminder[] = [];

  constructor(private readonly isDelivered = true) {}

  async send(reminder: OwnerReminder): Promise<boolean> {
    if (this.isDelivered) this.sent.push(reminder);
    return this.isDelivered;
  }
}
