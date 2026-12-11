import { Injectable } from '@nestjs/common';
import type { AreaOption, CategoryOption, JobTemplateOption } from '@can-nguoi/shared';
import { AreaRepository } from './area.repository';
import { CategoryRepository } from './category.repository';
import { TemplateRepository } from './template.repository';

@Injectable()
export class CatalogService {
  constructor(
    private readonly areas: AreaRepository,
    private readonly categories: CategoryRepository,
    private readonly templates: TemplateRepository,
  ) {}

  listAreas(): Promise<AreaOption[]> {
    return this.areas.findVisible();
  }

  listCategories(): Promise<CategoryOption[]> {
    return this.categories.findVisible();
  }

  listTemplates(): Promise<JobTemplateOption[]> {
    return this.templates.findVisible();
  }
}
