import { Injectable } from '@nestjs/common';
import type { UserRole } from '@can-nguoi/shared';
import { Clock } from '../../common/clock/clock';
import { PrismaService } from '../../prisma/prisma.client';
import type { ProfileChange, ProfileRecord, ProfileStore } from './profile.types';

const PROFILE_SELECT = {
  id: true,
  phone: true,
  displayName: true,
  role: true,
  areaId: true,
  zaloPhone: true,
  facebookUrl: true,
  isVerified: true,
  interestCategories: { select: { categoryId: true } },
  interestAreas: { select: { areaId: true } },
} as const;

type ProfileRow = NonNullable<Awaited<ReturnType<ProfileRepository['readRow']>>>;

function toRecord(row: ProfileRow): ProfileRecord {
  const { interestCategories, interestAreas, ...fields } = row;
  return {
    ...fields,
    interestCategoryIds: interestCategories.map((item) => item.categoryId),
    interestAreaIds: interestAreas.map((item) => item.areaId),
  };
}

@Injectable()
export class ProfileRepository implements ProfileStore {
  constructor(
    private readonly prisma: PrismaService,
    private readonly clock: Clock,
  ) {}

  async find(userId: string): Promise<ProfileRecord | null> {
    const row = await this.readRow(userId);
    return row ? toRecord(row) : null;
  }

  async save(userId: string, change: ProfileChange): Promise<ProfileRecord> {
    const { interestCategoryIds, interestAreaIds, ...fields } = change;
    const row = await this.prisma.user.update({
      where: { id: userId },
      data: {
        ...fields,
        interestCategories: {
          deleteMany: {},
          create: interestCategoryIds.map((categoryId) => ({ categoryId })),
        },
        interestAreas: { deleteMany: {}, create: interestAreaIds.map((areaId) => ({ areaId })) },
      },
      select: PROFILE_SELECT,
    });
    return toRecord(row);
  }

  async setRole(userId: string, role: UserRole): Promise<ProfileRecord> {
    const row = await this.prisma.user.update({
      where: { id: userId },
      data: { role, roleChangedAt: this.clock.now() },
      select: PROFILE_SELECT,
    });
    return toRecord(row);
  }

  private readRow(userId: string) {
    return this.prisma.user.findUnique({ where: { id: userId }, select: PROFILE_SELECT });
  }
}
