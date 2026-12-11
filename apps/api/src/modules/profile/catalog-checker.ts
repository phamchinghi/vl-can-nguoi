import { Injectable } from '@nestjs/common';
import { ErrorCode, FieldErrorCode } from '@can-nguoi/shared';
import { AppError } from '../../common/errors/app-error';
import { AreaRepository } from '../catalog/area.repository';
import { CategoryRepository } from '../catalog/category.repository';

export interface CatalogSelection {
  areaId: string;
  categories: string[];
  areas: string[];
}

type Exists = (id: string) => Promise<boolean>;

async function allExist(ids: string[], exists: Exists): Promise<boolean> {
  const results = await Promise.all(ids.map((id) => exists(id)));
  return results.every(Boolean);
}

function invalid(field: string): AppError {
  return new AppError(ErrorCode.ValidationFailed, {
    details: [{ field, code: FieldErrorCode.Required }],
  });
}

@Injectable()
export class CatalogChecker {
  constructor(
    private readonly areas: AreaRepository,
    private readonly categories: CategoryRepository,
  ) {}

  async assertValid(selection: CatalogSelection): Promise<void> {
    if (!(await this.areas.existsVisible(selection.areaId))) throw invalid('areaId');
    if (!(await allExist(selection.areas, this.hasArea))) throw invalid('interestAreaIds');
    if (!(await allExist(selection.categories, this.hasCategory))) {
      throw invalid('interestCategoryIds');
    }
  }

  private readonly hasArea: Exists = (id) => this.areas.existsVisible(id);

  private readonly hasCategory: Exists = (id) => this.categories.existsVisible(id);
}
