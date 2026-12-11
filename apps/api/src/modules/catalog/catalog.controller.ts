import { Controller, Get } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import type { AreaOption, CategoryOption, JobTemplateOption } from '@can-nguoi/shared';
import { CatalogService } from './catalog.service';

@ApiTags('catalog')
@Controller('catalog')
export class CatalogController {
  constructor(private readonly service: CatalogService) {}

  @Get('areas')
  listAreas(): Promise<AreaOption[]> {
    return this.service.listAreas();
  }

  @Get('categories')
  listCategories(): Promise<CategoryOption[]> {
    return this.service.listCategories();
  }

  @Get('templates')
  listTemplates(): Promise<JobTemplateOption[]> {
    return this.service.listTemplates();
  }
}
