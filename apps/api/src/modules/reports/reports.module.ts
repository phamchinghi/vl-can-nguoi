import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module';
import { ReportsController } from './reports.controller';
import { ReportsRepository } from './reports.repository';
import { ReportsService } from './reports.service';
import { REPORT_STORE } from './reports.tokens';

@Module({
  imports: [AuthModule],
  controllers: [ReportsController],
  providers: [ReportsService, { provide: REPORT_STORE, useClass: ReportsRepository }],
})
export class ReportsModule {}
