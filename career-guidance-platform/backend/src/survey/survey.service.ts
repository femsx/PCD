import { Injectable } from '@nestjs/common';
import { StoreService } from '../common/store.service';
import { CreateSurveyDto } from './dto/create-survey.dto';

export interface SurveyQuestion {
  id: string;
  section: 'riasec' | 'strengths' | 'values' | 'workstyle';
  dimension: string;
  prompt: string;
  type: 'likert5' | 'choice';
  options?: { value: string; label: string }[];
}

export interface CareerPathwayMatch {
  id: string;
  title: string;
  sector: string;
  alignmentScore: number;
  riasecCodes: string[];
  summary: string;
  coreSkills: string[];
  certifications: string[];
  entryRoles: string[];
  workStyles: string[];
  year1Focus: string;
  year3Milestone: string;
}

export interface ComputedAssessmentProfile {
  hollandCode: string;
  riasecScores: Record<'R' | 'I' | 'A' | 'S' | 'E' | 'C', number>;
  topValues: string[];
  topStrengths: string[];
  workStyleScores: Record<string, number>;
  recommendedPathways: CareerPathwayMatch[];
  completedAt: string;
}

export interface SurveySubmissionDoc {
  surveyType: string;
  answers: Record<string, any>;
  profile: ComputedAssessmentProfile;
}

export const VOCATIONAL_SURVEY_QUESTIONS: SurveyQuestion[] = [
  // RIASEC (12 questions - 2 per dimension, rated 1 to 5)
  {
    id: 'r1',
    section: 'riasec',
    dimension: 'R',
    prompt: 'I enjoy building, troubleshooting, or working hands-on with hardware, systems, or physical/technical tools.',
    type: 'likert5',
  },
  {
    id: 'r2',
    section: 'riasec',
    dimension: 'R',
    prompt: 'I prefer practical, tangible results where I can see how something works in the real world.',
    type: 'likert5',
  },
  {
    id: 'i1',
    section: 'riasec',
    dimension: 'I',
    prompt: 'I love digging into complex data, researching root causes, and solving analytical or scientific puzzles.',
    type: 'likert5',
  },
  {
    id: 'i2',
    section: 'riasec',
    dimension: 'I',
    prompt: 'I naturally question assumptions and enjoy synthesizing deep insights from information.',
    type: 'likert5',
  },
  {
    id: 'a1',
    section: 'riasec',
    dimension: 'A',
    prompt: 'I thrive when designing interfaces, crafting compelling stories, producing media, or imagining original concepts.',
    type: 'likert5',
  },
  {
    id: 'a2',
    section: 'riasec',
    dimension: 'A',
    prompt: 'I value creative expression, visual or verbal elegance, and bringing fresh ideas to life.',
    type: 'likert5',
  },
  {
    id: 's1',
    section: 'riasec',
    dimension: 'S',
    prompt: 'I feel deeply energized when coaching, teaching, counseling, or helping people unlock their potential.',
    type: 'likert5',
  },
  {
    id: 's2',
    section: 'riasec',
    dimension: 'S',
    prompt: 'Colleagues and friends frequently come to me for empathy, mediation, and clear communication.',
    type: 'likert5',
  },
  {
    id: 'e1',
    section: 'riasec',
    dimension: 'E',
    prompt: 'I enjoy leading initiatives, pitching ideas, negotiating outcomes, and rallying teams toward an ambitious goal.',
    type: 'likert5',
  },
  {
    id: 'e2',
    section: 'riasec',
    dimension: 'E',
    prompt: 'I am drawn to strategy, business growth, entrepreneurship, and influencing key decisions.',
    type: 'likert5',
  },
  {
    id: 'c1',
    section: 'riasec',
    dimension: 'C',
    prompt: 'I excel at creating order out of chaos—designing workflows, financial models, quality systems, and reliable processes.',
    type: 'likert5',
  },
  {
    id: 'c2',
    section: 'riasec',
    dimension: 'C',
    prompt: 'People can count on me for precision, operational dependability, and structured execution.',
    type: 'likert5',
  },
  // Work Values (4 questions)
  {
    id: 'v_purpose',
    section: 'values',
    dimension: 'Purpose & Ethical Impact',
    prompt: 'My work must directly contribute to human flourishing, ethical stewardship, or positive societal change.',
    type: 'likert5',
  },
  {
    id: 'v_mastery',
    section: 'values',
    dimension: 'Technical Mastery & Continuous Learning',
    prompt: 'I want a career where I am constantly learning cutting-edge skills and solving hard problems.',
    type: 'likert5',
  },
  {
    id: 'v_autonomy',
    section: 'values',
    dimension: 'Autonomy & Flexibility',
    prompt: 'Having control over my schedule, location, and how I execute my work is essential to me.',
    type: 'likert5',
  },
  {
    id: 'v_leadership',
    section: 'values',
    dimension: 'Leadership & High Earning Potential',
    prompt: 'I am highly motivated by rapid advancement, executive leadership, and strong financial rewards.',
    type: 'likert5',
  },
  // Work Styles (6 questions)
  {
    id: 'ws_corporate',
    section: 'workstyle',
    dimension: 'Corporate Ladder',
    prompt: 'I value structured graduate programs, established brand credentials, clear promotion tracks, and formal mentorship.',
    type: 'likert5',
  },
  {
    id: 'ws_startup',
    section: 'workstyle',
    dimension: 'High-Growth Startup',
    prompt: 'I thrive in fast-moving environments where I wear multiple hats and build products from 0 to 1.',
    type: 'likert5',
  },
  {
    id: 'ws_freelance',
    section: 'workstyle',
    dimension: 'Independent Freelancing / Consulting',
    prompt: 'I enjoy managing my own clients, pricing my specialized skills, and working on diverse projects.',
    type: 'likert5',
  },
  {
    id: 'ws_remote',
    section: 'workstyle',
    dimension: 'Global Remote Role',
    prompt: 'I want to collaborate asynchronously with international teams while working remotely from anywhere.',
    type: 'likert5',
  },
  {
    id: 'ws_public',
    section: 'workstyle',
    dimension: 'Public Sector / Policy / NGO',
    prompt: 'I am drawn to policy, governance, education, or development institutions that shape systemic outcomes.',
    type: 'likert5',
  },
  {
    id: 'ws_venture',
    section: 'workstyle',
    dimension: 'Entrepreneurial Venture',
    prompt: 'I aspire to launch and scale my own company, product, or social enterprise.',
    type: 'likert5',
  },
];

