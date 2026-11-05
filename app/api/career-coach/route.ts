import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const mode: 'wiring' | 'spheres' | 'narrow' | 'habits' | 'sdg' | 'subjects' = body.mode || 'wiring';
    const input: string = (body.input || '').trim();
    const profileContext: string = body.profileContext || '';

    if (!input) {
      return NextResponse.json(
        { error: 'Tell me a little about what you enjoy, what you are curious about, or what problem in the world you care about!' },
        { status: 400 },
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;
    const model = process.env.GEMINI_MODEL || 'gemini-3.5-flash';

    if (apiKey) {
      try {
        const toneInstruction = `
WRITING STYLE, TONE & CAREER PHILOSOPHY RULES (CRITICAL):
- Write in the warm, clear, simple, conversational, and story-driven tone of books like "Atomic Habits" by James Clear and "How to Win Friends and Influence People" by Dale Carnegie.
- Speak directly to a young person (ages 12–24) like a wise, caring older friend or mentor.
- Tailor your advice to their current Life Stage (Early Teen 12–15, Senior Secondary 15–18, or Young Adult 18–24) provided in the background context.
- Teach a balanced, realistic understanding of how careers work:
  1. Some careers are "Straight Highways" (Structured/Linear tracks like Medicine, Nursing, Law, or Civil Engineering that require specific early school subjects and formal degrees/licenses), while many others are "Winding Rivers" (Flexible/Multi-Route tracks like Media, Tech, Design, Business, and Film that have many entry doors and evolve over time). Point out which kind of track their interest is!
  2. Remind them that 10,000+ career paths exist and they can also combine Spheres of Influence.
  3. Balance flexibility with focused conviction ("You can't steer a parked car"): reassure them they don't have to lock in the next 40 years today, BUT encourage them to commit with real conviction to a clear focus for the next 6 to 12 months rather than drifting.
- Use simple everyday words and short, relatable real-life examples. NEVER use stiff academic, corporate, or HR jargon (do NOT use words like "pedagogical", "cognitive signature", "RIASEC triangulation", "unit economics", "stakeholder", "deliverables", "CV", "portfolio", or "LinkedIn").
- End with 1 tiny, easy habit or action they can do this week.
`;

        const prompts: Record<string, string> = {
          wiring: `${toneInstruction}
Help this young person understand their natural gifts and how they are wired based on what they shared.
1. Point out what naturally gives them energy (whether they love working with People, Ideas & Stories, Systems & Numbers, or Hands-On Things).
2. Connect their interests to a broad stream (like Science & Health, Arts & Media, Commercial & Business, or Engineering & Makers).
3. Suggest 3 real-world paths across different Spheres of Influence (like Health, Education, Entertainment, Media, Technology, Business, Law, Sports, Fashion, Agriculture, or Social Impact) and explain in simple terms what those people actually do and what global problem (SDG) they help solve.`,

          spheres: `${toneInstruction}
Help this young person explore which "Spheres of Influence" (Education, Health & Medicine, Media & Journalism, Entertainment & Arts, Science & Tech, Business & Finance, Law & Government, Architecture & Design, Agriculture & Nature, Sports, or Community Impact) fit them best.
Include a short, inspiring story-style example of how someone combined two different spheres (for example, loving both Health and Media, or loving both Sports and Business) and how that combination helps solve a real problem in the world (connected to the UN Sustainable Development Goals / SDGs in simple, inspiring language).`,

          subjects: `${toneInstruction}
Help this young person bridge their current school subjects or class stream (Science, Arts, Commercial, or Technical/Hands-On) to the career spheres they love.
1. Tell them which core school subjects and everyday skills will help them most.
2. Show them the different ways people learn this field (University degree, Polytechnic/Diploma, Vocational/Trade training, or Self-taught projects).
3. Reassure them warmly if they feel they are in the "wrong" school stream or course—show them how they can cross over or blend their current stream with the sphere they love!`,

          narrow: `${toneInstruction}
This young person likes multiple ideas and is having a hard time choosing just one.
Reassure them warmly that having many interests is a gift, not a problem. Help them compare their options simply:
1. Which option fits what they naturally enjoy doing on an ordinary Tuesday?
2. Which one helps people in a way they care about?
3. How can they pick ONE "Main Path" to try for the next 30 days while keeping the others as fun hobbies—without feeling like they are giving up on their dreams?`,

          habits: `${toneInstruction}
Turn this young person's big dream or interest into tiny, simple steps using the "Atomic Habits" approach:
- Show them that they don't need to have their whole life figured out today; they just need to get 1% closer through small habits.
- Give them:
  1. One 10-minute daily or weekly habit they can start today.
  2. One person they can talk to or learn from this month.
  3. One small community project or experiment they can try in the next 30 days.`,

          sdg: `${toneInstruction}
Help this young person connect their personal interests and career ideas to a bigger Purpose & Global Mission using the UN Sustainable Development Goals (SDGs)—explained in simple, inspiring, human language (not dry government jargon!).
1. Show them which 1 or 2 SDGs (like SDG 3 Good Health, SDG 4 Quality Education, SDG 2 Zero Hunger, SDG 8 Good Jobs, SDG 9 Innovation, SDG 11 Sustainable Cities, SDG 13 Climate Action, or SDG 16 Peace & Justice) naturally match what they love doing.
2. Explain how connecting their skills to an SDG makes their work deeply meaningful AND helps them stand out for youth fellowships, university scholarships, and leadership programs.
3. Give them 1 small, practical way they can start solving that problem right in their school, church, or neighborhood this month.`,
        };

        const fullPrompt = `${prompts[mode] || prompts.wiring}\n\n${
          profileContext ? `Background on this young person's discovery choices so far: ${profileContext}\n\n` : ''
        }What the young person shared:\n${input}`;

        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [{ parts: [{ text: fullPrompt }] }],
            }),
          },
        );

        if (res.ok) {
          const data = await res.json();
          const aiReply = data?.candidates?.[0]?.content?.parts?.[0]?.text;
          if (aiReply) {
            return NextResponse.json({
              source: 'gemini',
              mode,
              reply: aiReply.trim(),
            });
          }
        }
      } catch (err) {
        console.warn('Gemini API fallback triggered:', err);
      }
    }

    // Warm, conversational fallback responses (Atomic Habits / Dale Carnegie tone)
    const fallbackReplies: Record<string, string> = {
      wiring: `### What Your Interests Say About You
When you look at what you shared—*"${input}"*—something wonderful stands out right away.

Most people spend years trying to force themselves into a mold that doesn't fit. But the clues to your future are already hiding in the things you do when nobody is forcing you.

### 1. How You Are Naturally Wired
You have a mix of **curiosity** and **care for real results**. You don't just want to memorize facts for an exam; you want to see how ideas actually touch people's lives, solve problems, or create something meaningful.

### 2. Three Worlds Worth Exploring
- **Path 1 — A People-Centered Path (Education, Health, or Counseling):** Helping people grow, heal, or understand something that used to confuse them (connected to **SDG 3 Good Health** or **SDG 4 Quality Education**).
- **Path 2 — A Creative or Communication Path (Media, Design, Film, or Writing):** Taking important ideas and turning them into stories, visuals, or experiences that move people's hearts.
- **Path 3 — A Builder or Organizer Path (Technology, Engineering, or Business):** Designing the tools, businesses, or systems that solve everyday problems (**SDG 8 Good Jobs** & **SDG 9 Innovation**).

### Your Tiny Habit for This Week
Take 10 minutes today to write down **three moments from the past year** when you felt proud of something you made, fixed, or helped someone with.`,

      spheres: `### Finding Your Spheres of Influence
Based on what you shared—*"${input}"*—here is a secret that can save you years of stress: **you don't have to lock yourself into just one narrow box.**

Think of how students in school choose between **Science**, **Arts**, or **Commercial**. That's a helpful starting point, but in the real world, the most exciting careers happen where **two Spheres of Influence meet**:
- If you love **Health** and **Media**, you can become a health storyteller or medical communicator who helps thousands of families stay healthy (**SDG 3**).
- If you love **Sports** and **Business**, you can manage athletes, run sports events, or build a fitness brand.
- If you love **Technology** and **Agriculture**, you can build modern tools that help farmers feed whole cities (**SDG 2 Zero Hunger**).

### Your Tiny Habit for This Week
Pick your **Top 2 Spheres** in Step 2, and ask one adult or older student working in either of those worlds: *"What do you actually do on a normal Tuesday, and what do you love most about it?"*`,

      subjects: `### Bridging Your School Subjects to the Real World
Looking at what you shared—*"${input}"*—here is something every student needs to hear: **your school stream is a launchpad, not a prison.**

1. **Focus on Your Core Foundation:** Whatever stream you are in right now (Science, Arts, Commercial, or Technical), build strong habits in **clear speaking/writing (English)**, **problem-solving (Math/Logic)**, and **the 2 subjects you enjoy most**.
2. **Remember There Are Multiple Doors:** Some people enter their sphere through a **University degree**, others through a **Polytechnic or Diploma**, and others through **hands-on vocational crafts, coding, design, or apprenticeships**.
3. **You Can Always Cross Over:** Hospitals need business managers, designers, and communicators. Tech companies need writers, psychologists, and lawyers. Film and sports studios need accountants and engineers.

### Your Tiny Habit for This Week
Open the **School Subjects & Learning Bridge** inside Step 3 for your favorite sphere and write down the 3 subjects or practical skills you want to give extra attention to this term.`,

      narrow: `### When You Like Too Many Things
First, take a deep breath! Loving more than one thing—like *"${input}"*—is not a weakness. It means you are curious, alive, and full of potential.

The reason choosing feels hard is that we think picking one path means throwing our other interests in the trash forever. **You don't have to.**

### A Simple Way to Choose for Right Now
1. **Pick One "Main Experiment" for 30 Days:** Ask yourself, *"Which of these ideas excites me the most to try for just the next month?"*
2. **Keep the Others as Joyful Hobbies:** You can study Engineering or Medicine and still play music, write stories, or bake on weekends.

### Your Tiny Habit for This Week
Use the **"Compare Your Top 3 Ideas"** sliders in Step 3. Whichever idea scores the highest, give it **15 minutes a day for the next 7 days** just to see how it feels in real life.`,

      habits: `### Turning Big Dreams Into Tiny Habits
As James Clear writes in *Atomic Habits*, you do not rise to the level of your big dreams—you rise to the level of your small daily habits.

Looking at your interest in *"${input}"*, don't worry about what will happen 10 years from now. Let's focus on **the next 7 days**:

1. **Your 10-Minute Daily Habit:** Spend 10 minutes a day learning, practicing, or making something small related to this field—before you scroll on your phone.
2. **One Friendly Conversation:** As Dale Carnegie taught, people love talking about what they care about. Find one person who already does this work and ask them gently: *"How did you get started, and what would you do if you were my age again?"*
3. **Your 30-Day Mini Project:** Create one small thing you can finish this month—a short article, a sketch, a science model, a small tutoring group, or a simple business test.`,

      sdg: `### Connecting Your Gifts to a Global Mission (UN SDGs)
When you look at what you shared—*"${input}"*—you aren't just looking for a way to make a living; you have the chance to **make a difference**.

The United Nations **Sustainable Development Goals (SDGs)** are simply a list of the 17 biggest problems in the world that need fixing—like ending hunger (**SDG 2**), helping people live healthy lives (**SDG 3**), giving every child a great education (**SDG 4**), creating good jobs (**SDG 8**), and building fair, peaceful communities (**SDG 16**).

### Why This Matters for Your Future
1. **It Gives You Purpose:** On hard days in school, remembering *who* you are studying to help keeps you going.
2. **It Opens Doors to Scholarships & Fellowships:** Global programs (like the *Rise Global Challenge*, *Diana Award*, *Ashoka Young Changemakers*, and university scholarships) love young people who use their skills to solve a real SDG problem in their community.

### Your Tiny Habit for This Month
Look around your school or neighborhood this week. Spot **one small problem** connected to your favorite sphere, and team up with 2 friends to make it just 1% better this month!`,
    };

    return NextResponse.json({
      source: 'local-mentor',
      mode,
      reply: fallbackReplies[mode] || fallbackReplies.wiring,
    });
  } catch {
    return NextResponse.json({ error: 'Unable to process request' }, { status: 500 });
  }
}
