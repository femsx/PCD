import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { AuthUser, CurrentUser } from '../auth/current-user.decorator';
import { Public } from '../auth/public.decorator';
import { CreateSurveyDto } from './dto/create-survey.dto';
import { SurveyService } from './survey.service';

@Controller('survey')
export class SurveyController {
  constructor(private readonly surveyService: SurveyService) {}

  @Public()
  @Get('questions')
  getQuestions() {
    return this.surveyService.getQuestions();
  }

  @Post()
  async submitSurvey(@CurrentUser() user: AuthUser, @Body() createSurveyDto: CreateSurveyDto) {
    const targetUser = createSurveyDto.userId || user.uid;
    return this.surveyService.saveSurvey(targetUser, createSurveyDto);
  }

  @Get('me')
  async getMySurvey(@CurrentUser() user: AuthUser) {
    return this.surveyService.getLatestSurvey(user.uid);
  }

  @Get(':userId')
  async getSurvey(@Param('userId') userId: string) {
    return this.surveyService.getLatestSurvey(userId);
  }
}
