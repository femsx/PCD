import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { SurveyService, ComputedAssessmentProfile } from '../survey/survey.service';

export interface AiBlueprintResponse {
  source: 'gemini' | 'rule-engine';
  hollandCode: string;
  executiveSummary: string;
  topPathways: ComputedAssessmentProfile['recommendedPathways'];
  quarterlyBlueprint: {
    quarter: string;
    theme: string;
    objectives: string[];
  }[];
  workStyleAdvice: string;
}

@Injectable()
export class RecommendationService {
  private readonly logger = new Logger(RecommendationService.name);

  constructor(
    private readonly config: ConfigService,
    private readonly surveyService: SurveyService,
  ) {}

  async getRecommendationsForUser(userId: string): Promise<AiBlueprintResponse> {
    const latest = await this.surveyService.getLatestSurvey(userId);
    const profile = latest?.data.profile || this.surveyService.computeProfile({});
    const topPath = profile.recommendedPathways[0];

    const fallbackBlueprint: AiBlueprintResponse = {
      source: 'rule-engine',
      hollandCode: profile.hollandCode,
      executiveSummary: `Based on your Holland Code (${profile.hollandCode}) and core values (${profile.topValues.join(', ')}), your highest-alignment vocational track is ${topPath.title} (${topPath.alignmentScore}% match). Your natural strengths in ${profile.topStrengths.slice(0, 2).join(' and ')} align strongly with roles such as ${topPath.entryRoles.join(', ')}.`,
      topPathways: profile.recommendedPathways,
      quarterlyBlueprint: [
        {
          quarter: 'Q1 (Months 1–3)',
          theme: 'Vocational Discovery & Sector Demystification',
          objectives: [
            `Explore ${topPath.title} as your Primary Discovery Track and understand its day-to-day reality.`,
            `Begin building foundational fluency in: ${topPath.coreSkills.slice(0, 3).join(', ')}.`,
            'Conduct 3 discovery conversations with practitioners in your target sector.',
          ],
        },
        {
          quarter: 'Q2 (Months 4–6)',
          theme: 'Foundational Training & Skill Immersion',
          objectives: [
            `Pursue foundational study or training: ${topPath.certifications[0]}.`,
            'Follow a weekly 70-20-10 self-directed learning routine.',
          ],
        },
        {
          quarter: 'Q3 (Months 7–9)',
          theme: 'Work-Style Experimentation',
          objectives: [
            'Run a 30-day low-risk experiment (side project, shadowing, or apprenticeship) to test your preferred work style.',
            `Explore entry-level apprenticeships or internships in ${topPath.entryRoles.join(', ')}.`,
          ],
        },
        {
          quarter: 'Q4 (Months 10–12) & Years 2–3',
          theme: 'Compounding Mastery & Long-Term Direction',
          objectives: [
            'Review your energy, skill growth, and conviction alignment with a mentor.',
            `Year 2–3 North Star: Progress toward ${topPath.year3Milestone}`,
          ],
        },
      ],
      workStyleAdvice: `Your top recommended work environments for ${topPath.title} are: ${topPath.workStyles.join(' • ')}. Use a low-risk 30-day side project or shadowing sprint to validate your day-to-day energy in this setting.`,
    };

    const apiKey = this.config.get<string>('GEMINI_API_KEY');
    if (!apiKey) {
      return fallbackBlueprint;
    }

    const model = this.config.get<string>('GEMINI_MODEL') || 'gemini-2.5-flash';
    try {
      const prompt = `You are an expert certified vocational discovery counselor for the PCD Career Guidance Platform.
Given this user's assessment profile:
- Holland Code: ${profile.hollandCode}
- Top Strengths: ${profile.topStrengths.join(', ')}
- Top Work Values: ${profile.topValues.join(', ')}
- Top Matched Career Track: ${topPath.title} (${topPath.alignmentScore}% match)

Provide a concise, encouraging 3-sentence synthesis explaining why their natural wiring fits this path, how it aligns with their values, and the best discovery step they can take in the next 14 days. Do NOT mention CVs, portfolios, LinkedIn, or interviews.`;

      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
          }),
        },
      );

      if (res.ok) {
        const data: any = await res.json();
        const aiText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (aiText) {
          return {
            ...fallbackBlueprint,
            source: 'gemini',
            executiveSummary: aiText.trim(),
          };
        }
      }
    } catch (err) {
      this.logger.warn(`Gemini call failed, using deterministic blueprint: ${err}`);
    }

    return fallbackBlueprint;
  }

  async coachUser(
    _userId: string,
    payload: { mode: 'discovery' | 'paralysis' | 'workstyle' | 'roadmap' | 'general'; input: string },
  ) {
    const inputClean = (payload.input || 'my vocational direction').trim();
    const responses: Record<string, string> = {
      discovery: `### Vocational Discovery & Natural Strengths Synthesis
Regarding: *"${inputClean}"*

1. **Natural Wiring & Energy:** Notice which parts of this field give you energy and deep focus versus which parts feel draining.
2. **Values Alignment:** Ask how this pathway lets you serve real human or systemic needs without compromising your convictions.
3. **Next Discovery Step:** Speak with 2 people already working in this space to demystify what a normal week looks like.`,
      paralysis: `### Overcoming Choice Paralysis
When weighing: *"${inputClean}"*

1. **Drop Prestige Pressure:** Eliminate options you are only considering to impress others.
2. **Pick 1 Primary Track (80%) + 1 Exploratory Track (20%):** Give your Primary Track 90 days of focused exploration while keeping the second as light reading.
3. **Run a 14-Day Reality Test:** Spend 5 hours doing actual beginner work or shadowing in your #1 choice.`,
      workstyle: `### Work-Style Fit Comparison
Exploring: *"${inputClean}"*

Compare whether you thrive best in a **Structured Corporate** environment (clear playbooks & formal mentorship), a **High-Growth Startup** (wearing multiple hats & rapid iteration), **Global Remote** (high autonomy & written clarity), or **Public/Impact & Venture** paths. Test your top choice with a 30-day low-risk side project.`,
      roadmap: `### 1-to-3 Year Direction Blueprint
For: *"${inputClean}"*

- **Q1:** Self-discovery, RIASEC alignment, and 3 practitioner conversations.
- **Q2:** Foundational skill immersion (70-20-10 routine) and core training.
- **Q3–Q4:** Hands-on apprenticeship, internship, or 30-day work-style experiment.`,
      general: `### Vocational Discovery Guidance
Regarding: *"${inputClean}"*

Focus first on uncovering your natural strengths, clarifying your non-negotiable values, and testing your top career pathway through conversations and small experiments.`,
    };

    return {
      source: 'rule-engine',
      mode: payload.mode,
      reply: responses[payload.mode] || responses.general,
    };
  }
}
