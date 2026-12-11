import { Injectable } from '@nestjs/common';
import type { CategoryOption } from '@can-nguoi/shared';
import { PrismaService } from '../../prisma/prisma.client';

@Injectable()
export class CategoryRepository {
  constructor(private readonly prisma: PrismaService) {}

  findVisible(): Promise<CategoryOption[]> {
    return this.prisma.category.findMany({
      where: { isVisible: true },
      orderBy: { sortOrder: 'asc' },
      select: { id: true, name: true, icon: true },
    });
  }

  async existsVisible(id: string): Promise<boolean> {
    return (await this.prisma.category.count({ where: { id, isVisible: true } })) > 0;
  }
}
