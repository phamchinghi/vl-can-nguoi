import { RoleChangeLog } from '../ports/role-change-log';

export class InMemoryRoleChangeLog extends RoleChangeLog {
  private readonly counts = new Map<string, number>();

  async count(userId: string): Promise<number> {
    return this.counts.get(userId) ?? 0;
  }

  async record(userId: string): Promise<void> {
    this.counts.set(userId, (this.counts.get(userId) ?? 0) + 1);
  }
}
