import { PrismaClient } from '@prisma/client';
import { UserRole } from '@can-nguoi/shared';
import { AREAS, CATEGORIES, SUSPICIOUS_KEYWORDS, TEMPLATES } from './data';

const prisma = new PrismaClient();

async function seedCategories(): Promise<void> {
  for (const [index, item] of CATEGORIES.entries()) {
    await prisma.category.upsert({
      where: { name: item.name },
      update: {},
      create: { ...item, sortOrder: index },
    });
  }
}

async function seedAreas(): Promise<void> {
  for (const [index, name] of AREAS.entries()) {
    await prisma.area.upsert({ where: { name }, update: {}, create: { name, sortOrder: index } });
  }
}

async function seedTemplates(): Promise<void> {
  if ((await prisma.jobTemplate.count()) > 0) return;
  for (const [index, item] of TEMPLATES.entries()) {
    const category = await prisma.category.findUniqueOrThrow({ where: { name: item.category } });
    await prisma.jobTemplate.create({
      data: {
        categoryId: category.id,
        name: item.name,
        hint: item.hint,
        icon: item.icon,
        title: item.title,
        description: item.description,
        defaultShifts: [...item.shifts],
        defaultPayType: item.payType,
        sortOrder: index,
      },
    });
  }
}

async function seedKeywords(): Promise<void> {
  for (const keyword of SUSPICIOUS_KEYWORDS) {
    await prisma.suspiciousKeyword.upsert({ where: { keyword }, update: {}, create: { keyword } });
  }
}

async function seedAdmin(): Promise<void> {
  const phone = process.env.SEED_ADMIN_PHONE;
  if (!phone) return;
  await prisma.user.upsert({
    where: { phone },
    update: { role: UserRole.Admin },
    create: {
      phone,
      displayName: process.env.SEED_ADMIN_NAME ?? 'Quản trị viên',
      role: UserRole.Admin,
      termsAcceptedAt: new Date(),
      termsVersion: '1.0',
    },
  });
}

async function main(): Promise<void> {
  await seedCategories();
  await seedAreas();
  await seedTemplates();
  await seedKeywords();
  await seedAdmin();
}

main().finally(() => prisma.$disconnect());
