import { ModerationAction } from '@can-nguoi/shared';
import type { PrismaService } from '../../prisma/prisma.client';

const JOB_TARGET_TYPE = 'job';
const CONFIRMED_ACTIONS = [ModerationAction.Hide, ModerationAction.Delete];

async function loadConfirmedLogs(prisma: PrismaService, jobIds: string[]) {
  return prisma.moderationLog.findMany({
    where: {
      targetType: JOB_TARGET_TYPE,
      targetId: { in: jobIds },
      action: { in: CONFIRMED_ACTIONS },
      actorId: { not: null },
    },
    select: { targetId: true },
  });
}

// Vi phạm = tin của người đăng bị quản trị viên ẩn hoặc xóa (ẩn tự động không tính).
export async function countViolationsByOwner(
  prisma: PrismaService,
  ownerIds: readonly string[],
): Promise<Map<string, number>> {
  const jobs = await prisma.job.findMany({
    where: { ownerId: { in: [...ownerIds] } },
    select: { id: true, ownerId: true },
  });
  const logs = await loadConfirmedLogs(
    prisma,
    jobs.map((job) => job.id),
  );
  const ownerByJob = new Map(jobs.map((job) => [job.id, job.ownerId]));
  const totals = new Map<string, number>();
  for (const log of logs) {
    const ownerId = ownerByJob.get(log.targetId);
    if (ownerId) totals.set(ownerId, (totals.get(ownerId) ?? 0) + 1);
  }
  return totals;
}
