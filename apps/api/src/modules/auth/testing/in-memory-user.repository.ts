import { AccountStatus, type UserRole } from '@can-nguoi/shared';
import type { AccountRecord, NewAccount } from '../account.types';

export class InMemoryUserRepository {
  private readonly byPhone = new Map<string, AccountRecord>();
  private sequence = 0;

  async findByPhone(phone: string): Promise<AccountRecord | null> {
    return this.byPhone.get(phone) ?? null;
  }

  async findById(id: string): Promise<AccountRecord | null> {
    return [...this.byPhone.values()].find((account) => account.id === id) ?? null;
  }

  async create(account: NewAccount): Promise<AccountRecord> {
    this.sequence += 1;
    const record: AccountRecord = {
      id: `user-${this.sequence}`,
      displayName: account.displayName,
      role: account.role,
      status: AccountStatus.Active,
      areaId: account.areaId,
      isVerified: false,
      lockReason: null,
    };
    this.byPhone.set(account.phone, record);
    return record;
  }

  // Tài khoản người đăng tin có sẵn mã, để so khớp với chủ tin trong test.
  seedOwner(id: string): void {
    const record = { ...this.createdShape(), id, role: 'employer' as const };
    this.byPhone.set(`owner-${id}`, record);
  }

  phoneOf(id: string): string | undefined {
    return [...this.byPhone.entries()].find(([, account]) => account.id === id)?.[0];
  }

  changeRole(id: string, role: UserRole): AccountRecord | null {
    const phone = this.phoneOf(id);
    const account = phone ? this.byPhone.get(phone) : undefined;
    if (!phone || !account) return null;
    const updated = { ...account, role };
    this.byPhone.set(phone, updated);
    return updated;
  }

  updateProfile(id: string, fields: { displayName: string; areaId: string }): void {
    const phone = this.phoneOf(id);
    const account = phone ? this.byPhone.get(phone) : undefined;
    if (phone && account) this.byPhone.set(phone, { ...account, ...fields });
  }

  lock(phone: string, reason: string): void {
    const account = this.byPhone.get(phone);
    if (account)
      this.byPhone.set(phone, { ...account, status: AccountStatus.Locked, lockReason: reason });
  }

  seedLocked(phone: string, reason: string): void {
    const record = { ...this.createdShape(), status: AccountStatus.Locked, lockReason: reason };
    this.byPhone.set(phone, record);
  }

  private createdShape(): AccountRecord {
    this.sequence += 1;
    return {
      id: `user-${this.sequence}`,
      displayName: 'Bị khóa',
      role: 'seeker',
      status: AccountStatus.Active,
      areaId: null,
      isVerified: false,
      lockReason: null,
    };
  }
}
