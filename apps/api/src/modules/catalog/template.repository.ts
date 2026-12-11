import { Injectable } from '@nestjs/common';
import type { JobShift, JobTemplateOption, PayType } from '@can-nguoi/shared';
import { PrismaService } from '../../prisma/prisma.client';

const TEMPLATE_SELECT = {
  id: true,
  categoryId: true,
  name: true,
  hint: true,
  icon: true,
  title: true,
  description: true,
  defaultShifts: true,
  defaultPayType: true,
} as const;

interface TemplateRow {
  id: string;
  categoryId: string;
  name: string;
  hint: string;
  icon: string;
  title: string;
  description: string;
  defaultShifts: JobShift[];
  defaultPayType: PayType;
}

function toOption({ defaultShifts, defaultPayType, ...rest }: TemplateRow): JobTemplateOption {
  return { ...rest, shifts: defaultShifts, payType: defaultPayType };
}

@Injectable()
export class TemplateRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findVisible(): Promise<JobTemplateOption[]> {
    const rows = await this.prisma.jobTemplate.findMany({
      where: { isVisible: true, category: { isVisible: true } },
      orderBy: { sortOrder: 'asc' },
      select: TEMPLATE_SELECT,
    });
    return rows.map(toOption);
  }
}
