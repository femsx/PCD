import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { AuthUser, CurrentUser } from '../auth/current-user.decorator';
import { RecommendationService } from './recommendation.service';

@Controller('recommendations')
export class RecommendationController {
  constructor(private readonly recommendationService: RecommendationService) {}

  @Get()
  getMyRecommendations(@CurrentUser() user: AuthUser) {
    return this.recommendationService.getRecommendationsForUser(user.uid);
  }

  @Get(':userId')
  getForUser(@Param('userId') userId: string) {
    return this.recommendationService.getRecommendationsForUser(userId);
  }

  @Post('coach')
  askCoach(
    @CurrentUser() user: AuthUser,
    @Body() body: { mode?: 'discovery' | 'paralysis' | 'workstyle' | 'roadmap' | 'general'; input: string },
  ) {
    return this.recommendationService.coachUser(user.uid, {
      mode: body.mode || 'discovery',
      input: body.input || '',
    });
  }
}
