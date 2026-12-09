import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.client';
import type { AccountRecord, NewAccount } from './account.types';

const ACCOUNT_FIELDS = {
  id: true,
  displayName: true,
  role: true,
  status: true,
  areaId: true,
  isVerified: true,
  lockReason: true,
} as const;

@Injectable()
export class UserRepository {
  constructor(private readonly prisma: PrismaService) {}

  findByPhone(phone: string): Promise<AccountRecord | null> {
    return this.prisma.user.findUnique({ where: { phone }, select: ACCOUNT_FIELDS });
  }

  findById(id: string): Promise<AccountRecord | null> {
    return this.prisma.user.findUnique({ where: { id }, select: ACCOUNT_FIELDS });
  }

  create(account: NewAccount): Promise<AccountRecord> {
    return this.prisma.user.create({ data: account, select: ACCOUNT_FIELDS });
  }
}
