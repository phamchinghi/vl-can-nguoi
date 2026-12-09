// Dữ liệu thử cho môi trường dev: tin mẫu theo bản mẫu UI. KHÔNG chạy ở production.
import { Prisma, PrismaClient } from '@prisma/client';
import { JobShift, JobStatus, PayType, UserRole } from '@can-nguoi/shared';

const prisma = new PrismaClient();
const DAY_MS = 86_400_000;
const MINUTE_MS = 60_000;
const FILLER_COUNT = 22;
const DEMO_PASSWORD_FREE_TERMS = '1.0';

interface DemoJob {
  title: string;
  owner: string;
  phone: string;
  verified?: boolean;
  urgent?: boolean;
  category: string;
  area: string;
  shifts: JobShift[];
  payType: PayType;
  payFrom: number;
  payTo?: number;
  slots: number;
  minutesAgo: number;
  expiresInDays?: number;
  status?: JobStatus;
  description?: string;
  payNote?: string;
  workHours?: string;
  addressDetail?: string;
  zaloPhone?: string;
  facebookUrl?: string;
}

const JOBS: DemoJob[] = [
  {
    title: 'Cần 3 người thu hoạch tôm sáng mai',
    owner: 'Đầm tôm Út Hiền',
    phone: '0900000001',
    verified: true,
    urgent: true,
    category: 'Đầm tôm, nuôi trồng',
    area: 'Thị trấn Bình Đại',
    shifts: [JobShift.Morning],
    description:
      'Kéo lưới, lựa tôm, rửa và xếp vào thùng đá. Không cần kinh nghiệm, có người hướng dẫn. Mang ủng và áo mưa nếu có.',
    payNote: 'Bao cơm trưa, trả cuối ngày',
    workHours: '5:00–11:00',
    addressDetail: 'Ấp 3',
    zaloPhone: '0900000001',
    facebookUrl: 'https://www.facebook.com/dam.tom.ut.hien',
    payType: PayType.Daily,
    payFrom: 300000,
    slots: 3,
    minutesAgo: 15,
  },
  {
    title: 'Phục vụ đám cưới tối thứ Bảy',
    owner: 'Dịch vụ tiệc cưới Kim Ngân',
    phone: '0900000002',
    urgent: true,
    category: 'Sự kiện, tiệc cưới',
    area: 'Bình Thới',
    shifts: [JobShift.Evening],
    payType: PayType.Daily,
    payFrom: 200000,
    slots: 6,
    minutesAgo: 40,
  },
  {
    title: 'Phụ quán cà phê ca tối, ưu tiên bạn ở gần chợ Bình Đại, biết pha chế cơ bản',
    owner: 'Cà phê Gió Biển',
    phone: '0900000003',
    category: 'Phục vụ quán ăn, cà phê',
    area: 'Thị trấn Bình Đại',
    shifts: [JobShift.Evening],
    payType: PayType.Hourly,
    payFrom: 22000,
    payTo: 25000,
    slots: 1,
    minutesAgo: 120,
  },
  {
    title: 'Lột dừa khô theo khoán',
    owner: 'Vựa dừa Bảy Tâm',
    phone: '0900000004',
    category: 'Vườn dừa, làm vườn',
    area: 'Lộc Thuận',
    shifts: [JobShift.Flexible],
    payType: PayType.Piecework,
    payFrom: 1000,
    slots: 5,
    minutesAgo: 180,
  },
  {
    title: 'Phụ bếp, rửa chén nhà hàng hải sản cuối tuần',
    owner: 'Nhà hàng Hải Sản Cồn Chài',
    phone: '0900000005',
    verified: true,
    category: 'Phụ bếp, nấu ăn',
    area: 'Phú Long',
    shifts: [JobShift.Weekend],
    payType: PayType.Daily,
    payFrom: 250000,
    slots: 2,
    minutesAgo: 1500,
  },
  {
    title: 'Tin đã hết hạn (không được hiện)',
    owner: 'Quán Hết Hạn',
    phone: '0900000006',
    category: 'Khác',
    area: 'Bình Thới',
    shifts: [JobShift.AllDay],
    payType: PayType.Daily,
    payFrom: 180000,
    slots: 1,
    minutesAgo: 60,
    expiresInDays: -1,
  },
  {
    title: 'Tin bị ẩn (không được hiện)',
    owner: 'Quán Bị Ẩn',
    phone: '0900000007',
    category: 'Khác',
    area: 'Bình Thới',
    shifts: [JobShift.AllDay],
    payType: PayType.Daily,
    payFrom: 180000,
    slots: 1,
    minutesAgo: 30,
    status: JobStatus.Hidden,
  },
];

interface JobRefs {
  ownerId: string;
  categoryId: string;
  areaId: string;
}

async function upsertOwner(job: DemoJob, areaId: string): Promise<string> {
  const user = await prisma.user.upsert({
    where: { phone: job.phone },
    update: { displayName: job.owner, isVerified: job.verified ?? false },
    create: {
      phone: job.phone,
      displayName: job.owner,
      role: UserRole.Employer,
      areaId,
      isVerified: job.verified ?? false,
      termsAcceptedAt: new Date(),
      termsVersion: DEMO_PASSWORD_FREE_TERMS,
    },
  });
  return user.id;
}

function buildTexts(job: DemoJob) {
  const { description, payNote, workHours, addressDetail } = job;
  return { title: job.title, description, payNote, workHours, addressDetail };
}

function buildJobData(job: DemoJob, refs: JobRefs): Prisma.JobUncheckedCreateInput {
  const now = Date.now();
  return {
    ...buildTexts(job),
    ...refs,
    shifts: job.shifts,
    startDate: new Date(now),
    payType: job.payType,
    payFrom: job.payFrom,
    payTo: job.payTo,
    slots: job.slots,
    isUrgent: job.urgent ?? false,
    status: job.status ?? JobStatus.Active,
    refreshedAt: new Date(now - job.minutesAgo * MINUTE_MS),
    expiresAt: new Date(now + (job.expiresInDays ?? 7) * DAY_MS),
  };
}

function toContact(job: DemoJob) {
  return { phone: job.phone, zaloPhone: job.zaloPhone, facebookUrl: job.facebookUrl };
}

async function createJob(job: DemoJob): Promise<void> {
  const category = await prisma.category.findUniqueOrThrow({ where: { name: job.category } });
  const area = await prisma.area.findUniqueOrThrow({ where: { name: job.area } });
  const ownerId = await upsertOwner(job, area.id);
  const data = buildJobData(job, { ownerId, categoryId: category.id, areaId: area.id });
  await prisma.job.create({
    data: { ...data, contact: { create: { ...toContact(job), consentShown: true } } },
  });
}

function fillerJob(index: number): DemoJob {
  return {
    ...JOBS[2]!,
    title: `Tin thử số ${index + 1}`,
    phone: JOBS[2]!.phone,
    minutesAgo: 2000 + index * 10,
  };
}

async function main(): Promise<void> {
  await prisma.job.deleteMany({ where: { owner: { phone: { startsWith: '09000000' } } } });
  for (const job of JOBS) await createJob(job);
  for (let index = 0; index < FILLER_COUNT; index += 1) await createJob(fillerJob(index));
}

main().finally(() => prisma.$disconnect());
