// Đếm số lần đổi vai trò trong cửa sổ trượt (FN-03 A3).
export abstract class RoleChangeLog {
  abstract count(userId: string): Promise<number>;
  abstract record(userId: string, windowSeconds: number): Promise<void>;
}
