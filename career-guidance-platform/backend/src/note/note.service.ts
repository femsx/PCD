import { Injectable, NotFoundException } from '@nestjs/common';
import { StoreService } from '../common/store.service';
import { CreateNoteDto, UpdateNoteDto } from './dto/note.dto';

export interface NoteDoc {
  title: string;
  content: string;
  noteType: 'discovery' | 'paralysis' | 'mentor_log' | 'learning_sprint' | 'general';
  moduleId?: string;
  tags: string[];
}

@Injectable()
export class NoteService {
  private readonly COLLECTION = 'notes';

  constructor(private readonly store: StoreService) {}

  async listNotes(userId: string) {
    const existing = await this.store.list<NoteDoc>(userId, this.COLLECTION);
    if (existing.length > 0) return existing;

    // Seed starter guided discovery templates on first load
    const starters: NoteDoc[] = [
      {
        title: 'Vocational Self-Discovery: Natural Wiring & Energy Map',
        noteType: 'discovery',
        moduleId: 'career-curr-1',
        tags: ['discovery', 'strengths', 'values'],
        content: `### My Natural Abilities, Interests & Values\n\n- **Activities that give me energy & flow:** \n- **Core cognitive strengths people notice in me:** \n- **Non-negotiable convictions & work values:** \n- **Top 2 career pathways I want to explore:** `,
      },
      {
        title: 'Practitioner & Mentor Discovery Conversation Log',
        noteType: 'mentor_log',
        moduleId: 'career-curr-1',
        tags: ['mentorship', 'discovery', 'sectors'],
        content: `### Practitioner / Mentor Conversation Notes\n\n- **Person & Sector:** \n- **Work Style (Corporate / Startup / Remote / Venture):** \n- **3 Insights on Day-to-Day Reality in This Field:**\n  1. \n  2. \n  3. \n- **Foundational Skills or Training Recommended:** \n- **My Next Discovery Action:** `,
      },
      {
        title: '4-Week Skill & Career Style Exploration Journal',
        noteType: 'learning_sprint',
        moduleId: 'career-curr-5',
        tags: ['skills', 'experiment', 'learning'],
        content: `### 30-Day Discovery & Skill Experiment\n\n- **Skill or Work Style Being Tested:** \n- **Weekly Learning & Practice Routine (70-20-10):** \n- **What Energized Me vs What Drained Me:** \n- **Clarity Gained for My 1-to-3 Year Direction:** `,
      },
    ];

    const created = [];
    for (const s of starters) {
      created.push(await this.store.create<NoteDoc>(userId, this.COLLECTION, s));
    }
    return created;
  }

  async createNote(userId: string, dto: CreateNoteDto) {
    const doc: NoteDoc = {
      title: dto.title,
      content: dto.content,
      noteType: (dto.noteType as any) || 'discovery',
      moduleId: dto.moduleId,
      tags: dto.tags || [],
    };
    return this.store.create<NoteDoc>(userId, this.COLLECTION, doc);
  }

  async updateNote(userId: string, id: string, dto: UpdateNoteDto) {
    const updated = await this.store.update<NoteDoc>(userId, this.COLLECTION, id, dto as any);
    if (!updated) throw new NotFoundException(`Note ${id} not found`);
    return updated;
  }

  async deleteNote(userId: string, id: string) {
    const ok = await this.store.remove(userId, this.COLLECTION, id);
    if (!ok) throw new NotFoundException(`Note ${id} not found`);
    return { deleted: true, id };
  }
}
