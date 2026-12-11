import {
  ActiveJobsAction,
  MESSAGES,
  UserRole,
  formatMessage,
  type ProfileView,
} from '@can-nguoi/shared';
import { buildRoleChangeCopy, switchLabel } from './role-change-copy';

const BASE: ProfileView = {
  phone: '0912345678',
  displayName: 'Quán',
  role: UserRole.Employer,
  areaId: 'a',
  zaloPhone: null,
  facebookUrl: null,
  interestCategoryIds: [],
  interestAreaIds: [],
  activeJobCount: 0,
};

describe('buildRoleChangeCopy', () => {
  it('asks to close or keep when an employer has active jobs (A2)', () => {
    const copy = buildRoleChangeCopy({ ...BASE, activeJobCount: 2 });
    expect(copy.body).toBe(formatMessage(MESSAGES.profile.activeJobsBody, { count: 2 }));
    expect(copy.choices.map((choice) => choice.input.activeJobsAction)).toEqual([
      ActiveJobsAction.Close,
      ActiveJobsAction.Keep,
    ]);
  });

  it('uses a single confirm when there are no active jobs', () => {
    const copy = buildRoleChangeCopy(BASE);
    expect(copy.choices).toHaveLength(1);
    expect(copy.choices[0]?.input.role).toBe(UserRole.Seeker);
  });

  it('a seeker switches to employer without the jobs question', () => {
    const copy = buildRoleChangeCopy({ ...BASE, role: UserRole.Seeker });
    expect(copy.title).toBe(MESSAGES.profile.switchEmployerTitle);
    expect(switchLabel(UserRole.Seeker)).toBe(MESSAGES.profile.switchToEmployer);
  });
});
