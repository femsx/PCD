export type LifeStageId = 'early_teen' | 'senior_school' | 'young_adult';

export interface LifeStageInfo {
  id: LifeStageId;
  badge: string;
  title: string;
  ageRange: string;
  subtitle: string;
  whatMattersMost: string;
  whatNotToStressOver: string;
  stageStarterHabits: {
    title: string;
    description: string;
    horizon: 'ThisMonth' | 'Next3Months' | 'Year1';
  }[];
}

export const LIFE_STAGES: Record<LifeStageId, LifeStageInfo> = {
  early_teen: {
    id: 'early_teen',
    badge: 'Stage 1 • Early Teen Explorer',
    title: 'Junior Secondary / Early Teen',
    ageRange: 'Ages 12–15',
    subtitle: 'Choosing Between Science, Arts, Commercial & Exploring My Gifts',
    whatMattersMost:
      'At your age, your #1 job is curiosity! Notice which subjects, hobbies, and school clubs make you light up, and see whether you naturally lean toward Science, Arts, Commercial, or Hands-On Making.',
    whatNotToStressOver:
      'Do NOT stress about locking in one job title for the rest of your life. You are planting seeds and discovering how God wired you.',
    stageStarterHabits: [
      {
        title: 'Notice Which 2 School Subjects Feel Easiest & Most Fun',
        description:
          'Write down the 2 subjects where you ask the most questions or enjoy helping classmates.',
        horizon: 'ThisMonth',
      },
      {
        title: 'Join 1 School Club That Matches My Favorite Sphere',
        description:
          'Try JETS/Science Club, Press/Debate Club, Drama/Music, Red Cross, Coding, or Young Farmers for one term.',
        horizon: 'Next3Months',
      },
      {
        title: 'Talk With My Parents or Teacher About My Stream Choice',
        description:
          'Show them my Broad Stream Compass (Science, Arts, Commercial, or Makers) before picking senior classes.',
        horizon: 'Year1',
      },
    ],
  },
  senior_school: {
    id: 'senior_school',
    badge: 'Stage 2 • Senior School & Leaver',
    title: 'Senior Secondary / School Leaver',
    ageRange: 'Ages 15–18',
    subtitle: 'Choosing Subjects, Courses, Skills & Testing Top Career Ideas',
    whatMattersMost:
      'You are preparing for life after secondary school. Instead of picking a course just because friends are picking it, match your strongest subjects with 1 or 2 Spheres of Influence and test them with small real-world projects.',
    whatNotToStressOver:
      'Do NOT panic if you like both Science and Arts, or if you aren’t 100% sure between two courses yet—that is why you can combine spheres and run 7-day test drives!',
    stageStarterHabits: [
      {
        title: 'Check the School Subject & Learning Bridge for My Top 2 Spheres',
        description:
          'Make sure I know the core subjects, university/polytechnic courses, or practical skills needed for my favorite path.',
        horizon: 'ThisMonth',
      },
      {
        title: 'Shadow or Interview 1 Person Working in My #1 Sphere',
        description:
          'Spend 20 minutes asking an adult or older student what their normal workday really looks like.',
        horizon: 'Next3Months',
      },
      {
        title: 'Learn 1 Practical Skill Alongside My School Exams',
        description:
          'Practice a hands-on skill (like design, coding, writing, baking, public speaking, or first aid) during holidays.',
        horizon: 'Year1',
      },
    ],
  },
  young_adult: {
    id: 'young_adult',
    badge: 'Stage 3 • Higher Institution & Young Adult',
    title: 'University, Polytechnic, Vocational or Gap Year',
    ageRange: 'Ages 18–24',
    subtitle: 'Clarifying Direction, Blending Spheres & Building Real Impact',
    whatMattersMost:
      'Even if you are already studying a course, your course does not trap you in a single box. The magic at your stage is blending what you are learning with a second Sphere of Influence and solving a real community problem (SDG).',
    whatNotToStressOver:
      'Do NOT feel behind if your school course feels different from your passion. Many of the most impactful leaders combine two completely different worlds.',
    stageStarterHabits: [
      {
        title: 'Combine My Current Course/Skill With a Second Sphere I Love',
        description:
          'Use the Sphere Combiner in Step 2 & 3 to see how my two favorite worlds blend into a unique lane.',
        horizon: 'ThisMonth',
      },
      {
        title: 'Lead or Volunteer in 1 Local SDG Community Project',
        description:
          'Solve a real problem in my campus, church, or neighborhood connected to my SDG Global Mission.',
        horizon: 'Next3Months',
      },
      {
        title: 'Apply for 1 Youth Fellowship, Internship, or Innovation Challenge',
        description:
          'Put my projects and SDG mission forward for a youth leadership fellowship, apprenticeship, or scholarship.',
        horizon: 'Year1',
      },
    ],
  },
};

