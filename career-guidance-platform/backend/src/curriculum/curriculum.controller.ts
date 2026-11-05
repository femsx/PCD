import { Body, Controller, Get, Param, Put } from '@nestjs/common';
import { CurrentUser, AuthUser } from '../auth/current-user.decorator';
import { Public } from '../auth/public.decorator';
import { CurriculumService, ModuleProgressDoc } from './curriculum.service';

@Controller('curriculum')
export class CurriculumController {
  constructor(private readonly curriculumService: CurriculumService) {}

  @Public()
  @Get('modules')
  listModules() {
    return this.curriculumService.getAllModules();
  }

  @Get('progress')
  getUserProgress(@CurrentUser() user: AuthUser) {
    return this.curriculumService.getUserProgress(user.uid);
  }

  @Put('progress/:moduleId')
  updateProgress(
    @CurrentUser() user: AuthUser,
    @Param('moduleId') moduleId: string,
    @Body() body: Partial<ModuleProgressDoc>,
  ) {
    return this.curriculumService.updateModuleProgress(user.uid, moduleId, body);
  }
}
