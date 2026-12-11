import { Module } from '@nestjs/common';
import { AreaRepository } from './area.repository';
import { CategoryRepository } from './category.repository';
import { TemplateRepository } from './template.repository';
import { CatalogController } from './catalog.controller';
import { CatalogService } from './catalog.service';

@Module({
  controllers: [CatalogController],
  providers: [CatalogService, AreaRepository, CategoryRepository, TemplateRepository],
  exports: [AreaRepository, CategoryRepository],
})
export class CatalogModule {}