export interface SphereLearningBridge {
  sphereId: string;
  coreSchoolSubjects: string[];
  learningRoutes: {
    degreeOrDiploma: string;
    vocationalOrCraft: string;
    selfTaughtOrClub: string;
  };
  crossoverBridge: string;
}

export const SPHERE_LEARNING_BRIDGES: Record<string, SphereLearningBridge> = {
  health: {
    sphereId: 'health',
    coreSchoolSubjects: ['Biology', 'Chemistry', 'Mathematics', 'English Language', 'Physics / Health Science'],
    learningRoutes: {
      degreeOrDiploma: 'Medicine, Nursing, Pharmacy, Medical Lab Science, Public Health, Psychology, Physiotherapy, or Nutrition.',
      vocationalOrCraft: 'Community Health Extension (CHEW), Pharmacy Technician, Emergency First Aid & Caregiving, Fitness & Rehab Therapy.',
      selfTaughtOrClub: 'Red Cross Society, First Aid certification, mental wellness peer mentoring, and health awareness storytelling.',
    },
    crossoverBridge:
      'Not in Science class? Hospitals and health organizations desperately need Arts & Commercial minds—for Health Media, Hospital Management, Medical Law, Health Tech Design, and Counseling!',
  },
  education: {
    sphereId: 'education',
    coreSchoolSubjects: ['English Language', 'Literature / History / Government', 'Mathematics', 'Your Favorite Teaching Subject'],
    learningRoutes: {
      degreeOrDiploma: 'Education (B.Ed / NCE), Educational Management, Guidance & Counseling, Psychology, or any subject you love teaching.',
      vocationalOrCraft: 'Early Childhood Montessori training, Special Needs Coaching, Technical/Vocational Instruction, Youth Mentorship.',
      selfTaughtOrClub: 'Starting a peer tutoring group, creating YouTube/TikTok study explainers, or writing simple study guides.',
    },
    crossoverBridge:
      'Any stream can thrive in Education! Science students become top STEM educators; Arts students teach languages and humanities; Commercial students teach financial literacy and entrepreneurship.',
  },
  media: {
    sphereId: 'media',
    coreSchoolSubjects: ['English Language', 'Literature-in-English', 'Government / History', 'Visual Arts or ICT'],
    learningRoutes: {
      degreeOrDiploma: 'Mass Communication, Journalism, Digital Media, Creative Writing, Public Relations, or Film & Media Studies.',
      vocationalOrCraft: 'Photography & Videography Academy, Video Editing, Sound Engineering, Broadcast Presentation, Graphic Design.',
      selfTaughtOrClub: 'School Press Club, starting a student newsletter or podcast, writing stories on Medium/Substack, phone filmmaking.',
    },
    crossoverBridge:
      'In Science or Commercial class? Some of the best journalists in the world are Science & Health Communicators, Tech Reviewers, Sports Broadcasters, and Business/Finance Reporters!',
  },
  entertainment: {
    sphereId: 'entertainment',
    coreSchoolSubjects: ['Fine Arts / Visual Arts', 'Music / Literature', 'English Language', 'Clothing & Textiles / ICT'],
    learningRoutes: {
      degreeOrDiploma: 'Theatre & Performing Arts, Music, Fine & Applied Arts, Fashion Design, Animation & Multimedia.',
      vocationalOrCraft: 'Fashion & Tailoring Academy, Music Production & Sound Studio, Film Directing Workshop, 3D Animation Bootcamp.',
      selfTaughtOrClub: 'Choir/band practice, drama club, sketching clothes, learning CapCut/Blender/Logic Pro, styling friends.',
    },
    crossoverBridge:
      'In Commercial or Science class? The entertainment and fashion worlds need Music & Talent Managers, Fashion Brand Founders, Sound/Lighting Engineers, and Game Developers!',
  },
  tech: {
    sphereId: 'tech',
    coreSchoolSubjects: ['Mathematics', 'Physics', 'Computer Studies / ICT', 'Chemistry / Further Math', 'English'],
    learningRoutes: {
      degreeOrDiploma: 'Computer Science, Software Engineering, Electrical/Mechanical/Civil Engineering, Data Science, Cybersecurity.',
      vocationalOrCraft: 'Coding Bootcamps, UI/UX Product Design, Robotics & Solar Installation, Hardware Repair & Networking.',
      selfTaughtOrClub: 'Building simple websites/apps, JETS/Robotics club, freeCodeCamp, designing app screens in Figma.',
    },
    crossoverBridge:
      'Not in Science class? You DO NOT need Physics or Chemistry to become a UI/UX Product Designer, Tech Project Manager, Digital Marketer, No-Code Builder, or Tech Writer!',
  },
  business: {
    sphereId: 'business',
    coreSchoolSubjects: ['Mathematics', 'Economics', 'Commerce / Business Studies', 'Financial Accounting', 'English'],
    learningRoutes: {
      degreeOrDiploma: 'Business Administration, Economics, Accounting, Finance, Marketing, Entrepreneurship, Supply Chain Management.',
      vocationalOrCraft: 'Small Business & Trade Apprenticeship, Digital Marketing, Sales & Customer Experience, Bookkeeping.',
      selfTaughtOrClub: 'Running a small school/weekend business, managing a club budget, organizing events, reading books on leadership.',
    },
    crossoverBridge:
      'In Science or Arts class? Every doctor, engineer, fashion designer, chef, and filmmaker who starts their own clinic, studio, or company is using Business & Entrepreneurship!',
  },
  law: {
    sphereId: 'law',
    coreSchoolSubjects: ['English Language', 'Literature-in-English', 'Government', 'History / CRS or IRS', 'Economics'],
    learningRoutes: {
      degreeOrDiploma: 'Law (LL.B), Political Science, International Relations, Public Administration, Criminology & Peace Studies.',
      vocationalOrCraft: 'Paralegal Studies, Community Mediation & Conflict Resolution, Local Youth Council & Civic Advocacy.',
      selfTaughtOrClub: 'Debate & Model UN Club, Student Council leadership, speaking up for fairness, reading biographies of great leaders.',
    },
    crossoverBridge:
      'In Science or Commercial class? Today’s world urgently needs Tech & Cyber Policy Experts, Environmental & Climate Leaders, Tax/Corporate Advisors, and Health Policy Makers!',
  },
  architecture: {
    sphereId: 'architecture',
    coreSchoolSubjects: ['Mathematics', 'Physics', 'Technical Drawing / Fine Arts', 'Geography', 'English'],
    learningRoutes: {
      degreeOrDiploma: 'Architecture, Civil/Building Engineering, Urban & Regional Planning, Estate Management, Quantity Surveying.',
      vocationalOrCraft: 'Interior Design & Decoration, Furniture Craft & Carpentry, 3D CAD Drafting, Landscaping & Smart Home Setup.',
      selfTaughtOrClub: 'Sketching floor plans and buildings, reorganizing rooms, learning SketchUp or Blender, visiting building sites.',
    },
    crossoverBridge:
      'In Arts or Commercial class? Interior Design, Real Estate Development, Property Management, and Architectural Photography welcome creative and business-minded people!',
  },
  agriculture: {
    sphereId: 'agriculture',
    coreSchoolSubjects: ['Agricultural Science', 'Biology', 'Chemistry', 'Geography', 'Economics / Mathematics'],
    learningRoutes: {
      degreeOrDiploma: 'Agriculture, Food Science & Technology, Agronomy, Veterinary Medicine, Environmental Science, Forestry.',
      vocationalOrCraft: 'Modern Greenhouse & Hydroponic Farming, Poultry/Fishery Management, Food Processing & Packaging, Solar/Eco-Tech.',
      selfTaughtOrClub: 'Growing a home/school garden, Young Farmers Club, experimenting with healthy food preservation, recycling projects.',
    },
    crossoverBridge:
      'In Commercial or Tech stream? Agribusiness (buying, packaging, and exporting food) and Agritech (apps and drones for farmers) are among the fastest-growing businesses in the world!',
  },
  sports: {
    sphereId: 'sports',
    coreSchoolSubjects: ['Physical & Health Education (PHE)', 'Biology', 'English Language', 'Commerce / Economics'],
    learningRoutes: {
      degreeOrDiploma: 'Human Kinetics & Sports Science, Physiotherapy, Sports Management, Physical & Health Education.',
      vocationalOrCraft: 'Certified Coaching Badges, Fitness & Personal Training, Sports Photography/Analysis, Event Management.',
      selfTaughtOrClub: 'Captaining or organizing school sports teams, studying game tactics, helping younger kids train safely.',
    },
    crossoverBridge:
      'Even if you aren’t the fastest athlete on the field, you can thrive in Sports Media & Commentary, Sports Physiotherapy (Science), Athlete Management (Commercial), or Sportswear Design (Arts)!',
  },
  community: {
    sphereId: 'community',
    coreSchoolSubjects: ['English Language', 'Government / Social Studies', 'CRS / IRS', 'Literature / History', 'Economics'],
    learningRoutes: {
      degreeOrDiploma: 'Social Work, Sociology, Psychology, Counseling, Theology/Ministry, Nonprofit & Development Studies.',
      vocationalOrCraft: 'Youth Mentorship & Peer Counseling, Community Organizing, Charity Project Management, Sign Language & Inclusion.',
      selfTaughtOrClub: 'Leading a youth fellowship, organizing charity drives, welcoming lonely students, volunteering in your neighborhood.',
    },
    crossoverBridge:
      'Every stream can serve here! Whether you study Medicine, Engineering, Law, or Business, you can build nonprofits, social enterprises, and ministries that lift up the vulnerable.',
  },
  hospitality: {
    sphereId: 'hospitality',
    coreSchoolSubjects: ['Food & Nutrition / Home Economics', 'English Language', 'Commerce / Business Studies', 'Geography / Chemistry'],
    learningRoutes: {
      degreeOrDiploma: 'Hospitality & Tourism Management, Culinary Arts, Food Science, Aviation Management, Event Management.',
      vocationalOrCraft: 'Culinary & Pastry School, Flight School / Cabin Crew Training, Event Planning & Styling, Master Craftsmanship.',
      selfTaughtOrClub: 'Cooking and baking for family events, planning school/church programs, learning local and international cuisines.',
    },
    crossoverBridge:
      'Open to every stream! Science students excel in Food Science & Aviation; Commercial students build restaurants, hotels, and travel brands; Arts students shine in culinary plating and event styling.',
  },
};

