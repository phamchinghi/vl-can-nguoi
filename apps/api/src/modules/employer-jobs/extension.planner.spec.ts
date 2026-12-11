import { JobStatus } from '@can-nguoi/shared';
import { Clock } from '../../common/clock/clock';
import type { PostingGate } from '../job-posting/posting-gate.service';
import { ExtensionPlanner } from './extension.planner';
import type { EmployerJobRecord } from './employer-jobs.types';

const NOW = new Date(Date.UTC(2026, 11, 11, 5));
const WEEK = 7;

class FixedClock extends Clock {
  now(): Date {
    return NOW;
  }
}

const gate = {
  assertCanOpenAnother: async (): Promise<void> => undefined,
} as unknown as PostingGate;

function activeRecord(): EmployerJobRecord {
  return {
    id: 'job-1',
    ownerId: 'owner-1',
    status: JobStatus.Active,
    expiresAt: new Date(NOW.getTime() + 60 * 60 * 1000),
    firstActiveAt: NOW,
    content: { isUrgent: false } as EmployerJobRecord['content'],
  };
}

describe('ExtensionPlanner', () => {
  it('FN-21: gia hạn xóa dấu đã nhắc để được nhắc lại cho kỳ hạn mới', async () => {
    const planner = new ExtensionPlanner(gate, new FixedClock());
    const patch = await planner.plan(activeRecord(), WEEK);
    expect(patch.expiringReminderSentAt).toBeNull();
    expect(patch.status).toBe(JobStatus.Active);
  });
});
