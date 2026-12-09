import type { AreaOption } from '@can-nguoi/shared';

export const TEST_AREA: AreaOption = { id: 'area-1', name: 'Thị trấn Bình Đại' };

export class InMemoryAreaRepository {
  async findVisible(): Promise<AreaOption[]> {
    return [TEST_AREA];
  }

  async existsVisible(id: string): Promise<boolean> {
    return id === TEST_AREA.id;
  }
}
