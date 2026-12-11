import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module';
import { SavedJobsController } from './saved-jobs.controller';
import { SavedJobsRepository } from './saved-jobs.repository';
import { SavedJobsService } from './saved-jobs.service';
import { SAVED_JOBS_STORE } from './saved-jobs.tokens';

@Module({
  imports: [AuthModule],
  controllers: [SavedJobsController],
  providers: [SavedJobsService, { provide: SAVED_JOBS_STORE, useClass: SavedJobsRepository }],
})
export class SavedJobsModule {}
