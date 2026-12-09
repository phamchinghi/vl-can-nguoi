import { Injectable } from '@nestjs/common';
import type { AreaOption } from '@can-nguoi/shared';
import { PrismaService } from '../../prisma/prisma.client';

@Injectable()
export class AreaRepository {
  constructor(private readonly prisma: PrismaService) {}

  findVisible(): Promise<AreaOption[]> {
    return this.prisma.area.findMany({
      where: { isVisible: true },
      orderBy: { sortOrder: 'asc' },
      select: { id: true, name: true },
    });
  }

  async existsVisible(id: string): Promise<boolean> {
    return (await this.prisma.area.count({ where: { id, isVisible: true } })) > 0;
  }
}
