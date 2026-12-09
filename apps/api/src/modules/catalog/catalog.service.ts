import { Injectable } from '@nestjs/common';
import type { AreaOption } from '@can-nguoi/shared';
import { AreaRepository } from './area.repository';

@Injectable()
export class CatalogService {
  constructor(private readonly areas: AreaRepository) {}

  listAreas(): Promise<AreaOption[]> {
    return this.areas.findVisible();
  }
}
