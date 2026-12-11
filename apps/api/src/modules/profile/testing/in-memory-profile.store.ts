import type { UserRole } from '@can-nguoi/shared';
import type { InMemoryUserRepository } from '../../auth/testing/in-memory-user.repository';
import type { ProfileChange, ProfileRecord, ProfileStore } from '../profile.types';

interface Extras {
  zaloPhone: string | null;
  facebookUrl: string | null;
  interestCategoryIds: string[];
  interestAreaIds: string[];
}

const EMPTY: Extras = {
  zaloPhone: null,
  facebookUrl: null,
  interestCategoryIds: [],
  interestAreaIds: [],
};

// Hồ sơ giữ trên cùng kho tài khoản với guard, nên đổi vai trò có hiệu lực ngay ở các API khác.
export class InMemoryProfileStore implements ProfileStore {
  private readonly extras = new Map<string, Extras>();

  constructor(private readonly users: InMemoryUserRepository) {}

  async find(userId: string): Promise<ProfileRecord | null> {
    return this.build(userId);
  }

  async save(userId: string, change: ProfileChange): Promise<ProfileRecord> {
    const { displayName, areaId, ...extras } = change;
    this.users.updateProfile(userId, { displayName, areaId });
    this.extras.set(userId, extras);
    return this.require(userId);
  }

  async setRole(userId: string, role: UserRole): Promise<ProfileRecord> {
    this.users.changeRole(userId, role);
    return this.require(userId);
  }

  private async require(userId: string): Promise<ProfileRecord> {
    return (await this.build(userId))!;
  }

  private async build(userId: string): Promise<ProfileRecord | null> {
    const account = await this.users.findById(userId);
    if (!account) return null;
    const phone = this.users.phoneOf(userId) ?? '';
    return { ...account, phone, ...(this.extras.get(userId) ?? EMPTY) };
  }
}
