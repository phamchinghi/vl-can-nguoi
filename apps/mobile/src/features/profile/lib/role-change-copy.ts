import { ActiveJobsAction, MESSAGES, UserRole, formatMessage } from '@can-nguoi/shared';
import type { ChangeRoleInput, ProfileView } from '@can-nguoi/shared';

export interface RoleChoice {
  label: string;
  input: ChangeRoleInput;
}

export interface RoleChangeCopy {
  title: string;
  body: string;
  choices: RoleChoice[];
}

// Vai trò sẽ chuyển sang; quản trị viên không có nút đổi.
export function targetRole(current: UserRole): ChangeRoleInput['role'] {
  return current === UserRole.Employer ? UserRole.Seeker : UserRole.Employer;
}

export function switchLabel(current: UserRole): string {
  return current === UserRole.Employer
    ? MESSAGES.profile.switchToSeeker
    : MESSAGES.profile.switchToEmployer;
}

function activeJobsCopy(count: number): RoleChangeCopy {
  const role = UserRole.Seeker;
  return {
    title: MESSAGES.profile.switchSeekerTitle,
    body: formatMessage(MESSAGES.profile.activeJobsBody, { count }),
    choices: [
      {
        label: MESSAGES.profile.closeAllAndSwitch,
        input: { role, activeJobsAction: ActiveJobsAction.Close },
      },
      {
        label: MESSAGES.profile.keepAndSwitch,
        input: { role, activeJobsAction: ActiveJobsAction.Keep },
      },
    ],
  };
}

function plainCopy(role: ChangeRoleInput['role']): RoleChangeCopy {
  const isEmployer = role === UserRole.Employer;
  return {
    title: isEmployer ? MESSAGES.profile.switchEmployerTitle : MESSAGES.profile.switchSeekerTitle,
    body: isEmployer ? MESSAGES.profile.switchEmployerBody : MESSAGES.profile.switchSeekerBody,
    choices: [{ label: MESSAGES.common.confirm, input: { role } }],
  };
}

// FN-03 A2: người tuyển còn tin Đang tuyển thì hỏi đóng hay giữ tin.
export function buildRoleChangeCopy(profile: ProfileView): RoleChangeCopy {
  const role = targetRole(profile.role);
  const hasActiveJobs = profile.role === UserRole.Employer && profile.activeJobCount > 0;
  return hasActiveJobs ? activeJobsCopy(profile.activeJobCount) : plainCopy(role);
}