export interface HybridStorySpotlight {
  id: string;
  spheres: [string, string];
  title: string;
  story: string;
  hybridPaths: string[];
  sdgConnection: string;
}

export const HYBRID_SPHERE_STORIES: HybridStorySpotlight[] = [
  {
    id: 'story-health-media',
    spheres: ['health', 'media'],
    title: 'When Healing Meets Storytelling (Health + Media)',
    story:
      'Kemi loved Biology in school, so everyone told her she had to lock herself in a lab. But she also loved making short videos and talking to people. Instead of throwing one gift away, she combined both: today, doctors and health storytellers use simple videos, podcasts, and visual guides to teach millions of families how to prevent illness before they ever need a hospital.',
    hybridPaths: [
      'Medical Storyteller & Public Health Creator',
      'Health Journalist & Documentary Filmmaker',
      'Mental Health Youth Advocate & Podcaster',
    ],
    sdgConnection: 'SDG 3 (Good Health) + SDG 4 (Public Education)',
  },
  {
    id: 'story-tech-agri',
    spheres: ['tech', 'agriculture'],
    title: 'When Code Meets the Soil (Technology + Agriculture)',
    story:
      'Daniel grew up helping his grandmother on her farm, but in secondary school he fell in love with computers. He thought farms and computers belonged to two different planets—until he realized farmers lose nearly half their harvest because they lack weather alerts and market buyers. By blending Tech and Agriculture, young innovators now build apps, solar cold-rooms, and drones that help farmers feed whole cities.',
    hybridPaths: [
      'Agritech Founder & Smart Farming Engineer',
      'Food Supply-Chain App Builder',
      'Climate & Renewable Energy Innovator',
    ],
    sdgConnection: 'SDG 2 (Zero Hunger) + SDG 9 (Innovation)',
  },
  {
    id: 'story-sports-business',
    spheres: ['sports', 'business'],
    title: 'When Passion for the Game Meets Leadership (Sports + Business)',
    story:
      'Tunde loved football more than anything, but at 16 he realized he enjoyed organizing tournaments and negotiating team jerseys even more than playing 90 minutes. As Dale Carnegie often showed, the person who knows how to bring talented people together becomes indispensable. Blending Sports and Business opens the door to managing athletes, running leagues, and building fitness brands.',
    hybridPaths: [
      'Sports Agent & Talent Manager',
      'Sports Academy or Fitness Brand Founder',
      'Tournament Director & Sports Marketing Leader',
    ],
    sdgConnection: 'SDG 3 (Healthy Lives) + SDG 8 (Decent Work & Youth Opportunity)',
  },
  {
    id: 'story-edu-entertainment',
    spheres: ['education', 'entertainment'],
    title: 'When Teaching Feels Like a Movie (Education + Entertainment)',
    story:
      'Have you ever noticed how you can forget a boring 40-minute lecture in five minutes, yet remember the lyrics to a song or the plot of a story for ten years? Young creators who blend Education with Music, Animation, or Film turn the hardest school subjects into cartoons, games, and stories that help millions of children fall in love with learning.',
    hybridPaths: [
      'Educational Animator & Game Designer',
      'Edutainment YouTuber / Youth Show Creator',
      'Children’s Book Author & Creative Curriculum Builder',
    ],
    sdgConnection: 'SDG 4 (Quality Education for All)',
  },
  {
    id: 'story-architecture-agri',
    spheres: ['architecture', 'agriculture'],
    title: 'Designing Greener, Cooler Cities (Architecture + Environment)',
    story:
      'Amina loved sketching buildings, while her best friend cared deeply about nature and climate change. When you blend Architecture with Environment, you don’t just build concrete boxes—you design solar-powered homes, green parks, and flood-safe neighborhoods where families can breathe clean air.',
    hybridPaths: [
      'Green Architect & Sustainable Home Designer',
      'Eco-City & Urban Park Planner',
      'Solar & Clean-Energy Building Engineer',
    ],
    sdgConnection: 'SDG 11 (Sustainable Cities) + SDG 13 (Climate Action)',
  },
  {
    id: 'story-law-community',
    spheres: ['law', 'community'],
    title: 'Giving a Voice to the Voiceless (Law + Community Impact)',
    story:
      'Some young people naturally speak up when they see someone being bullied or treated unfairly, and they also have a big heart for serving others. When you combine Law & Leadership with Community Impact, you become the kind of leader who doesn’t just argue in courtrooms—you build fair policies, protect children, and transform whole communities.',
    hybridPaths: [
      'Human Rights & Child Protection Advocate',
      'Social Enterprise & Public Policy Leader',
      'Peacebuilder & Community Youth Director',
    ],
    sdgConnection: 'SDG 16 (Peace & Justice) + SDG 10 (Reduced Inequality)',
  },
];

