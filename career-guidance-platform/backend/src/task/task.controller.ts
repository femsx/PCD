import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { AuthUser, CurrentUser } from '../auth/current-user.decorator';
import { CreateTaskDto, UpdateTaskDto } from './dto/task.dto';
import { TaskService } from './task.service';

@Controller('tasks')
export class TaskController {
  constructor(private readonly taskService: TaskService) {}

  @Get()
  list(@CurrentUser() user: AuthUser) {
    return this.taskService.listTasks(user.uid);
  }

  @Post()
  create(@CurrentUser() user: AuthUser, @Body() dto: CreateTaskDto) {
    return this.taskService.createTask(user.uid, dto);
  }

  @Post('seed/:moduleId')
  seedModule(@CurrentUser() user: AuthUser, @Param('moduleId') moduleId: string) {
    return this.taskService.seedModuleTasks(user.uid, moduleId);
  }

  @Patch(':id')
  update(@CurrentUser() user: AuthUser, @Param('id') id: string, @Body() dto: UpdateTaskDto) {
    return this.taskService.updateTask(user.uid, id, dto);
  }

  @Delete(':id')
  remove(@CurrentUser() user: AuthUser, @Param('id') id: string) {
    return this.taskService.deleteTask(user.uid, id);
  }
}
