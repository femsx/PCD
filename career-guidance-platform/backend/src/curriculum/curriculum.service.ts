import { Injectable } from '@nestjs/common';
import { StoreService } from '../common/store.service';

export interface CurriculumTaskTemplate {
  title: string;
  description: string;
  horizon: 'Q1' | 'Q2' | 'Q3' | 'Q4' | 'Year2' | 'Year3';
  category: 'assessment' | 'roadmap' | 'workstyle' | 'skills';
  priority: 'high' | 'medium' | 'low';
}

export interface CurriculumModuleDef {
  id: string;
  order: number;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  outcomes: string[];
  frameworks: {
    name: string;
    summary: string;
    steps: string[];
  }[];
  reflectionPrompts: string[];
  recommendedTasks: CurriculumTaskTemplate[];
  resources: {
    title: string;
    type: 'template' | 'checklist' | 'guide' | 'tool';
    summary: string;
  }[];
}

export interface ModuleProgressDoc {
  moduleId: string;
  completedOutcomes: number[];
  completedSteps: string[];
  reflectionAnswers: Record<string, string>;
  status: 'not_started' | 'in_progress' | 'completed';
}

export const CAREER_CURRICULUM_MODULES: CurriculumModuleDef[] = [
  {
    id: 'career-curr-1',
    order: 1,
    slug: 'assessment-vocational-discovery',
    title: 'Career Assessment & Vocational Discovery',
    subtitle: 'Uncovering Natural Abilities, Interests & High-Alignment Roles',
    description:
      'Uncovering your natural abilities, vocational interests, and cognitive strengths through structured self-assessment. Learn how to demystify job markets and identify career paths where you are built to thrive.',
    outcomes: [
      'Evaluate your skills, strengths, and work values using structured career assessment tools.',
      'Explore viable industry sectors and map your personality to high-alignment roles.',
      'Overcome choice paralysis and narrow down your top target career pathways.',
    ],
    frameworks: [
      {
        name: 'Holland RIASEC + Core Values Triangulation',
        summary:
          'Combine what energizes you (Interests), what you do naturally well (Aptitudes), and what matters non-negotiably to your convictions (Work Values).',
        steps: [
          'Complete the 22-prompt Vocational & Work Values Assessment in the Survey tab.',
          'Review your top 3 RIASEC dimensions and top Core Work Values.',
          'Shortlist 3 target roles across 2 industries and filter out low-fit options using the 3-Circle Alignment Lab.',
        ],
      },
      {
        name: 'Anti-Paralysis 3-Path Funnel',
        summary:
          'Move from 20+ vague ideas to 1 Primary Discovery Track and 1 Exploratory Track.',
        steps: [
          'List candidate roles that spark genuine curiosity without external prestige pressure.',
          'Score each path (1-10) on Natural Energy, Cognitive Strengths, Values Alignment, and Real-World Need.',
          'Have two 20-minute discovery conversations with practitioners in your top 2 tracks.',
        ],
      },
    ],
    reflectionPrompts: [
      'What problems or activities do people naturally ask for your help with, and how do you feel while doing them?',
      'Which non-negotiable values or convictions must your vocation honor for you to thrive long-term?',
      'If fear of failure and prestige pressure were removed, which 2 career tracks would you explore first?',
    ],
    recommendedTasks: [
      {
        title: 'Complete the Vocational Discovery & RIASEC Assessment',
        description: 'Take the structured self-assessment to generate your Holland Code, values profile, and top career clusters.',
        horizon: 'Q1',
        category: 'assessment',
        priority: 'high',
      },
      {
        title: 'Demystify 3 High-Alignment Roles & Map Daily Realities',
        description: 'Research what practitioners actually do day-to-day in your top 3 matched roles.',
        horizon: 'Q1',
        category: 'assessment',
        priority: 'high',
      },
      {
        title: 'Conduct 2 Discovery Conversations with Industry Practitioners',
        description: 'Speak with 2 professionals 2-5 years ahead of you to learn what temperament thrives in their field.',
        horizon: 'Q1',
        category: 'assessment',
        priority: 'medium',
      },
    ],
    resources: [
      {
        title: 'RIASEC + Work Values Interactive Assessment',
        type: 'tool',
        summary: 'Built-in multi-dimensional career assessment that scores your interests, strengths, and work style.',
      },
      {
        title: 'Anti-Paralysis 3-Path Alignment Funnel',
        type: 'tool',
        summary: 'Compare candidate career paths across energy, strengths, values, and market need.',
      },
    ],
  },
  {
    id: 'career-curr-2',
    order: 2,
    slug: 'strategic-planning-career-roadmapping',
    title: 'Strategic Planning & Career Roadmapping',
    subtitle: 'Translating Raw Ambition into a 1-to-3 Year Blueprint',
    description:
      'Translating raw ambition into an actionable, step-by-step career blueprint. Learn how to set measurable career milestones, evaluate trade-offs, and map your educational and skill milestones effectively.',
    outcomes: [
      'Build a personalized 1-to-3 year career roadmap with concrete quarterly benchmarks.',
      'Identify critical certifications, apprenticeships, or specialized training required for entry.',
      'Develop a decision-making framework to evaluate internships and entry-level offers.',
    ],
    frameworks: [
      {
        name: 'Reverse-Engineered 1-to-3 Year Horizon Map',
        summary:
          'Start from your Year 3 target direction and work backward into Year 2 growth and Year 1 quarterly discovery milestones (Q1–Q4).',
        steps: [
          'Define your Year 3 North Star Direction (sector, problem domain, and level of mastery).',
          'Identify the foundational training, certifications, or apprenticeships needed for Year 1.',
          'Break Year 1 into Q1 (Discovery), Q2 (Foundational Training), Q3 (Hands-On Exploration), and Q4 (Review & Calibration).',
        ],
      },
      {
        name: 'Weighted Path & Opportunity Decision Matrix',
        summary:
          'Evaluate career paths, apprenticeships, and opportunities objectively across Learning Velocity, Mentorship Quality, Values Fit, and Work-Style Alignment.',
        steps: [
          'Score each path or apprenticeship from 1 to 10 across the 5 discovery pillars.',
          'Compare weighted totals and document trade-offs in your Discovery Journal.',
        ],
      },
    ],
    reflectionPrompts: [
      'Where do you want to be growing and contributing 36 months from today?',
      'Which foundational training, certification, or apprenticeship would give you the deepest clarity in the next 90 days?',
    ],
    recommendedTasks: [
      {
        title: 'Map Q1–Q4 Discovery Milestones on Your 1-to-3 Year Roadmap Board',
        description: 'Set concrete quarterly learning and exploration benchmarks for Year 1 and overarching goals for Years 2 and 3.',
        horizon: 'Q1',
        category: 'roadmap',
        priority: 'high',
      },
      {
        title: 'Identify Foundational Certifications, Study Tracks, or Apprenticeships',
        description: 'Select the best entry training or apprenticeship for your primary career pathway.',
        horizon: 'Q2',
        category: 'roadmap',
        priority: 'medium',
      },
    ],
    resources: [
      {
        title: '1-to-3 Year Quarterly Roadmap Planner',
        type: 'tool',
        summary: 'Interactive Kanban and Horizon timeline mapping Q1-Q4, Year 2, and Year 3 benchmarks.',
      },
      {
        title: 'Path & Opportunity Trade-Off Matrix',
        type: 'checklist',
        summary: 'Score competing paths on learning velocity, mentorship, values fit, and work-style alignment.',
      },
    ],
  },
  {
    id: 'career-curr-4',
    order: 3,
    slug: 'navigating-diverse-career-styles-paths',
    title: 'Navigating Diverse Career Styles & Paths',
    subtitle: 'Corporate, Startups, Freelancing, Global Remote, Public Sector & Ventures',
    description:
      'Broadening perspectives on modern work. Compare traditional corporate ladders, fast-paced startups, freelancing, remote international opportunities, public sector roles, and entrepreneurial ventures.',
    outcomes: [
      'Understand the realities, risks, and benefits of corporate, startup, and freelance work styles.',
      'Learn how to position yourself for global remote roles and cross-border opportunities.',
      'Explore side projects, internships, and apprenticeships to test career styles risk-free.',
    ],
    frameworks: [
      {
        name: '6-Path Work Environment Fit Matrix',
        summary:
          'Compare Corporate Ladders, High-Growth Startups, Independent Specialist, Global Remote Teams, Public/Impact Sector, and Entrepreneurship across Structure, Risk, Learning Breadth, and Autonomy.',
        steps: [
          'Score your personal tolerance for ambiguity, need for structured mentorship, and desire for autonomy.',
          'Choose a primary work environment for your next 18 months and a 30-day low-risk discovery experiment.',
        ],
      },
    ],
    reflectionPrompts: [
      'Do you thrive better in a structured environment with clear playbooks (corporate) or a high-ownership environment where you wear many hats (startup/independent)?',
      'What 30-day low-risk side project, shadowing sprint, or apprenticeship could you run to test a work style firsthand?',
    ],
    recommendedTasks: [
      {
        title: 'Complete the Career Style & Environment Fit Comparison',
        description: 'Evaluate Corporate, Startup, Freelance, Global Remote, Public Sector, and Venture paths against your temperament.',
        horizon: 'Q2',
        category: 'workstyle',
        priority: 'medium',
      },
      {
        title: 'Run a 30-Day Low-Risk Career Style Experiment',
        description: 'Test a work style through a small side project, shadowing sprint, or micro-apprenticeship.',
        horizon: 'Q3',
        category: 'workstyle',
        priority: 'medium',
      },
    ],
    resources: [
      {
        title: 'Corporate vs Startup vs Freelance vs Remote Matrix',
        type: 'guide',
        summary: 'Side-by-side breakdown of mentorship, autonomy, structure, and 30-day experiments.',
      },
    ],
  },
  {
    id: 'career-curr-5',
    order: 4,
    slug: 'skill-acquisition-future-proofing',
    title: 'Skill Acquisition & Future-Proofing',
    subtitle: 'Compounding Technical Fluency, Problem-Solving & Human Mastery',
    description:
      'Identifying and cultivating high-leverage technical and human skills that compound over time. Build digital fluency, critical problem-solving, and continuous learning habits that employers prize.',
    outcomes: [
      'Identify high-demand technical and transferrable skills in your chosen industry.',
      'Design a self-directed learning routine for tools, software, and emerging domain skills.',
      'Develop high-order communication, emotional intelligence, and collaborative instincts.',
    ],
    frameworks: [
      {
        name: 'T-Shaped Skill Stack & 70-20-10 Learning Routine',
        summary:
          'Combine 1 Deep Domain/Technical Skill Spike with Broad Transferable Meta-Skills (digital fluency, critical problem-solving, communication, emotional intelligence).',
        steps: [
          'Identify the #1 core domain skill that anchors your chosen career pathway.',
          'Pair it with 2 complementary human/digital meta-skills.',
          'Block 5 focused hours per week using the 70-20-10 rule (70% hands-on practice, 20% mentor feedback, 10% courses/books).',
        ],
      },
    ],
    reflectionPrompts: [
      'What is the single highest-leverage domain skill in your target field that you want to explore over the next 90 days?',
      'Which human skill (clear communication, emotional intelligence, collaborative problem-solving) will multiply your effectiveness most?',
    ],
    recommendedTasks: [
      {
        title: 'Define Your T-Shaped Skill Stack (1 Domain Spike + 2 Meta-Skills)',
        description: 'Document your target technical/domain spike and two compounding human skills in your roadmap.',
        horizon: 'Q2',
        category: 'skills',
        priority: 'high',
      },
      {
        title: 'Run a 4-Week 70-20-10 Self-Directed Skill Discovery Sprint',
        description: 'Practice one core domain tool or skill for 4 weeks and log weekly insights in your Notes.',
        horizon: 'Q3',
        category: 'skills',
        priority: 'high',
      },
    ],
    resources: [
      {
        title: 'Skill Fluency Tracker & T-Shaped Stack Builder',
        type: 'tool',
        summary: 'Rate your current fluency across domain and human skills and plan weekly learning sprints.',
      },
    ],
  },
];

