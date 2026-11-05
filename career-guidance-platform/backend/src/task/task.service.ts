import { Injectable, NotFoundException } from '@nestjs/common';
import { StoreService } from '../common/store.service';
import { CAREER_CURRICULUM_MODULES } from '../curriculum/curriculum.service';
import { CreateTaskDto, UpdateTaskDto } from './dto/task.dto';

export interface TaskDoc {
  title: string;
  description: string;
  status: 'todo' | 'in_progress' | 'done';
  horizon: 'Q1' | 'Q2' | 'Q3' | 'Q4' | 'Year2' | 'Year3';
  category: 'assessment' | 'roadmap' | 'workstyle' | 'skills';
  priority: 'high' | 'medium' | 'low';
  dueDate?: string;
}

@Injectable()
export class TaskService {
  private readonly COLLECTION = 'tasks';

  constructor(private readonly store: StoreService) {}

  async listTasks(userId: string) {
    const existing = await this.store.list<TaskDoc>(userId, this.COLLECTION);
    if (existing.length > 0) return existing;

    // Seed starter discovery & roadmap tasks on first visit
    const seeded = [];
    for (const mod of CAREER_CURRICULUM_MODULES) {
      const firstTask = mod.recommendedTasks[0];
      if (firstTask) {
        const created = await this.store.create<TaskDoc>(userId, this.COLLECTION, {
          title: firstTask.title,
          description: firstTask.description,
          status: mod.order === 1 ? 'in_progress' : 'todo',
          horizon: firstTask.horizon,
          category: firstTask.category,
          priority: firstTask.priority,
        });
        seeded.push(created);
      }
    }
    return seeded;
  }

  async createTask(userId: string, dto: CreateTaskDto) {
    const doc: TaskDoc = {
      title: dto.title,
      description: dto.description || '',
      status: dto.status || 'todo',
      horizon: dto.horizon || 'Q1',
      category: dto.category || 'assessment',
      priority: dto.priority || 'medium',
      dueDate: dto.dueDate,
    };
    return this.store.create<TaskDoc>(userId, this.COLLECTION, doc);
  }

  async seedModuleTasks(userId: string, moduleId: string) {
    const mod = CAREER_CURRICULUM_MODULES.find((m) => m.id === moduleId || m.slug === moduleId);
    if (!mod) throw new NotFoundException(`Module ${moduleId} not found`);

    const existing = await this.store.list<TaskDoc>(userId, this.COLLECTION);
    const existingTitles = new Set(existing.map((t) => t.data.title.toLowerCase()));

    const added = [];
    for (const t of mod.recommendedTasks) {
      if (!existingTitles.has(t.title.toLowerCase())) {
        const created = await this.store.create<TaskDoc>(userId, this.COLLECTION, {
          title: t.title,
          description: t.description,
          status: 'todo',
          horizon: t.horizon,
          category: t.category,
          priority: t.priority,
        });
        added.push(created);
      }
    }
    return { addedCount: added.length, tasks: await this.store.list<TaskDoc>(userId, this.COLLECTION) };
  }

  async updateTask(userId: string, id: string, dto: UpdateTaskDto) {
    const updated = await this.store.update<TaskDoc>(userId, this.COLLECTION, id, dto);
    if (!updated) throw new NotFoundException(`Task ${id} not found`);
    return updated;
  }

  async deleteTask(userId: string, id: string) {
    const ok = await this.store.remove(userId, this.COLLECTION, id);
    if (!ok) throw new NotFoundException(`Task ${id} not found`);
    return { deleted: true, id };
  }
}
