import { IsArray, IsIn, IsOptional, IsString } from 'class-validator';

export class CreateNoteDto {
  @IsString()
  title!: string;

  @IsString()
  content!: string;

  @IsOptional()
  @IsIn(['discovery', 'paralysis', 'mentor_log', 'learning_sprint', 'general'])
  noteType?: 'discovery' | 'paralysis' | 'mentor_log' | 'learning_sprint' | 'general';

  @IsOptional()
  @IsString()
  moduleId?: string;

  @IsOptional()
  @IsArray()
  tags?: string[];
}

export class UpdateNoteDto {
  @IsOptional()
  @IsString()
  title?: string;

  @IsOptional()
  @IsString()
  content?: string;

  @IsOptional()
  @IsIn(['discovery', 'paralysis', 'mentor_log', 'learning_sprint', 'general'])
  noteType?: 'discovery' | 'paralysis' | 'mentor_log' | 'learning_sprint' | 'general';

  @IsOptional()
  @IsString()
  moduleId?: string;

  @IsOptional()
  @IsArray()
  tags?: string[];
}