@Injectable()
export class CurriculumService {
  private readonly COLLECTION = 'curriculum_progress';

  constructor(private readonly store: StoreService) {}

  getAllModules(): CurriculumModuleDef[] {
    return CAREER_CURRICULUM_MODULES;
  }

  getModuleById(idOrSlug: string): CurriculumModuleDef | undefined {
    return CAREER_CURRICULUM_MODULES.find((m) => m.id === idOrSlug || m.slug === idOrSlug);
  }

  async getUserProgress(userId: string) {
    const docs = await this.store.list<ModuleProgressDoc>(userId, this.COLLECTION);
    const progressMap: Record<string, ModuleProgressDoc> = {};
    for (const d of docs) {
      progressMap[d.data.moduleId] = d.data;
    }
    return CAREER_CURRICULUM_MODULES.map((mod) => ({
      ...mod,
      progress: progressMap[mod.id] || {
        moduleId: mod.id,
        completedOutcomes: [],
        completedSteps: [],
        reflectionAnswers: {},
        status: 'not_started',
      },
    }));
  }

  async updateModuleProgress(userId: string, moduleId: string, patch: Partial<ModuleProgressDoc>) {
    const docs = await this.store.list<ModuleProgressDoc>(userId, this.COLLECTION);
    const existing = docs.find((d) => d.data.moduleId === moduleId);
    const mod = this.getModuleById(moduleId);
    const totalOutcomes = mod?.outcomes.length || 3;

    const merged: ModuleProgressDoc = {
      moduleId,
      completedOutcomes: patch.completedOutcomes ?? existing?.data.completedOutcomes ?? [],
      completedSteps: patch.completedSteps ?? existing?.data.completedSteps ?? [],
      reflectionAnswers: {
        ...(existing?.data.reflectionAnswers || {}),
        ...(patch.reflectionAnswers || {}),
      },
      status: patch.status || existing?.data.status || 'not_started',
    };

    if (merged.completedOutcomes.length >= totalOutcomes) {
      merged.status = 'completed';
    } else if (
      merged.completedOutcomes.length > 0 ||
      merged.completedSteps.length > 0 ||
      Object.keys(merged.reflectionAnswers).length > 0
    ) {
      merged.status = 'in_progress';
    }

    if (existing) {
      return this.store.update<ModuleProgressDoc>(userId, this.COLLECTION, existing.id, merged);
    }
    return this.store.create<ModuleProgressDoc>(userId, this.COLLECTION, merged);
  }
}
