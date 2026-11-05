import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { APP_GUARD } from '@nestjs/core';
import { StoreModule } from './common/store.module';
import { FirebaseAuthGuard } from './auth/firebase-auth.guard';
import { HealthController } from './health.controller';
import { SurveyModule } from './survey/survey.module';
import { RecommendationModule } from './recommendation/recommendation.module';
import { TaskModule } from './task/task.module';
import { NoteModule } from './note/note.module';
import { CurriculumModule } from './curriculum/curriculum.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, envFilePath: '.env' }),
    StoreModule,
    SurveyModule,
    RecommendationModule,
    TaskModule,
    NoteModule,
    CurriculumModule,
  ],
  controllers: [HealthController],
  providers: [{ provide: APP_GUARD, useClass: FirebaseAuthGuard }],
})
export class AppModule {}