export const CAREER_PATHWAY_CATALOG: Omit<CareerPathwayMatch, 'alignmentScore'>[] = [
  {
    id: 'path-software-ai',
    title: 'Software Engineering & AI Systems',
    sector: 'Technology & Engineering',
    riasecCodes: ['I', 'R', 'C'],
    summary:
      'Design, build, and scale full-stack applications, cloud infrastructure, or AI-powered software products that solve high-leverage problems.',
    coreSkills: ['TypeScript / Python', 'System Design & APIs', 'Cloud & Databases (SQL)', 'AI/LLM Integration', 'Git & Agile Delivery'],
    certifications: ['AWS Certified Developer / Solutions Architect', 'CS50 / Software Engineering Foundations', 'Google Cloud Digital / ML Engineer'],
    entryRoles: ['Junior Software Engineer', 'Backend / Platform Developer', 'AI Application Engineer'],
    workStyles: ['Global Remote Role', 'High-Growth Startup', 'Corporate Ladder'],
    year1Focus: 'Master 1 core programming stack, complete foundational technical training, and explore an engineering apprenticeship or junior role.',
    year3Milestone: 'Mid-level / Senior Product Engineer leading feature architecture for global or high-growth teams.',
  },
  {
    id: 'path-product-management',
    title: 'Product Management & Digital Strategy',
    sector: 'Technology & Business',
    riasecCodes: ['E', 'I', 'A'],
    summary:
      'Sit at the intersection of user needs, business strategy, and engineering execution to define product roadmaps and launch impactful solutions.',
    coreSkills: ['User Discovery & Research', 'Product Roadmapping & Prioritization', 'Data Analytics (SQL / PostHog)', 'Cross-Functional Leadership', 'UX Wireframing'],
    certifications: ['Product School / Pragmatic Institute', 'Scrum Product Owner (PSPO)', 'Google Data Analytics / Amplitude Badge'],
    entryRoles: ['Associate Product Manager (APM)', 'Product Business Analyst', 'Growth & Operations Associate'],
    workStyles: ['High-Growth Startup', 'Corporate Ladder', 'Global Remote Role'],
    year1Focus: 'Publish 3 product teardown case studies, build and launch 1 live micro-product, and secure an APM or Product Analyst role.',
    year3Milestone: 'Product Manager owning a core revenue or engagement metric across a multidisciplinary squad.',
  },
  {
    id: 'path-data-finance',
    title: 'Data Science, Financial Analysis & Investment Strategy',
    sector: 'Finance, Consulting & Analytics',
    riasecCodes: ['I', 'C', 'E'],
    summary:
      'Transform complex financial, market, and operational data into strategic investment decisions, predictive models, and executive insights.',
    coreSkills: ['Financial Modeling & Valuation', 'SQL, Python & BI Dashboards', 'Statistical & Market Analysis', 'Executive Presentation', 'Risk Assessment'],
    certifications: ['CFA Level I / FMVA (Corporate Finance Institute)', 'Microsoft Power BI / Tableau Data Analyst', 'Google Advanced Data Analytics'],
    entryRoles: ['Investment / Financial Analyst', 'Business Intelligence Analyst', 'Strategy & Operations Consultant'],
    workStyles: ['Corporate Ladder', 'Global Remote Role', 'Independent Freelancing / Consulting'],
    year1Focus: 'Build 3 end-to-end financial models or interactive BI dashboards, pass CFA Level I or FMVA, and complete a corporate finance/analytics internship.',
    year3Milestone: 'Senior Analyst or Associate driving capital allocation, M&A/strategy insights, or enterprise data strategy.',
  },
  {
    id: 'path-ux-brand-creative',
    title: 'UX/UI Product Design & Brand Storytelling',
    sector: 'Design, Media & Creative Tech',
    riasecCodes: ['A', 'I', 'S'],
    summary:
      'Craft intuitive digital experiences, design systems, and resonant brand narratives that make complex products delightful and accessible.',
    coreSkills: ['Figma & Design Systems', 'User Research & Usability Testing', 'Interaction & Visual Design', 'Brand Strategy & Copywriting', 'Prototyping'],
    certifications: ['Google UX Design Professional Certificate', 'Nielsen Norman Group (NN/g) UX Primer', 'Human-Centered Design Foundations'],
    entryRoles: ['Product Designer (UX/UI)', 'Brand & Communications Designer', 'Design Technologist'],
    workStyles: ['Global Remote Role', 'Independent Freelancing / Consulting', 'High-Growth Startup'],
    year1Focus: 'Master user research and interaction design fundamentals and complete a hands-on design apprenticeship.',
    year3Milestone: 'Lead Product Designer or Independent Creative Director serving global tech and impact brands.',
  },
  {
    id: 'path-people-counseling-policy',
    title: 'Talent Development, Organizational Leadership & Impact Policy',
    sector: 'Education, HR, Advisory & Public Impact',
    riasecCodes: ['S', 'E', 'A'],
    summary:
      'Develop human capital, design learning programs, advise leaders on organizational culture, or shape public and social impact initiatives.',
    coreSkills: ['Coaching & Facilitation', 'Program Design & Evaluation', 'Stakeholder Alignment', 'Organizational Psychology', 'Policy & Impact Writing'],
    certifications: ['SHRM-CP / CIPD Foundation', 'ICF Coaching / Career Counseling Credential', 'PMP / CAPM Project Management'],
    entryRoles: ['People & Talent Partner', 'Program & Impact Coordinator', 'Learning & Development Specialist'],
    workStyles: ['Public Sector / Policy / NGO', 'Corporate Ladder', 'Entrepreneurial Venture'],
    year1Focus: 'Facilitate workshops or mentorship cohorts, earn a project/talent certification, and document measurable program outcomes.',
    year3Milestone: 'Program Director, People Partner, or Impact Strategist leading regional or global talent initiatives.',
  },
  {
    id: 'path-operations-venture',
    title: 'Operations, Supply Chain & Venture Building',
    sector: 'Operations, Commerce & Entrepreneurship',
    riasecCodes: ['E', 'C', 'R'],
    summary:
      'Architect scalable business operations, logistics, revenue systems, and commercial ventures that turn ambitious visions into sustainable enterprises.',
    coreSkills: ['Process Optimization & Automation', 'Project & Vendor Management', 'Sales & Unit Economics', 'CRM & No-Code Workflows', 'Team Leadership'],
    certifications: ['Lean Six Sigma Green Belt', 'CAPM / PMP Project Management', 'HubSpot Revenue Operations'],
    entryRoles: ['Business Operations Associate', 'Founder’s Associate / Chief of Staff Track', 'Project & Delivery Coordinator'],
    workStyles: ['Entrepreneurial Venture', 'High-Growth Startup', 'Corporate Ladder'],
    year1Focus: 'Lead operations for a high-growth initiative or venture, automate key workflows, and prove measurable revenue or efficiency gains.',
    year3Milestone: 'Head of Operations, Venture Builder, or Founder scaling a profitable business unit.',
  },
];

