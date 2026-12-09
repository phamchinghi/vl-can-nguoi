import { Module } from '@nestjs/common';
import { AreaRepository } from './area.repository';
import { CatalogController } from './catalog.controller';
import { CatalogService } from './catalog.service';

@Module({
  controllers: [CatalogController],
  providers: [CatalogService, AreaRepository],
  exports: [AreaRepository],
})
export class CatalogModule {}