export function generateDynamicHybridIdeas(
  selectedIds: string[],
  sphereNamesMap: Record<string, { name: string; sdgBadge: string }>,
): { pairTitle: string; blendIdea: string; sdgLink: string }[] {
  if (selectedIds.length < 2) return [];
  const results: { pairTitle: string; blendIdea: string; sdgLink: string }[] = [];

  for (let i = 0; i < Math.min(selectedIds.length, 3); i++) {
    for (let j = i + 1; j < Math.min(selectedIds.length, 4); j++) {
      const a = selectedIds[i];
      const b = selectedIds[j];
      const nameA = sphereNamesMap[a]?.name || a;
      const nameB = sphereNamesMap[b]?.name || b;

      // Check if we have a curated story match first
      const curated = HYBRID_SPHERE_STORIES.find(
        (st) =>
          (st.spheres[0] === a && st.spheres[1] === b) ||
          (st.spheres[0] === b && st.spheres[1] === a),
      );

      if (curated) {
        results.push({
          pairTitle: `${nameA} + ${nameB}`,
          blendIdea: `${curated.title}: ${curated.hybridPaths.join(' • ')}`,
          sdgLink: curated.sdgConnection,
        });
      } else {
        results.push({
          pairTitle: `${nameA} + ${nameB}`,
          blendIdea: `Combine your interest in ${nameA} with ${nameB}—for example, leading ${nameA.split(',')[0]} projects using skills from ${nameB.split(',')[0]} so you stand out from people who only know one world!`,
          sdgLink: `${sphereNamesMap[a]?.sdgBadge.split('•')[0].trim() || 'SDG'} + ${sphereNamesMap[b]?.sdgBadge.split('•')[0].trim() || 'SDG'}`,
        });
      }
    }
  }
  return results;
}