@Injectable()
export class SurveyService {
  private readonly COLLECTION = 'surveys';

  constructor(private readonly store: StoreService) {}

  getQuestions() {
    return VOCATIONAL_SURVEY_QUESTIONS;
  }

  async saveSurvey(userId: string, dto: CreateSurveyDto) {
    const profile = this.computeProfile(dto.answers || {});
    const docData: SurveySubmissionDoc = {
      surveyType: dto.surveyType || 'vocational-discovery-v1',
      answers: dto.answers || {},
      profile,
    };

    const existing = await this.store.list<SurveySubmissionDoc>(userId, this.COLLECTION);
    if (existing.length > 0) {
      const latest = existing[existing.length - 1];
      return this.store.update<SurveySubmissionDoc>(userId, this.COLLECTION, latest.id, docData);
    }
    return this.store.create<SurveySubmissionDoc>(userId, this.COLLECTION, docData);
  }

  async getLatestSurvey(userId: string) {
    const existing = await this.store.list<SurveySubmissionDoc>(userId, this.COLLECTION);
    if (existing.length === 0) return null;
    return existing[existing.length - 1];
  }

  computeProfile(answers: Record<string, any>): ComputedAssessmentProfile {
    const riasecScores: Record<'R' | 'I' | 'A' | 'S' | 'E' | 'C', number> = {
      R: 0,
      I: 0,
      A: 0,
      S: 0,
      E: 0,
      C: 0,
    };

    const valueScores: Record<string, number> = {};
    const workStyleScores: Record<string, number> = {};

    for (const q of VOCATIONAL_SURVEY_QUESTIONS) {
      const raw = Number(answers[q.id]);
      const val = Number.isFinite(raw) && raw >= 1 && raw <= 5 ? raw : 3;
      if (q.section === 'riasec') {
        const dim = q.dimension as 'R' | 'I' | 'A' | 'S' | 'E' | 'C';
        riasecScores[dim] += val * 10; // out of 100 per dimension (2 questions * 5 * 10)
      } else if (q.section === 'values') {
        valueScores[q.dimension] = val * 20;
      } else if (q.section === 'workstyle') {
        workStyleScores[q.dimension] = val * 20;
      }
    }

    const sortedRiasec = (Object.entries(riasecScores) as [('R' | 'I' | 'A' | 'S' | 'E' | 'C'), number][]).sort(
      (a, b) => b[1] - a[1],
    );
    const hollandCode = sortedRiasec
      .slice(0, 3)
      .map(([k]) => k)
      .join('');

    const topValues = Object.entries(valueScores)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(([k]) => k);

    const strengthNames: Record<'R' | 'I' | 'A' | 'S' | 'E' | 'C', string> = {
      R: 'Practical Systems & Technical Execution',
      I: 'Analytical Research & First-Principles Problem Solving',
      A: 'Creative Design, Synthesis & Storytelling',
      S: 'Empathy, Coaching & Human Collaboration',
      E: 'Strategic Leadership, Persuasion & Initiative',
      C: 'Operational Precision & Structured Planning',
    };

    const topStrengths = sortedRiasec.slice(0, 3).map(([code]) => strengthNames[code]);

    const recommendedPathways: CareerPathwayMatch[] = CAREER_PATHWAY_CATALOG.map((path) => {
      let score = 0;
      path.riasecCodes.forEach((code, idx) => {
        const weight = idx === 0 ? 0.5 : idx === 1 ? 0.3 : 0.2;
        score += (riasecScores[code as 'R' | 'I' | 'A' | 'S' | 'E' | 'C'] || 60) * weight;
      });
      const styleBonus =
        path.workStyles.reduce((acc, ws) => acc + (workStyleScores[ws] || 60), 0) /
        Math.max(1, path.workStyles.length);
      const alignmentScore = Math.min(99, Math.max(55, Math.round(score * 0.8 + styleBonus * 0.2)));
      return { ...path, alignmentScore };
    }).sort((a, b) => b.alignmentScore - a.alignmentScore);

    return {
      hollandCode,
      riasecScores,
      topValues,
      topStrengths,
      workStyleScores,
      recommendedPathways,
      completedAt: new Date().toISOString(),
    };
  }
}
