import type { ContactSource, ContactTarget } from '../contact.types';

export class InMemoryContactSource implements ContactSource {
  readonly targets: ContactTarget[] = [];

  async findTarget(jobId: string): Promise<ContactTarget | null> {
    return this.targets.find((target) => target.jobId === jobId) ?? null;
  }
}
