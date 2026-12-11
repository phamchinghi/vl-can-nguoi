import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import type { JobSearchCriteria } from '@can-nguoi/shared';
import { PrismaService } from '../../../prisma/prisma.client';
import type { JobFilter } from './job-filter';
import { toContainsPattern } from './keyword-pattern';

interface IdRow {
  id: string;
}

// Từ khóa tìm trong tiêu đề, mô tả, tên ngành và tên quán, không phân biệt hoa thường và dấu
// ("phu quan" khớp "Phụ quán"), dựa trên unaccent đã bọc ở migration search_extensions.
@Injectable()
export class KeywordFilter implements JobFilter {
  constructor(private readonly prisma: PrismaService) {}

  async toWhere({ q }: JobSearchCriteria): Promise<Prisma.JobWhereInput | null> {
    if (!q) return null;
    const rows = await this.findMatchingIds(toContainsPattern(q));
    return { id: { in: rows.map((row) => row.id) } };
  }

  private findMatchingIds(pattern: string): Promise<IdRow[]> {
    const folded = Prisma.sql`immutable_unaccent(lower(${pattern}))`;
    return this.prisma.$queryRaw<IdRow[]>`
      SELECT j."id" FROM "Job" j
      JOIN "Category" c ON c."id" = j."categoryId"
      JOIN "User" u ON u."id" = j."ownerId"
      WHERE j."status" = 'active'
        AND (
          immutable_unaccent(lower(j."title")) LIKE ${folded}
          OR immutable_unaccent(lower(coalesce(j."description", ''))) LIKE ${folded}
          OR immutable_unaccent(lower(c."name")) LIKE ${folded}
          OR immutable_unaccent(lower(u."displayName")) LIKE ${folded}
        )`;
  }
}
