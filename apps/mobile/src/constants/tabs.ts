import { UserRole } from '@can-nguoi/shared';

export const TabName = {
  Home: 'index',
  Saved: 'saved',
  Post: 'post',
  Account: 'account',
  Moderation: 'moderation',
} as const;
export type TabName = (typeof TabName)[keyof typeof TabName];

export const TAB_ORDER: readonly TabName[] = [
  TabName.Home,
  TabName.Saved,
  TabName.Post,
  TabName.Moderation,
  TabName.Account,
];

// Chỉ người tuyển thấy tab Đăng tin (design: thanh tab theo vai trò).
export const TABS_BY_ROLE: Record<UserRole, readonly TabName[]> = {
  [UserRole.Employer]: [TabName.Home, TabName.Saved, TabName.Post, TabName.Account],
  [UserRole.Seeker]: [TabName.Home, TabName.Saved, TabName.Account],
  [UserRole.Admin]: [TabName.Home, TabName.Moderation, TabName.Account],
};
