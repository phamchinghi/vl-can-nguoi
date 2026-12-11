import { JobStatus, OwnerReminderKind } from '@can-nguoi/shared';
import { Clock } from '../../common/clock/clock';
import { JobExpiryService } from './job-expiry.service';
import { JobReminderService } from './job-reminder.service';
import { InMemoryJobExpiryStore, type FakeJob } from './testing/in-memory-job-expiry.store';
import { RecordingOwnerNotifier } from './testing/recording-owner-notifier';

const HOUR = 60 * 60 * 1000;
const DAY = 24 * HOUR;
const NOON = new Date(Date.UTC(2026, 11, 11, 5));
const NIGHT = new Date(Date.UTC(2026, 11, 11, 15));

class FixedClock extends Clock {
  constructor(private readonly at: Date) {
    super();
  }
  now(): Date {
    return this.at;
  }
}

function job(id: string, patch: Partial<FakeJob> = {}): FakeJob {
  return {
    id,
    ownerId: 'owner-1',
    title: `Tin ${id}`,
    status: JobStatus.Active,
    isUrgent: false,
    expiresAt: new Date(NOON.getTime() + 7 * DAY),
    firstActiveAt: NOON,
    expiringReminderSentAt: null,
    askedIfFilledAt: null,
    ...patch,
  };
}

function setup(now: Date, isDelivered = true) {
  const store = new InMemoryJobExpiryStore();
  const notifier = new RecordingOwnerNotifier(isDelivered);
  const clock = new FixedClock(now);
  const reminders = new JobReminderService(store, notifier, clock);
  return { store, notifier, service: new JobExpiryService(store, reminders, clock) };
}

describe('JobExpiryService (FN-21)', () => {
  it('AC-01: tin hết hạn 10:00 chuyển Hết hạn ở lượt quét 10:15', async () => {
    const tenAm = new Date(Date.UTC(2026, 11, 11, 3));
    const { store, service } = setup(new Date(tenAm.getTime() + 15 * 60 * 1000));
    store.seed(job('a', { expiresAt: tenAm }));
    await service.sweep();
    expect(store.get('a').status).toBe(JobStatus.Expired);
  });

  it('không đụng tin chưa tới hạn hoặc không ở trạng thái Đang tuyển', async () => {
    const { store, service } = setup(NOON);
    store.seed(job('later'));
    store.seed(
      job('filled', { status: JobStatus.Filled, expiresAt: new Date(NOON.getTime() - HOUR) }),
    );
    await service.sweep();
    expect(store.get('later').status).toBe(JobStatus.Active);
    expect(store.get('filled').status).toBe(JobStatus.Filled);
  });

  it('nhắc tin sắp hết hạn trong 24 giờ, đúng một lần', async () => {
    const { store, notifier, service } = setup(NOON);
    store.seed(job('soon', { expiresAt: new Date(NOON.getTime() + 20 * HOUR) }));
    await service.sweep();
    await service.sweep();
    const sent = notifier.sent.filter((r) => r.kind === OwnerReminderKind.ExpiringSoon);
    expect(sent).toHaveLength(1);
    expect(sent[0]?.id).toBe('soon');
  });

  it('không nhắc tin còn hạn hơn 24 giờ', async () => {
    const { store, notifier, service } = setup(NOON);
    store.seed(job('far', { expiresAt: new Date(NOON.getTime() + 30 * HOUR) }));
    await service.sweep();
    expect(notifier.sent).toHaveLength(0);
  });

  it('hỏi đã tuyển được người chưa với tin Đang tuyển quá 3 ngày, đúng một lần', async () => {
    const { store, notifier, service } = setup(NOON);
    store.seed(job('old', { firstActiveAt: new Date(NOON.getTime() - 4 * DAY) }));
    await service.sweep();
    await service.sweep();
    expect(notifier.sent.map((r) => r.kind)).toEqual([OwnerReminderKind.AskIfFilled]);
  });

  it('không hỏi với tin gấp hoặc tin chưa quá 3 ngày', async () => {
    const { store, notifier, service } = setup(NOON);
    store.seed(
      job('urgent', { isUrgent: true, firstActiveAt: new Date(NOON.getTime() - 5 * DAY) }),
    );
    store.seed(job('fresh', { firstActiveAt: new Date(NOON.getTime() - 2 * DAY) }));
    await service.sweep();
    expect(notifier.sent).toHaveLength(0);
  });

  it('giờ yên lặng: vẫn cho hết hạn nhưng không gửi nhắc', async () => {
    const { store, notifier, service } = setup(NIGHT);
    store.seed(job('gone', { expiresAt: new Date(NIGHT.getTime() - HOUR) }));
    store.seed(job('soon', { expiresAt: new Date(NIGHT.getTime() + 5 * HOUR) }));
    await service.sweep();
    expect(store.get('gone').status).toBe(JobStatus.Expired);
    expect(notifier.sent).toHaveLength(0);
  });

  it('chưa gửi được thì không đánh dấu đã nhắc', async () => {
    const { store, service } = setup(NOON, false);
    store.seed(job('soon', { expiresAt: new Date(NOON.getTime() + 5 * HOUR) }));
    await service.sweep();
    expect(store.get('soon').expiringReminderSentAt).toBeNull();
  });

  it('tin đã nhắc rồi được nhắc lại khi dấu nhắc bị xóa (gia hạn)', async () => {
    const { store, notifier, service } = setup(NOON);
    store.seed(job('soon', { expiresAt: new Date(NOON.getTime() + 5 * HOUR) }));
    await service.sweep();
    store.get('soon').expiringReminderSentAt = null;
    await service.sweep();
    const sent = notifier.sent.filter((r) => r.kind === OwnerReminderKind.ExpiringSoon);
    expect(sent).toHaveLength(2);
  });
});
