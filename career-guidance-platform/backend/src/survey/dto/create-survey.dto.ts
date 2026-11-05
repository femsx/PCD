import { IsObject, IsOptional, IsString } from 'class-validator';

export class CreateSurveyDto {
  @IsOptional()
  @IsString()
  userId?: string;

  @IsOptional()
  @IsString()
  surveyType?: string;

  @IsObject()
  answers!: Record<string, any>;
}
