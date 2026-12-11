import { Injectable } from '@nestjs/common';
import { AreaRepository } from '../catalog/area.repository';
import { CategoryRepository } from '../catalog/category.repository';
import type { PostingCatalog } from './job-posting.types';

@Injectable()
export class CatalogPostingLookup implements PostingCatalog {
  constructor(
    private readonly categories: CategoryRepository,
    private readonly areas: AreaRepository,
  ) {}

  isCategoryVisible(id: string): Promise<boolean> {
    return this.categories.existsVisible(id);
  }

  isAreaVisible(id: string): Promise<boolean> {
    return this.areas.existsVisible(id);
  }
}
