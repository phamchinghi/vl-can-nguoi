import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.client';
import type { SuspiciousKeywordSource } from './job-posting.types';

@Injectable()
export class SuspiciousKeywordRepository implements SuspiciousKeywordSource {
  constructor(private readonly prisma: PrismaService) {}

  async listActive(): Promise<string[]> {
    const rows = await this.prisma.suspiciousKeyword.findMany({
      where: { isActive: true },
      select: { keyword: true },
    });
    return rows.map((row) => row.keyword);
  }
}
