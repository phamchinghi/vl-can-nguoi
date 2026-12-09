import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.client';
import type { NewRefreshToken, RefreshTokenRecord } from './account.types';

@Injectable()
export class RefreshTokenRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(token: NewRefreshToken): Promise<void> {
    await this.prisma.refreshToken.create({ data: token });
  }

  findActive(tokenHash: string, now: Date): Promise<RefreshTokenRecord | null> {
    return this.prisma.refreshToken.findFirst({
      where: { tokenHash, revokedAt: null, expiresAt: { gt: now } },
      select: { id: true, userId: true },
    });
  }

  // Trả false nếu token đã bị thu hồi bởi một yêu cầu khác (chống dùng lại).
  async revoke(id: string, now: Date): Promise<boolean> {
    const result = await this.prisma.refreshToken.updateMany({
      where: { id, revokedAt: null },
      data: { revokedAt: now },
    });
    return result.count === 1;
  }
}
