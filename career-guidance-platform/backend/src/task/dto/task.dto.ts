import { IsIn, IsOptional, IsString } from 'class-validator';

export class CreateTaskDto {
  @IsString()
  title!: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsIn(['todo', 'in_progress', 'done'])
  status?: 'todo' | 'in_progress' | 'done';

  @IsOptional()
  @IsIn(['Q1', 'Q2', 'Q3', 'Q4', 'Year2', 'Year3'])
  horizon?: 'Q1' | 'Q2' | 'Q3' | 'Q4' | 'Year2' | 'Year3';

  @IsOptional()
  @IsIn(['assessment', 'roadmap', 'workstyle', 'skills'])
  category?: 'assessment' | 'roadmap' | 'workstyle' | 'skills';

  @IsOptional()
  @IsIn(['high', 'medium', 'low'])
  priority?: 'high' | 'medium' | 'low';

  @IsOptional()
  @IsString()
  dueDate?: string;
}

export class UpdateTaskDto {
  @IsOptional()
  @IsString()
  title?: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsIn(['todo', 'in_progress', 'done'])
  status?: 'todo' | 'in_progress' | 'done';

  @IsOptional()
  @IsIn(['Q1', 'Q2', 'Q3', 'Q4', 'Year2', 'Year3'])
  horizon?: 'Q1' | 'Q2' | 'Q3' | 'Q4' | 'Year2' | 'Year3';

  @IsOptional()
  @IsIn(['assessment', 'roadmap', 'workstyle', 'skills'])
  category?: 'assessment' | 'roadmap' | 'workstyle' | 'skills';

  @IsOptional()
  @IsIn(['high', 'medium', 'low'])
  priority?: 'high' | 'medium' | 'low';

  @IsOptional()
  @IsString()
  dueDate?: string;
}
