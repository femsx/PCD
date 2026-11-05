"use client";

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Compass,
  Download,
  FileText,
  Globe,
  Layers,
  ListChecks,
  RotateCcw,
  Sparkles,
  Trash2,
  Wrench,
  ArrowRight,
  Printer,
  Copy,
  CheckCircle2,
  BookOpen,
  UserCheck,
  Upload,
} from 'lucide-react';
import {
  LIFE_STAGES,
  LifeStageId,
  SPHERE_LEARNING_BRIDGES,
  HYBRID_SPHERE_STORIES,
  generateDynamicHybridIdeas,
  READ_FIRST_GUIDE_CHAPTERS,
  PATH_TRACK_TYPES,
  CustomUserPath,
  TrackType,
} from './careerStudioData';

// ---------------------------------------------------------------------------
// 1. BROAD STREAMS & 12 SPHERES OF INFLUENCE (With SDG Global Missions!)
// ---------------------------------------------------------------------------

export type StreamId = 'science' | 'arts' | 'commercial' | 'makers';

export interface SphereOfInfluence {
  id: string;
  name: string;
  shortTag: string;
  stream: StreamId;
  sdgBadge: string;
  worldProblemSolved: string;
  sdgActionIdea: string;
  summary: string;
  whoThrivesHere: string;
  examplePaths: {
    id: string;
    title: string;
    whatYouDo: string;
    whyYouMightLoveIt: string;
    helpfulSubjectsAndSkills: string[];
    tinyTestDrive: string;
  }[];
}

export const BROAD_STREAMS: Record<
  StreamId,
  { name: string; subtitle: string; description: string }
> = {
  science: {
    name: 'Science, Health & Discovery',
    subtitle: 'Understanding nature, the human body, technology, and how the world works',
    description:
      'You are naturally curious about "why" and "how." Whether you are looking at the human body, technology, food, or the environment, you like testing ideas, solving puzzles, and finding real answers that help people live better.',
  },
  arts: {
    name: 'Arts, Media, Humanities & Expression',
    subtitle: 'Moving hearts and minds through stories, design, music, law, teaching, and culture',
    description:
      'You care deeply about people, stories, beauty, justice, and ideas. You notice how words, music, visuals, and good teaching can change the way someone sees the world.',
  },
  commercial: {
    name: 'Commercial, Business & Leadership',
    subtitle: 'Organizing people, building ventures, managing money, and making big ideas happen',
    description:
      'You naturally see how to bring people together, organize a plan, trade value, and turn an idea into something sustainable. You enjoy leadership, growth, and helping teams win.',
  },
  makers: {
    name: 'Hands-On Engineering, Design & Makers',
    subtitle: 'Building, fixing, crafting, and shaping physical or real-world creations',
    description:
      'You dislike just sitting and talking about theories all day—you want to build something you can see, touch, taste, or walk into. From buildings and machines to fashion, food, and sports, you learn by doing.',
  },
};

export const SPHERES_OF_INFLUENCE: SphereOfInfluence[] = [
  {
    id: 'health',
    name: 'Health, Medicine & Wellness',
    shortTag: 'Healing & Caring',
    stream: 'science',
    sdgBadge: 'SDG 3 • Good Health & Well-Being',
    worldProblemSolved: 'Ending preventable sickness and helping families live longer, healthier, happier lives.',
    sdgActionIdea: 'Help organize a simple health, hygiene, or mental-wellness awareness talk in your school or youth group.',
    summary:
      'Helping people heal, stay strong, and live longer, healthier lives—in hospitals, clinics, labs, or communities.',
    whoThrivesHere:
      'Young people who care about easing pain, enjoy biology or human health, and stay calm when others need help.',
    examplePaths: [
      {
        id: 'health-clinical',
        title: 'Doctor, Nurse, or Medical Specialist',
        whatYouDo: 'Listen to patients, figure out what is making them sick, and guide them back to health.',
        whyYouMightLoveIt: 'Every single day, your knowledge directly saves lives or brings comfort to families.',
        helpfulSubjectsAndSkills: ['Biology & Chemistry', 'Patience & Listening', 'Staying Calm Under Pressure'],
        tinyTestDrive: 'Ask a doctor, nurse, or medical student for a 15-minute chat about what their favorite and hardest part of the week looks like.',
      },
      {
        id: 'health-pharmacy-lab',
        title: 'Pharmacist, Biomedical Scientist, or Medical Researcher',
        whatYouDo: 'Discover how medicines work, test samples in labs, and make sure treatments are safe and effective.',
        whyYouMightLoveIt: 'You get to combine deep science detective work with helping millions of patients behind the scenes.',
        helpfulSubjectsAndSkills: ['Chemistry & Biology', 'Attention to Detail', 'Curiosity About How the Body Works'],
        tinyTestDrive: 'Watch a short documentary on how a common medicine was discovered and write down what fascinated you most.',
      },
      {
        id: 'health-mind-nutrition',
        title: 'Psychologist, Public Health Leader, or Nutritionist',
        whatYouDo: 'Help people heal emotionally, eat better, or prevent sickness across whole schools and communities.',
        whyYouMightLoveIt: 'You help people thrive before they ever need a hospital bed.',
        helpfulSubjectsAndSkills: ['Biology & Health Science', 'Empathy & Deep Listening', 'Teaching Others Simply'],
        tinyTestDrive: 'Design a simple 7-day healthy habit challenge (like sleep, water, or stress relief) and try it with two friends.',
      },
    ],
  },
  {
    id: 'education',
    name: 'Education, Teaching & Youth Mentorship',
    shortTag: 'Teaching & Guiding',
    stream: 'arts',
    sdgBadge: 'SDG 4 • Quality Education for All',
    worldProblemSolved: 'Making sure every child and young person has the chance to learn, read, and unlock their gifts.',
    sdgActionIdea: 'Tutor a younger student for 30 minutes a week or start a small peer study club in your school.',
    summary:
      'Opening minds, explaining hard things simply, and shaping the next generation through schools, coaching, and learning programs.',
    whoThrivesHere:
      'Anyone who lights up when someone finally says, "Aha! Now I get it!"',
    examplePaths: [
      {
        id: 'edu-teacher',
        title: 'Teacher, Lecturer, or Subject Mentor',
        whatYouDo: 'Turn confusing topics into clear, exciting lessons that help students believe in themselves.',
        whyYouMightLoveIt: 'Years from now, students will still remember how you believed in them and changed their life.',
        helpfulSubjectsAndSkills: ['Your Favorite School Subject', 'Explaining Things Simply', 'Patience & Encouragement'],
        tinyTestDrive: 'Pick one topic a younger student or classmate is struggling with this week and help them understand it in 15 minutes.',
      },
      {
        id: 'edu-creator',
        title: 'Educational Content Creator or Curriculum Designer',
        whatYouDo: 'Create books, videos, study guides, or learning apps that make learning fun for thousands of people.',
        whyYouMightLoveIt: 'You can teach people far beyond a single classroom using stories, visuals, and clear steps.',
        helpfulSubjectsAndSkills: ['Writing & Storytelling', 'Breaking Big Ideas Into Small Steps', 'Creativity'],
        tinyTestDrive: 'Create a 1-page cheat sheet or a 2-minute explainer video on a topic you love and share it with 3 friends.',
      },
      {
        id: 'edu-leadership',
        title: 'School Builder, Youth Coach, or Guidance Counselor',
        whatYouDo: 'Guide young people through life choices, build better schools, and create safe spaces for youth to grow.',
        whyYouMightLoveIt: 'You shape not just grades, but character, confidence, and purpose.',
        helpfulSubjectsAndSkills: ['Listening Without Judging', 'Leadership', 'Understanding Human Behavior'],
        tinyTestDrive: 'Check in on two younger students this week and ask them what their biggest dream or worry is right now.',
      },
    ],
  },
  {
    id: 'media',
    name: 'Media, Journalism & Storytelling',
    shortTag: 'Stories & Voice',
    stream: 'arts',
    sdgBadge: 'SDG 16 & 10 • Truth, Voice & Understanding',
    worldProblemSolved: 'Giving a voice to the unheard, shining light on truth, and helping people understand one another.',
    sdgActionIdea: 'Tell a short story (written, audio, or video) highlighting a real problem or unsung hero in your community.',
    summary:
      'Informing, inspiring, and connecting the world through writing, video, podcasts, journalism, broadcasting, and digital media.',
    whoThrivesHere:
      'Curious people who love asking good questions, telling true or inspiring stories, and communicating clearly.',
    examplePaths: [
      {
        id: 'media-journalist',
        title: 'Journalist, Presenter, or Podcaster',
        whatYouDo: 'Ask important questions, uncover the truth about what is happening in the world, and share it clearly.',
        whyYouMightLoveIt: 'You get paid to be curious, talk to fascinating people, and give a voice to stories that matter.',
        helpfulSubjectsAndSkills: ['Literature & Languages', 'Asking Great Questions', 'Clear Speaking & Writing'],
        tinyTestDrive: 'Record a 5-minute voice-note interview with someone interesting in your family or community about a lesson they learned.',
      },
      {
        id: 'media-filmmaker',
        title: 'Filmmaker, Video Producer, or Visual Storyteller',
        whatYouDo: 'Use cameras, editing, sound, and scriptwriting to make documentaries, short films, or inspiring videos.',
        whyYouMightLoveIt: 'You turn ideas in your head into moving pictures that make people laugh, think, or cry.',
        helpfulSubjectsAndSkills: ['Visual Storytelling', 'Phone/Camera Shooting & Editing', 'Teamwork'],
        tinyTestDrive: 'Use your phone to shoot and edit a 60-second story about something happening around you this week.',
      },
      {
        id: 'media-comms',
        title: 'Writer, Author, or Communications Strategist',
        whatYouDo: 'Write books, articles, speeches, or campaigns that help good ideas spread.',
        whyYouMightLoveIt: 'Your words can travel places you have never visited and inspire people you have never met.',
        helpfulSubjectsAndSkills: ['English / Writing', 'Reading Widely', 'Understanding What Moves People'],
        tinyTestDrive: 'Write a short 300-word story or article about an idea you care about and read it out loud to a friend.',
      },
    ],
  },
  {
    id: 'entertainment',
    name: 'Entertainment, Music, Fashion & Creative Arts',
    shortTag: 'Art, Music & Style',
    stream: 'makers',
    sdgBadge: 'SDG 8 & 11 • Creative Culture & Human Dignity',
    worldProblemSolved: 'Bringing joy, beauty, cultural pride, and creative jobs to communities everywhere.',
    sdgActionIdea: 'Use your music, art, fashion, or drama talent to brighten a school, church, or community event this month.',
    summary:
      'Bringing joy, beauty, culture, and creativity into the world through music, fashion, acting, animation, and live events.',
    whoThrivesHere:
      'Imaginative creators who express themselves through sound, style, movement, drawing, or performance.',
    examplePaths: [
      {
        id: 'ent-music-sound',
        title: 'Musician, Music Producer, or Sound Engineer',
        whatYouDo: 'Compose songs, produce beats, record vocals, or engineer live sound for concerts, films, and worship/events.',
        whyYouMightLoveIt: 'Music reaches people’s hearts faster than almost anything else in the world.',
        helpfulSubjectsAndSkills: ['Music & Rhythm', 'Ear for Detail', 'Consistent Daily Practice'],
        tinyTestDrive: 'Spend 30 minutes learning how a favorite song is layered (drums, bass, melody, vocals) or practice one instrument/tool daily for a week.',
      },
      {
        id: 'ent-fashion',
        title: 'Fashion Designer, Stylist, or Textile Creator',
        whatYouDo: 'Sketch, sew, style, and build clothing brands that help people express dignity, culture, and confidence.',
        whyYouMightLoveIt: 'You turn fabric and imagination into something people wear with pride.',
        helpfulSubjectsAndSkills: ['Fine Art & Design', 'Eye for Color & Fit', 'Hands-On Craftsmanship'],
        tinyTestDrive: 'Sketch 3 outfit ideas or restyle existing clothes in a fresh way, and ask a local tailor or designer how they started.',
      },
      {
        id: 'ent-animation-art',
        title: 'Illustrator, Animator, Game Artist, or Actor',
        whatYouDo: 'Bring characters, worlds, illustrations, and stories to life on screen, on stage, or on canvas.',
        whyYouMightLoveIt: 'You build whole worlds from your imagination that entertain and inspire people.',
        helpfulSubjectsAndSkills: ['Drawing, Drama, or Digital Art', 'Observation', 'Storytelling'],
        tinyTestDrive: 'Create one small character sketch, short monologue, or 5-second animation loop this week.',
      },
    ],
  },
  {
    id: 'tech',
    name: 'Science, Technology & Engineering',
    shortTag: 'Tech, Machines & Science',
    stream: 'science',
    sdgBadge: 'SDG 9 & 7 • Smart Innovation & Clean Energy',
    worldProblemSolved: 'Building the technology, clean power, roads, and machines that solve everyday human problems.',
    sdgActionIdea: 'Design a simple tech tool, repair a broken device, or sketch an engineering solution for a problem in your school.',
    summary:
      'Solving real-world problems using computers, software, machines, electricity, civil structures, and scientific discovery.',
    whoThrivesHere:
      'Problem-solvers who love asking "How does this machine, app, or system work—and how can I build a better one?"',
    examplePaths: [
      {
        id: 'tech-software-ai',
        title: 'Software Developer, App Builder, or AI Creator',
        whatYouDo: 'Write instructions for computers to build websites, mobile apps, and smart tools that millions of people can use.',
        whyYouMightLoveIt: 'With just a laptop and curiosity, you can build tools that solve problems anywhere in the world.',
        helpfulSubjectsAndSkills: ['Mathematics & Logic', 'Computer Studies', 'Patience When Fixing Bugs'],
        tinyTestDrive: 'Build a simple 1-page website or small calculator program and show it to a friend.',
      },
      {
        id: 'tech-engineering',
        title: 'Civil, Mechanical, Electrical, or Hardware Engineer',
        whatYouDo: 'Design and build bridges, roads, power systems, machines, robotics, and electronics that keep society running.',
        whyYouMightLoveIt: 'You can point to a real bridge, power system, or machine and say, "I helped build that."',
        helpfulSubjectsAndSkills: ['Physics, Mathematics & Technical Drawing', 'Hands-On Tinkering', 'Safety & Precision'],
        tinyTestDrive: 'Look at a machine, appliance, or bridge near you and research how its main parts work together.',
      },
      {
        id: 'tech-data-science',
        title: 'Data Detective, Scientist, or Cybersecurity Protector',
        whatYouDo: 'Spot hidden patterns in numbers, run scientific experiments, or protect computer networks from harm.',
        whyYouMightLoveIt: 'It feels like being a modern-day detective solving mysteries with facts and logic.',
        helpfulSubjectsAndSkills: ['Mathematics & Sciences', 'Spotting Patterns', 'Logical Thinking'],
        tinyTestDrive: 'Track one habit or number in your life for 7 days (like study hours or sleep) and chart what patterns you notice.',
      },
    ],
  },
  {
    id: 'business',
    name: 'Business, Finance & Entrepreneurship',
    shortTag: 'Business, Money & Ventures',
    stream: 'commercial',
    sdgBadge: 'SDG 1 & 8 • Good Jobs & Ending Poverty',
    worldProblemSolved: 'Creating honest businesses and meaningful jobs so families and communities can prosper.',
    sdgActionIdea: 'Help a small local shopkeeper or youth project organize their numbers, customers, or ideas to grow.',
    summary:
      'Starting businesses, managing money wisely, marketing useful products, and helping organizations grow.',
    whoThrivesHere:
      'Resourceful young people who spot needs around them, enjoy organizing teams, or understand how money and trade work.',
    examplePaths: [
      {
        id: 'biz-entrepreneur',
        title: 'Entrepreneur, Business Founder, or Operations Leader',
        whatYouDo: 'Spot a real problem people have, create a product or service to solve it, and build a team to deliver it.',
        whyYouMightLoveIt: 'You create jobs, solve everyday problems, and build something from nothing.',
        helpfulSubjectsAndSkills: ['Commerce & Business Studies', 'Listening to Customers', 'Courage & Consistency'],
        tinyTestDrive: 'Find one small problem people around you complain about and write down 3 simple ways someone could solve it.',
      },
      {
        id: 'biz-finance',
        title: 'Accountant, Financial Advisor, Banker, or Economist',
        whatYouDo: 'Help families, companies, and nations manage money wisely, invest for the future, and avoid waste.',
        whyYouMightLoveIt: 'Every organization needs someone trustworthy who understands numbers and keeps the finances healthy.',
        helpfulSubjectsAndSkills: ['Accounting, Economics & Mathematics', 'Honesty & Integrity', 'Orderliness'],
        tinyTestDrive: 'Create a simple budget tracking every coin you receive and spend for the next 14 days.',
      },
      {
        id: 'biz-marketing',
        title: 'Brand Builder, Marketer, or Sales Leader',
        whatYouDo: 'Understand what people need and connect them with great products through clear messaging and trust.',
        whyYouMightLoveIt: 'You blend creativity, human psychology, and business growth.',
        helpfulSubjectsAndSkills: ['Commerce & Communication', 'Understanding People', 'Persuasion with Integrity'],
        tinyTestDrive: 'Pick a local business you like and write 3 ideas that would help more people discover and trust them.',
      },
    ],
  },
  {
    id: 'law',
    name: 'Law, Government & Public Service',
    shortTag: 'Justice, Policy & Leadership',
    stream: 'arts',
    sdgBadge: 'SDG 16 • Peace, Fairness & Strong Institutions',
    worldProblemSolved: 'Protecting the vulnerable, defending fairness, and building peaceful, well-run communities.',
    sdgActionIdea: 'Explore a local youth parliament, debate club, or student council initiative that improves school/community fairness.',
    summary:
      'Defending justice, making fair rules, resolving conflicts peacefully, and serving cities and nations.',
    whoThrivesHere:
      'Young people who hate seeing unfairness, love reading and debating ideas, and want to serve their community.',
    examplePaths: [
      {
        id: 'law-legal',
        title: 'Lawyer, Judge, or Legal Advocate',
        whatYouDo: 'Protect people’s rights, explain the law clearly, settle disputes fairly, and stand up for truth.',
        whyYouMightLoveIt: 'Your voice and careful thinking can protect the innocent and bring fairness to complex situations.',
        helpfulSubjectsAndSkills: ['Government, History & Literature', 'Careful Reading & Clear Speaking', 'Fairness & Integrity'],
        tinyTestDrive: 'Pick a current debate in your school or community and write down the 3 strongest arguments on BOTH sides.',
      },
      {
        id: 'law-diplomacy',
        title: 'Diplomat, Public Policy Maker, or Civic Leader',
        whatYouDo: 'Design solutions for public schools, roads, healthcare, and peace between communities or countries.',
        whyYouMightLoveIt: 'Good decisions in public leadership can improve millions of lives at once.',
        helpfulSubjectsAndSkills: ['Government, Economics & History', 'Listening to Different Views', 'Problem-Solving'],
        tinyTestDrive: 'Identify one problem in your neighborhood or school and write a 1-page plan for how leaders could fix it.',
      },
    ],
  },
  {
    id: 'architecture',
    name: 'Architecture, Design & Built World',
    shortTag: 'Buildings, Spaces & Design',
    stream: 'makers',
    sdgBadge: 'SDG 11 • Safe & Sustainable Cities',
    worldProblemSolved: 'Designing safe, welcoming homes, schools, and cities where families and communities can thrive.',
    sdgActionIdea: 'Sketch a redesign for a messy corner of your school, park, or home to make it cleaner, safer, and more welcoming.',
    summary:
      'Designing the homes, schools, cities, furniture, and everyday objects that people live and work in.',
    whoThrivesHere:
      'Visual thinkers who notice how rooms, buildings, posters, and everyday objects look and feel.',
    examplePaths: [
      {
        id: 'arch-architect',
        title: 'Architect, Urban Planner, or Interior Designer',
        whatYouDo: 'Imagine and draw safe, beautiful, and practical buildings, homes, and neighborhoods before they are built.',
        whyYouMightLoveIt: 'You blend art and science to create spaces where families and communities make memories.',
        helpfulSubjectsAndSkills: ['Technical Drawing, Fine Art & Physics/Math', '3D Imagination', 'Attention to Detail'],
        tinyTestDrive: 'Sketch a floor plan of your bedroom or classroom and redraw how you would rearrange it to make it 2x better.',
      },
      {
        id: 'arch-product-graphic',
        title: 'Graphic, Brand, or Product Designer',
        whatYouDo: 'Design logos, books, packaging, apps, or physical products so they are clear, beautiful, and easy to use.',
        whyYouMightLoveIt: 'You make confusing things simple and ordinary things beautiful.',
        helpfulSubjectsAndSkills: ['Visual Art & Design', 'Empathy for the User', 'Neatness & Taste'],
        tinyTestDrive: 'Find a poster, book cover, or sign that looks confusing and sketch a cleaner, clearer version of it.',
      },
    ],
  },
  {
    id: 'agriculture',
    name: 'Agriculture, Food Systems & Environment',
    shortTag: 'Food, Nature & Earth',
    stream: 'science',
    sdgBadge: 'SDG 2, 13 & 15 • Zero Hunger & Caring for the Earth',
    worldProblemSolved: 'Making sure every family has nutritious food to eat while protecting our soil, water, and climate.',
    sdgActionIdea: 'Start a small garden patch, plant a tree, or help reduce food and plastic waste in your home or school.',
    summary:
      'Feeding nations, innovating how food is grown and processed, and caring for land, water, and clean energy.',
    whoThrivesHere:
      'People who love nature, biology, practical outdoor work, or building smart agribusinesses that feed communities.',
    examplePaths: [
      {
        id: 'agri-modern',
        title: 'Modern Agribusiness Leader or Agronomist',
        whatYouDo: 'Use modern science, smart irrigation, and business skills to grow food and run profitable farms or food supply chains.',
        whyYouMightLoveIt: 'Everyone needs to eat every day—feeding people well is one of the noblest and most essential callings on earth.',
        helpfulSubjectsAndSkills: ['Agricultural Science, Biology & Commerce', 'Practical Problem-Solving', 'Patience & Consistency'],
        tinyTestDrive: 'Plant and care for a small herb, vegetable, or plant for 30 days, or visit a local farm/market to ask how food gets from soil to table.',
      },
      {
        id: 'agri-environment',
        title: 'Food Scientist, Environmentalist, or Renewable Energy Specialist',
        whatYouDo: 'Develop nutritious, longer-lasting foods or build clean solar, water, and recycling systems.',
        whyYouMightLoveIt: 'You protect the earth and improve health for future generations.',
        helpfulSubjectsAndSkills: ['Chemistry, Biology & Geography', 'Scientific Curiosity', 'Stewardship'],
        tinyTestDrive: 'Read the ingredient label on 5 foods in your kitchen and research how one of them is preserved and packaged.',
      },
    ],
  },
  {
    id: 'sports',
    name: 'Sports, Athletics & Human Performance',
    shortTag: 'Sports, Coaching & Fitness',
    stream: 'makers',
    sdgBadge: 'SDG 3 & 5 • Healthy Youth, Unity & Opportunity',
    worldProblemSolved: 'Building strong bodies, disciplined minds, and united communities through sport and fitness.',
    sdgActionIdea: 'Organize a friendly weekend game or fitness session that brings younger kids or classmates together.',
    summary:
      'Inspiring excellence, teamwork, discipline, and physical health through athletics, coaching, sports medicine, and sports management.',
    whoThrivesHere:
      'Energetic, disciplined team players who love movement, competition, fitness, and bringing out the best in others.',
    examplePaths: [
      {
        id: 'sports-coach-perf',
        title: 'Athlete, Sports Coach, or Fitness Trainer',
        whatYouDo: 'Train the body and mind for peak performance, teach teamwork, and help people grow stronger and healthier.',
        whyYouMightLoveIt: 'You see people transform physically and mentally through daily discipline.',
        helpfulSubjectsAndSkills: ['Physical Education & Biology', 'Self-Discipline', 'Encouraging Teammates'],
        tinyTestDrive: 'Lead a 15-minute warm-up, drill, or workout routine for yourself or a small group of friends 3 times this week.',
      },
      {
        id: 'sports-physio-mgmt',
        title: 'Sports Physiotherapist, Sports Manager, or Analyst',
        whatYouDo: 'Help injured athletes recover, manage sports teams and events, or analyze game performance.',
        whyYouMightLoveIt: 'You stay right at the heart of the sports world using science, strategy, or business.',
        helpfulSubjectsAndSkills: ['Biology, Business, or Data', 'Teamwork', 'Calm Under Pressure'],
        tinyTestDrive: 'Watch a game this week not just as a fan, but with a notebook—writing down how the coach makes substitutions and tactical adjustments.',
      },
    ],
  },
  {
    id: 'impact',
    name: 'Community, Faith & Social Impact',
    shortTag: 'People, Purpose & Service',
    stream: 'arts',
    sdgBadge: 'SDG 1 & 10 • Lifting the Vulnerable & Restoring Hope',
    worldProblemSolved: 'Walking alongside hurting or overlooked people so no one in our community is left behind.',
    sdgActionIdea: 'Gather 2 or 3 friends to visit, encourage, or practically help a family or group in need this month.',
    summary:
      'Healing brokenness, guiding hearts, leading non-profits or ministries, and lifting up vulnerable communities.',
    whoThrivesHere:
      'Compassionate, conviction-driven people who feel happiest when lifting others up and building strong communities.',
    examplePaths: [
      {
        id: 'impact-counselor',
        title: 'Counselor, Social Worker, or Family/Youth Advocate',
        whatYouDo: 'Walk alongside people going through hard seasons, helping them find healing, wisdom, and practical support.',
        whyYouMightLoveIt: 'You become a safe harbor for people who feel unseen or overwhelmed.',
        helpfulSubjectsAndSkills: ['Deep Listening & Empathy', 'Emotional Maturity', 'Trustworthiness'],
        tinyTestDrive: 'Practice giving your full, undivided attention to someone who needs to talk this week—listening twice as much as you speak.',
      },
      {
        id: 'impact-nonprofit',
        title: 'Social Enterprise Founder, Ministry Leader, or Community Organizer',
        whatYouDo: 'Mobilize volunteers, resources, and faith/community programs to solve real problems like poverty, literacy, or youth mentorship.',
        whyYouMightLoveIt: 'Your daily work is 100% tied to purpose, service, and lasting human impact.',
        helpfulSubjectsAndSkills: ['Leadership & Communication', 'Organizing People', 'Compassion & Integrity'],
        tinyTestDrive: 'Organize 3 friends to do one small, practical act of service in your school, church, or neighborhood this month.',
      },
    ],
  },
  {
    id: 'hospitality',
    name: 'Hospitality, Culinary, Travel & Skilled Crafts',
    shortTag: 'Culinary, Travel & Craft',
    stream: 'makers',
    sdgBadge: 'SDG 8 & 12 • Welcoming Spaces & Responsible Craft',
    worldProblemSolved: 'Bringing people together across cultures through nourishing food, safe travel, and master craftsmanship.',
    sdgActionIdea: 'Prepare a meal or craft something useful with zero waste, and share it with someone who needs encouragement.',
    summary:
      'Creating unforgettable food, welcoming spaces, safe travel experiences, and master-level practical crafts.',
    whoThrivesHere:
      'Hands-on creators and warm hosts who love food, travel, aviation, events, or practical craftsmanship.',
    examplePaths: [
      {
        id: 'hosp-culinary',
        title: 'Chef, Baker, Culinary Creator, or Hospitality Leader',
        whatYouDo: 'Create delicious food, run welcoming restaurants, hotels, or events, and make guests feel cared for.',
        whyYouMightLoveIt: 'Food and hospitality bring people together immediately and create instant joy.',
        helpfulSubjectsAndSkills: ['Food & Nutrition / Home Economics', 'Creativity & Cleanliness', 'Warmth with People'],
        tinyTestDrive: 'Learn to cook or bake one dish from scratch this week, paying attention to flavor, presentation, and timing.',
      },
      {
        id: 'hosp-aviation-craft',
        title: 'Pilot, Aviation Specialist, Logistics Coordinator, or Master Craftsman',
        whatYouDo: 'Fly aircraft, move people and goods safely across the world, or master a high-skill practical trade.',
        whyYouMightLoveIt: 'You do hands-on, high-responsibility work where skill and precision matter every day.',
        helpfulSubjectsAndSkills: ['Geography, Physics & Mathematics', 'Focus & Discipline', 'Hands-On Skill'],
        tinyTestDrive: 'Research the exact training path for a pilot or master craftsperson in your country and write down the first 3 steps.',
      },
    ],
  },
];

// ---------------------------------------------------------------------------
// 2. SIMPLE, RELATABLE DISCOVERY SURVEY (Step 1: Broad Wiring)
// ---------------------------------------------------------------------------

export interface SimpleQuestion {
  id: string;
  stream: StreamId;
  relatedSpheres: string[];
  tag: string;
  prompt: string;
}

export const SIMPLE_DISCOVERY_QUESTIONS: SimpleQuestion[] = [
  // Science & Discovery Stream
  {
    id: 'q1',
    stream: 'science',
    relatedSpheres: ['health', 'agriculture'],
    tag: 'Health & Living Things',
    prompt: 'I am curious about how the human body, medicine, nutrition, or living things work.',
  },
  {
    id: 'q2',
    stream: 'science',
    relatedSpheres: ['tech'],
    tag: 'Technology & Logic',
    prompt: 'I enjoy figuring out how computers, apps, gadgets, or scientific puzzles work behind the scenes.',
  },
  {
    id: 'q3',
    stream: 'science',
    relatedSpheres: ['health', 'impact'],
    tag: 'Helping People Heal',
    prompt: 'When someone is sick, hurting, or stressed, I naturally want to care for them and help them feel better.',
  },
  {
    id: 'q4',
    stream: 'science',
    relatedSpheres: ['agriculture', 'tech'],
    tag: 'Nature & Earth',
    prompt: 'I care about nature, farming, food, animals, or finding clean ways to power and protect our world.',
  },

  // Arts, Media & Humanities Stream
  {
    id: 'q5',
    stream: 'arts',
    relatedSpheres: ['education', 'impact'],
    tag: 'Teaching & Explaining',
    prompt: 'I feel happy when I explain something to a friend or younger person and see their face light up because they understood it.',
  },
  {
    id: 'q6',
    stream: 'arts',
    relatedSpheres: ['media', 'entertainment'],
    tag: 'Stories, Writing & Media',
    prompt: 'I love telling stories—through writing, speaking, making videos, taking photos, or sharing ideas.',
  },
  {
    id: 'q7',
    stream: 'arts',
    relatedSpheres: ['law', 'impact'],
    tag: 'Fairness & Justice',
    prompt: 'It bothers me deeply when people are treated unfairly, and I like speaking up for truth and good rules.',
  },
  {
    id: 'q8',
    stream: 'arts',
    relatedSpheres: ['impact', 'education'],
    tag: 'Listening & Encouraging',
    prompt: 'Friends often open up to me about their problems because they know I will listen and encourage them.',
  },

  // Commercial, Business & Leadership Stream
  {
    id: 'q9',
    stream: 'commercial',
    relatedSpheres: ['business'],
    tag: 'Business & Starting Things',
    prompt: 'I often notice things people need and think, "Someone could start a great business or project doing that!"',
  },
  {
    id: 'q10',
    stream: 'commercial',
    relatedSpheres: ['business', 'law'],
    tag: 'Leading & Organizing',
    prompt: 'When a group has a goal to reach, I naturally step in to help organize the plan and keep everyone moving.',
  },
  {
    id: 'q11',
    stream: 'commercial',
    relatedSpheres: ['business'],
    tag: 'Money, Numbers & Planning',
    prompt: 'I like keeping things neat and organized—whether it is planning a budget, tracking numbers, or making a schedule.',
  },
  {
    id: 'q12',
    stream: 'commercial',
    relatedSpheres: ['business', 'media'],
    tag: 'Connecting & Persuading',
    prompt: 'I enjoy meeting new people, sharing ideas enthusiastically, and convincing others to join a good cause or project.',
  },

  // Hands-On Engineering, Craft & Makers Stream
  {
    id: 'q13',
    stream: 'makers',
    relatedSpheres: ['entertainment', 'architecture'],
    tag: 'Art, Music, Style & Design',
    prompt: 'I love expressing creativity through music, drawing, fashion, decorating spaces, or visual design.',
  },
  {
    id: 'q14',
    stream: 'makers',
    relatedSpheres: ['architecture', 'tech'],
    tag: 'Building & Fixing Things',
    prompt: 'I prefer building, sketching, or fixing real things with my hands rather than just reading long textbooks.',
  },
  {
    id: 'q15',
    stream: 'makers',
    relatedSpheres: ['sports'],
    tag: 'Sports, Movement & Teamwork',
    prompt: 'I feel most alive when I am active—playing sports, training, coaching, or pushing my physical limits.',
  },
  {
    id: 'q16',
    stream: 'makers',
    relatedSpheres: ['hospitality'],
    tag: 'Food, Hosting & Travel',
    prompt: 'I enjoy cooking, baking, organizing welcoming events, or exploring travel and aviation.',
  },
];

// ---------------------------------------------------------------------------
// 3. WORK STYLES & LIFE-LONG SKILLS (Written Simply for Youth)
// ---------------------------------------------------------------------------

const YOUTH_WORK_STYLES = [
  {
    style: '1. Joining an Established Organization (Hospitals, Schools, Big Companies)',
    whatItFeelsLike:
      'Like joining a big, experienced sports club with clear rules, coaches, and older teammates who show you the ropes.',
    whyPeopleLikeIt: 'Clear steps to grow, steady support, and experienced mentors to learn from.',
    tinyExperiment: 'Visit or talk to someone working in a well-known hospital, school, bank, or firm and ask what their typical Monday looks like.',
  },
  {
    style: '2. Joining a Young, Fast-Moving Team (Startups & Growing Projects)',
    whatItFeelsLike:
      'Like building a treehouse with a small group of energetic friends—everyone wears many hats and learns super fast.',
    whyPeopleLikeIt: 'You get to try many roles early on and see your ideas come to life quickly.',
    tinyExperiment: 'Help a small local business, youth team, or new project solve one practical problem this month.',
  },
  {
    style: '3. Being an Independent Specialist or Creator (Freelancing & Craft)',
    whatItFeelsLike:
      'You master a valuable skill—like design, writing, coding, photography, tailoring, or tutoring—and people hire you directly for projects.',
    whyPeopleLikeIt: 'Freedom to choose your projects and earn directly from your craft.',
    tinyExperiment: 'Offer one skill you are good at (like tutoring, designing a flyer, baking, or editing a video) to 2 people you know.',
  },
  {
    style: '4. Working Remotely Across the World',
    whatItFeelsLike:
      'Using your laptop and internet to work with teams in other cities or countries without leaving home.',
    whyPeopleLikeIt: 'Global opportunities and the flexibility to work from anywhere.',
    tinyExperiment: 'Practice explaining your ideas clearly in writing and complete a small online course or project with people from other places.',
  },
  {
    style: '5. Serving in Community, Public Service, or Ministry',
    whatItFeelsLike:
      'Waking up every day knowing your main job is to lift people up, shape fair policies, or serve your community.',
    whyPeopleLikeIt: 'Deep meaning, strong values, and changing real lives on the ground.',
    tinyExperiment: 'Volunteer for 4 weeks in a youth group, community outreach, school club, or church team.',
  },
  {
    style: '6. Starting Your Own Business or Venture',
    whatItFeelsLike:
      'Spotting a problem around you, creating the solution yourself, and building a business or organization from scratch.',
    whyPeopleLikeIt: 'Ownership, creativity, and building something that creates opportunities for others.',
    tinyExperiment: 'Start a tiny weekend project that solves a real need for 5 people in your school or neighborhood.',
  },
];

// ---------------------------------------------------------------------------
// 4. TASKS & NOTES INTERFACES
// ---------------------------------------------------------------------------

export interface StudioTask {
  id: string;
  title: string;
  description: string;
  status: 'todo' | 'in_progress' | 'done';
  horizon: 'ThisMonth' | 'Next3Months' | 'Year1' | 'Year2to3';
  priority: 'high' | 'medium' | 'low';
}

export interface StudioNote {
  id: string;
  title: string;
  content: string;
  type: 'wiring' | 'spheres' | 'people_chat' | 'tiny_habit' | 'sdg_mission';
  updatedAt: string;
}

const DEFAULT_STARTER_TASKS: StudioTask[] = [
  {
    id: 'seed-1',
    title: 'Complete Step 1: My Natural Wiring Survey',
    description: 'Answer the 16 simple questions to see which Broad Stream and Spheres of Influence fit how I am wired.',
    status: 'in_progress',
    horizon: 'ThisMonth',
    priority: 'high',
  },
  {
    id: 'seed-2',
    title: 'Pick My Top 2 or 3 Spheres of Influence & Global Mission (SDGs)',
    description: 'Choose the worlds (like Health, Education, Media, Tech, Business, Arts, Sports, or Law) and the global problem I care about solving.',
    status: 'todo',
    horizon: 'ThisMonth',
    priority: 'high',
  },
  {
    id: 'seed-3',
    title: 'Spot 1 Real Problem in My School or Community Connected to My SDG Mission',
    description: 'Look around my school or neighborhood and write down 3 small ways young people could make that problem 1% better.',
    status: 'todo',
    horizon: 'ThisMonth',
    priority: 'high',
  },
  {
    id: 'seed-4',
    title: 'Have a 15-Minute Chat with Someone Doing a Job I Admire',
    description: 'Ask them: "How did you discover this path, and what do you actually do on a normal day?"',
    status: 'todo',
    horizon: 'Next3Months',
    priority: 'high',
  },
  {
    id: 'seed-5',
    title: 'Try One 7-Day Tiny Test Drive From My Favorite Path',
    description: 'Spend 15 minutes a day for one week trying a small hands-on activity from my #1 path.',
    status: 'todo',
    horizon: 'Next3Months',
    priority: 'medium',
  },
  {
    id: 'seed-6',
    title: 'Explore 1 Youth Fellowship, Competition, or Scholarship Tied to My SDG',
    description: 'Look up opportunities (like youth innovation challenges or scholarships) that support young people solving my chosen SDG problem.',
    status: 'todo',
    horizon: 'Year1',
    priority: 'high',
  },
];

const DEFAULT_STARTER_NOTES: StudioNote[] = [
  {
    id: 'note-1',
    title: 'What Makes Me Lose Track of Time? (My Natural Wiring)',
    type: 'wiring',
    updatedAt: new Date().toISOString(),
    content: `1. ACTIVITIES I ENJOY EVEN WHEN NOBODY FORCES ME:\n- \n\n2. THINGS FRIENDS OR FAMILY OFTEN THANK ME FOR HELPING WITH:\n- \n\n3. SUBJECTS OR TOPICS I ACTUALLY LIKE LEARNING ABOUT:\n- `,
  },
  {
    id: 'note-2',
    title: 'My Global Mission (The Problem in the World I Want to Help Solve)',
    type: 'sdg_mission',
    updatedAt: new Date().toISOString(),
    content: `1. WHAT PROBLEM IN MY COMMUNITY OR THE WORLD BREAKS MY HEART OR EXCITES ME TO SOLVE?\n(e.g., Sickness, Poor Education, Hunger, Unemployment, Injustice, Climate/Waste):\n- \n\n2. WHICH SDG & SPHERE OF INFLUENCE CONNECTS TO THIS?\n- \n\n3. ONE SMALL WAY I CAN START HELPING RIGHT NOW AT MY AGE:\n- `,
  },
  {
    id: 'note-3',
    title: 'Notes From Talking to Someone in a Field I Admire',
    type: 'people_chat',
    updatedAt: new Date().toISOString(),
    content: `PERSON I SPOKE WITH & WHAT THEY DO:\n- \n\nWHAT SURPRISED ME ABOUT THEIR DAILY WORK:\n- \n\nTHE BEST ADVICE THEY GAVE ME:\n- `,
  },
];

// ---------------------------------------------------------------------------
// 5. MAIN COMPONENT
// ---------------------------------------------------------------------------

export default function CareerStudioClient() {
  const [activeTab, setActiveTab] = useState<
    | 'step1_wiring'
    | 'step2_spheres'
    | 'step3_paths'
    | 'step4_styles'
    | 'step5_habits'
    | 'step6_mentor'
    | 'step7_blueprint'
  >('step1_wiring');

  // Fundamental Starting Point: Name & Life Stage
  const [studentName, setStudentName] = useState<string>('');
  const [lifeStage, setLifeStage] = useState<LifeStageId>('senior_school');

  // Persistent State
  const [surveyAnswers, setSurveyAnswers] = useState<Record<string, number>>({});
  const [selectedSpheres, setSelectedSpheres] = useState<string[]>(['health', 'education', 'tech']);
  const [favoritePathIds, setFavoritePathIds] = useState<string[]>(['health-clinical', 'edu-teacher', 'tech-software-ai']);
  const [tasks, setTasks] = useState<StudioTask[]>(DEFAULT_STARTER_TASKS);
  const [notes, setNotes] = useState<StudioNote[]>(DEFAULT_STARTER_NOTES);
  const [skillLevels, setSkillLevels] = useState<Record<string, number>>({
    'Speaking Clearly & Listening Well to People': 3,
    'Writing & Telling Clear Stories': 3,
    'Solving Problems Calmly Step-by-Step': 3,
    'Being Comfortable with Computers & Digital Tools': 3,
    'Understanding People’s Feelings & Working in a Team': 3,
    'Staying Consistent with Small Daily Habits': 2,
  });

  // Simple Choice Narrower State ("When You Like Too Many Things")
  const [comparePaths, setComparePaths] = useState([
    { name: 'Idea #1 (e.g., Doctor or Health Leader)', fun: 9, gift: 8, helps: 9, future: 9 },
    { name: 'Idea #2 (e.g., Filmmaker or Storyteller)', fun: 9, gift: 8, helps: 8, future: 8 },
    { name: 'Idea #3 (e.g., Software or Engineer)', fun: 7, gift: 8, helps: 8, future: 9 },
  ]);

  // Task Form State
  const [horizonFilter, setHorizonFilter] = useState<string>('ALL');
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskDesc, setNewTaskDesc] = useState('');
  const [newTaskHorizon, setNewTaskHorizon] = useState<StudioTask['horizon']>('ThisMonth');

  // Notes State
  const [activeNoteId, setActiveNoteId] = useState<string>('note-1');
  const [newNoteTitle, setNewNoteTitle] = useState('');
  const [newNoteType, setNewNoteType] = useState<StudioNote['type']>('wiring');

  // AI Friendly Mentor State
  const [coachMode, setCoachMode] = useState<'wiring' | 'spheres' | 'narrow' | 'habits' | 'sdg' | 'subjects'>('wiring');
  const [coachInput, setCoachInput] = useState('');
  const [coachReply, setCoachReply] = useState('');
  const [coachLoading, setCoachLoading] = useState(false);

  // Blueprint Sharing & Save State
  const [blueprintRefCode, setBlueprintRefCode] = useState<string>('');
  const [blueprintStatusMsg, setBlueprintStatusMsg] = useState<string>('');
  const [savingBlueprint, setSavingBlueprint] = useState<boolean>(false);
  const [copiedSummary, setCopiedSummary] = useState<boolean>(false);

  // "Read This First" Guide State (Collapsible Orientation Guide at the beginning)
  const [showReadFirstGuide, setShowReadFirstGuide] = useState<boolean>(false);

  // "My Season of Conviction" (6-to-12 Month Focused Commitment)
  const [convictionFocus, setConvictionFocus] = useState<string>('');
  const [convictionWhy, setConvictionWhy] = useState<string>('');

  // Custom User-Created Paths (Because 10,000+ paths exist beyond our sample cards!)
  const [customPaths, setCustomPaths] = useState<CustomUserPath[]>([]);
  const [customTitle, setCustomTitle] = useState<string>('');
  const [customSphereId, setCustomSphereId] = useState<string>('health');
  const [customTrackType, setCustomTrackType] = useState<TrackType>('flexible');
  const [customWhatYouDo, setCustomWhatYouDo] = useState<string>('');
  const [customSubjects, setCustomSubjects] = useState<string>('');
  const [customTestDrive, setCustomTestDrive] = useState<string>('');

  // Load saved state from localStorage
  useEffect(() => {
    try {
      const sName = localStorage.getItem('pcd_youth_name');
      if (sName) setStudentName(sName);

      const sStage = localStorage.getItem('pcd_youth_stage') as LifeStageId | null;
      if (sStage && LIFE_STAGES[sStage]) setLifeStage(sStage);

      const sRef = localStorage.getItem('pcd_youth_ref_code');
      if (sRef) setBlueprintRefCode(sRef);

      const sConvFocus = localStorage.getItem('pcd_youth_conviction_focus');
      if (sConvFocus) setConvictionFocus(sConvFocus);

      const sConvWhy = localStorage.getItem('pcd_youth_conviction_why');
      if (sConvWhy) setConvictionWhy(sConvWhy);

      const sCustomPaths = localStorage.getItem('pcd_youth_custom_paths');
      if (sCustomPaths) setCustomPaths(JSON.parse(sCustomPaths));

      const sSurvey = localStorage.getItem('pcd_youth_survey');
      if (sSurvey) setSurveyAnswers(JSON.parse(sSurvey));

      const sSpheres = localStorage.getItem('pcd_youth_spheres');
      if (sSpheres) setSelectedSpheres(JSON.parse(sSpheres));

      const sFavs = localStorage.getItem('pcd_youth_fav_paths');
      if (sFavs) setFavoritePathIds(JSON.parse(sFavs));

      const sTasks = localStorage.getItem('pcd_youth_tasks');
      if (sTasks) setTasks(JSON.parse(sTasks));

      const sNotes = localStorage.getItem('pcd_youth_notes');
      if (sNotes) setNotes(JSON.parse(sNotes));

      const sSkills = localStorage.getItem('pcd_youth_skills');
      if (sSkills) setSkillLevels(JSON.parse(sSkills));
    } catch (e) {
      console.error('Could not load saved state:', e);
    }
  }, []);

  // Save state changes
  useEffect(() => {
    localStorage.setItem('pcd_youth_name', studentName);
  }, [studentName]);

  useEffect(() => {
    localStorage.setItem('pcd_youth_stage', lifeStage);
  }, [lifeStage]);

  useEffect(() => {
    localStorage.setItem('pcd_youth_conviction_focus', convictionFocus);
  }, [convictionFocus]);

  useEffect(() => {
    localStorage.setItem('pcd_youth_conviction_why', convictionWhy);
  }, [convictionWhy]);

  useEffect(() => {
    localStorage.setItem('pcd_youth_custom_paths', JSON.stringify(customPaths));
  }, [customPaths]);

  useEffect(() => {
    if (Object.keys(surveyAnswers).length > 0) {
      localStorage.setItem('pcd_youth_survey', JSON.stringify(surveyAnswers));
    }
  }, [surveyAnswers]);

  useEffect(() => {
    localStorage.setItem('pcd_youth_spheres', JSON.stringify(selectedSpheres));
  }, [selectedSpheres]);

  useEffect(() => {
    localStorage.setItem('pcd_youth_fav_paths', JSON.stringify(favoritePathIds));
  }, [favoritePathIds]);

  useEffect(() => {
    localStorage.setItem('pcd_youth_tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem('pcd_youth_notes', JSON.stringify(notes));
  }, [notes]);

  useEffect(() => {
    localStorage.setItem('pcd_youth_skills', JSON.stringify(skillLevels));
  }, [skillLevels]);

  // Add Custom Path in Step 3 (in-place, no tab jumping)
  const handleAddCustomPath = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customTitle.trim()) return;
    const id = `custom-${Date.now()}`;
    const created: CustomUserPath = {
      id,
      sphereId: customSphereId,
      title: customTitle.trim(),
      trackType: customTrackType,
      whatYouDo:
        customWhatYouDo.trim() ||
        `Serving people and solving real problems through ${customTitle.trim()}.`,
      helpfulSubjectsAndSkills: customSubjects
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      tinyTestDrive:
        customTestDrive.trim() ||
        `Talk to one person who works in ${customTitle.trim()} or watch a day-in-the-life documentary this week.`,
    };
    setCustomPaths((prev) => [created, ...prev]);
    setFavoritePathIds((prev) => [id, ...prev]);
    setCustomTitle('');
    setCustomWhatYouDo('');
    setCustomSubjects('');
    setCustomTestDrive('');
  };

  const deleteCustomPath = (id: string) => {
    setCustomPaths((prev) => prev.filter((p) => p.id !== id));
    setFavoritePathIds((prev) => prev.filter((pid) => pid !== id));
  };

  // ---------------------------------------------------------------------------
  // COMPUTED STREAM & SPHERE ALIGNMENT (Step 1 -> Step 2 -> Step 3)
  // ---------------------------------------------------------------------------
  const wiringProfile = useMemo(() => {
    const streamTotals: Record<StreamId, number> = {
      science: 0,
      arts: 0,
      commercial: 0,
      makers: 0,
    };

    const sphereBoosts: Record<string, number> = {};
    SPHERES_OF_INFLUENCE.forEach((s) => {
      sphereBoosts[s.id] = 0;
    });

    SIMPLE_DISCOVERY_QUESTIONS.forEach((q) => {
      const val = surveyAnswers[q.id] ?? 3;
      streamTotals[q.stream] += val * 5; // 4 questions * 5 * 5 = 100 max per stream
      q.relatedSpheres.forEach((spId) => {
        sphereBoosts[spId] = (sphereBoosts[spId] || 0) + val;
      });
    });

    const sortedStreams = (Object.entries(streamTotals) as [StreamId, number][]).sort(
      (a, b) => b[1] - a[1],
    );
    const primaryStream = sortedStreams[0][0];
    const secondaryStream = sortedStreams[1][0];

    const recommendedSpheres = [...SPHERES_OF_INFLUENCE]
      .map((sp) => {
        const streamScore = streamTotals[sp.stream] || 60;
        const boost = (sphereBoosts[sp.id] || 6) * 5;
        const matchPct = Math.min(98, Math.max(55, Math.round(streamScore * 0.65 + boost * 0.35)));
        return { ...sp, matchPct };
      })
      .sort((a, b) => b.matchPct - a.matchPct);

    return {
      streamTotals,
      primaryStream,
      secondaryStream,
      recommendedSpheres,
      answeredCount: Object.keys(surveyAnswers).length,
    };
  }, [surveyAnswers]);

  // Navigate between steps and scroll to top smoothly
  const goToStep = (
    step:
      | 'step1_wiring'
      | 'step2_spheres'
      | 'step3_paths'
      | 'step4_styles'
      | 'step5_habits'
      | 'step6_mentor'
      | 'step7_blueprint',
  ) => {
    setActiveTab(step);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Toggle Sphere Selection
  const toggleSphere = (id: string) => {
    setSelectedSpheres((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id],
    );
  };

  // Toggle Favorite Path
  const toggleFavoritePath = (id: string) => {
    setFavoritePathIds((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id],
    );
  };

  // Add Tiny Test Drive or SDG Action directly to Tasks (in-place, without hijacking current tab)
  const addQuickTask = (title: string, description: string, horizon: StudioTask['horizon'] = 'ThisMonth') => {
    setTasks((prev) => {
      if (prev.some((t) => t.title === title)) return prev;
      const newTask: StudioTask = {
        id: `task-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
        title,
        description,
        status: 'todo',
        horizon,
        priority: 'high',
      };
      return [newTask, ...prev];
    });
  };

  // Add all 3 Stage-Specific Starter Habits (in Step 5)
  const addStageStarterHabits = () => {
    const stageInfo = LIFE_STAGES[lifeStage];
    setTasks((prev) => {
      const existingTitles = new Set(prev.map((t) => t.title));
      const created: StudioTask[] = stageInfo.stageStarterHabits
        .map((h, i) => ({
          id: `stage-${lifeStage}-${Date.now()}-${i}`,
          title: `[${stageInfo.ageRange}] ${h.title}`,
          description: h.description,
          status: 'todo' as const,
          horizon: h.horizon,
          priority: 'high' as const,
        }))
        .filter((item) => !existingTitles.has(item.title));
      return [...created, ...prev];
    });
  };

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    const created: StudioTask = {
      id: `task-${Date.now()}`,
      title: newTaskTitle.trim(),
      description: newTaskDesc.trim() || 'My personal discovery habit or step.',
      status: 'todo',
      horizon: newTaskHorizon,
      priority: 'high',
    };
    setTasks((prev) => [created, ...prev]);
    setNewTaskTitle('');
    setNewTaskDesc('');
  };

  const cycleTaskStatus = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id !== id) return t;
        const next: StudioTask['status'] =
          t.status === 'todo' ? 'in_progress' : t.status === 'in_progress' ? 'done' : 'todo';
        return { ...t, status: next };
      }),
    );
  };

  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const handleCreateNote = (
    templateType?: StudioNote['type'],
    customTitle?: string,
    customBody?: string,
  ) => {
    const typeToUse = templateType || newNoteType;
    const templates: Record<StudioNote['type'], string> = {
      wiring: `WHAT MAKES ME LOSE TRACK OF TIME?\n\n1. Things I love doing even when nobody pays or forces me:\n\n2. Topics I love watching, reading, or talking about:\n\n3. How I love helping people around me:`,
      spheres: `EXPLORING MY SPHERES OF INFLUENCE\n\n• My #1 Favorite Sphere (e.g., Health, Media, Education, Tech, Business, Arts, Law, Sports):\n• My #2 Favorite Sphere:\n• How could I combine both of these worlds?`,
      sdg_mission: `MY GLOBAL MISSION (THE PROBLEM I WANT TO HELP SOLVE)\n\n• Which world problem do I care about most? (e.g., SDG 3 Health, SDG 4 Education, SDG 2 Hunger, SDG 8 Good Jobs, SDG 9 Innovation, SDG 16 Fairness):\n• Why does this problem matter to my heart?\n• One small way I can help solve it in my school or community this month:`,
      people_chat: `NOTES FROM TALKING TO SOMEONE I ADMIRE\n\n• Person & What They Do:\n• What a normal day looks like for them:\n• What they told me to focus on at my age:`,
      tiny_habit: `MY 30-DAY TINY HABIT & EXPERIMENT\n\n• What path or skill I am testing this month:\n• My 15-minute daily/weekly habit:\n• How it feels so far (what I love vs what I don't):`,
    };

    const note: StudioNote = {
      id: `note-${Date.now()}`,
      title: customTitle || newNoteTitle.trim() || 'My New Discovery Note',
      type: typeToUse,
      content: customBody || templates[typeToUse],
      updatedAt: new Date().toISOString(),
    };
    setNotes((prev) => [note, ...prev]);
    setActiveNoteId(note.id);
    setNewNoteTitle('');
  };

  const updateActiveNoteContent = (content: string) => {
    setNotes((prev) =>
      prev.map((n) =>
        n.id === activeNoteId ? { ...n, content, updatedAt: new Date().toISOString() } : n,
      ),
    );
  };

  const deleteNote = (id: string) => {
    setNotes((prev) => {
      const remaining = prev.filter((n) => n.id !== id);
      if (activeNoteId === id && remaining.length > 0) {
        setActiveNoteId(remaining[0].id);
      }
      return remaining;
    });
  };

  const handleRunCoach = async () => {
    if (!coachInput.trim()) return;
    setCoachLoading(true);
    try {
      const chosenSpheresInfo = SPHERES_OF_INFLUENCE.filter((s) =>
        selectedSpheres.includes(s.id),
      )
        .map((s) => `${s.name} (${s.sdgBadge})`)
        .join(', ');

      const stageInfo = LIFE_STAGES[lifeStage];

      const res = await fetch('/api/career-coach', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: coachMode,
          input: coachInput,
          profileContext: `Student Name: ${studentName || 'Young Explorer'}. Current Life Stage: ${stageInfo.title} (${stageInfo.ageRange} - ${stageInfo.subtitle}). Top Broad Stream: ${BROAD_STREAMS[wiringProfile.primaryStream].name} + ${BROAD_STREAMS[wiringProfile.secondaryStream].name}. Chosen Spheres & SDG Missions: ${chosenSpheresInfo}.`,
        }),
      });
      const data = await res.json();
      setCoachReply(data.reply || 'No response generated.');
    } catch {
      setCoachReply('Could not reach the AI Mentor right now. Please try again.');
    } finally {
      setCoachLoading(false);
    }
  };

  const exportDiscoveryJson = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      studentName,
      lifeStage,
      blueprintRefCode,
      convictionFocus,
      convictionWhy,
      customPaths,
      surveyAnswers,
      wiringProfile,
      selectedSpheres,
      favoritePathIds,
      tasks,
      notes,
      skillLevels,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `my-career-blueprint-${(studentName || 'explorer').toLowerCase().replace(/\s+/g, '-')}-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const importDiscoveryJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(String(ev.target?.result || '{}'));
        if (parsed.studentName !== undefined) setStudentName(parsed.studentName);
        if (parsed.lifeStage && LIFE_STAGES[parsed.lifeStage as LifeStageId]) setLifeStage(parsed.lifeStage);
        if (parsed.convictionFocus !== undefined) setConvictionFocus(parsed.convictionFocus);
        if (parsed.convictionWhy !== undefined) setConvictionWhy(parsed.convictionWhy);
        if (Array.isArray(parsed.customPaths)) setCustomPaths(parsed.customPaths);
        if (parsed.surveyAnswers) setSurveyAnswers(parsed.surveyAnswers);
        if (Array.isArray(parsed.selectedSpheres)) setSelectedSpheres(parsed.selectedSpheres);
        if (Array.isArray(parsed.favoritePathIds)) setFavoritePathIds(parsed.favoritePathIds);
        if (Array.isArray(parsed.tasks)) setTasks(parsed.tasks);
        if (Array.isArray(parsed.notes)) setNotes(parsed.notes);
        if (parsed.skillLevels) setSkillLevels(parsed.skillLevels);
        setBlueprintStatusMsg('Loaded your saved Blueprint file successfully!');
      } catch {
        setBlueprintStatusMsg('Could not read that file. Please select a valid .json Blueprint file.');
      }
    };
    reader.readAsText(file);
  };

  const activeNote = notes.find((n) => n.id === activeNoteId) || notes[0];
  const filteredTasks = tasks.filter((t) => horizonFilter === 'ALL' || t.horizon === horizonFilter);
  const doneTasksCount = tasks.filter((t) => t.status === 'done').length;

  // Displayed spheres in Step 3 (either user's selected spheres, or all if none selected)
  const activeSpheresList = useMemo(() => {
    if (selectedSpheres.length === 0) return SPHERES_OF_INFLUENCE;
    return SPHERES_OF_INFLUENCE.filter((s) => selectedSpheres.includes(s.id));
  }, [selectedSpheres]);

  // Dynamic Hybrid Sphere Combinations for the user's selected spheres
  const sphereNamesMap = useMemo(() => {
    const map: Record<string, { name: string; sdgBadge: string }> = {};
    SPHERES_OF_INFLUENCE.forEach((s) => {
      map[s.id] = { name: s.name, sdgBadge: s.sdgBadge };
    });
    return map;
  }, []);

  const dynamicHybridIdeas = useMemo(
    () => generateDynamicHybridIdeas(selectedSpheres, sphereNamesMap),
    [selectedSpheres, sphereNamesMap],
  );

  // Starred Career Paths objects (including user's custom paths!)
  const starredPathsList = useMemo(() => {
    const list: {
      sphereName: string;
      sdgBadge: string;
      trackBadge: string;
      path: SphereOfInfluence['examplePaths'][0];
    }[] = [];

    customPaths.forEach((cp) => {
      if (favoritePathIds.includes(cp.id)) {
        const sp = SPHERES_OF_INFLUENCE.find((s) => s.id === cp.sphereId);
        list.push({
          sphereName: sp ? `${sp.name} (My Custom Path)` : 'My Custom Path',
          sdgBadge: sp?.sdgBadge || 'Personal Mission',
          trackBadge:
            cp.trackType === 'linear'
              ? '🛤️ Structured / Linear Track'
              : '🌊 Flexible / Multi-Route Track',
          path: {
            id: cp.id,
            title: cp.title,
            whatYouDo: cp.whatYouDo,
            whyYouMightLoveIt: 'Added by me as a custom career direction I want to explore.',
            helpfulSubjectsAndSkills: cp.helpfulSubjectsAndSkills,
            tinyTestDrive: cp.tinyTestDrive,
          },
        });
      }
    });

    SPHERES_OF_INFLUENCE.forEach((sp) => {
      sp.examplePaths.forEach((p) => {
        if (favoritePathIds.includes(p.id)) {
          const td = PATH_TRACK_TYPES[p.id];
          list.push({
            sphereName: sp.name,
            sdgBadge: sp.sdgBadge,
            trackBadge: td ? td.badge : '🌊 Flexible / Multi-Route Track',
            path: p,
          });
        }
      });
    });
    return list;
  }, [favoritePathIds, customPaths]);

  const copySummaryForMentorOrParent = () => {
    const stageInfo = LIFE_STAGES[lifeStage];
    const spheresText = activeSpheresList.map((s) => `• ${s.name} (${s.sdgBadge})`).join('\n');
    const pathsText = starredPathsList.map((p) => `• ${p.path.title} [${p.sphereName} • ${p.trackBadge}] — 7-Day Test: ${p.path.tinyTestDrive}`).join('\n');
    const habitsText = tasks.slice(0, 5).map((t) => `• [${t.status.toUpperCase()}] ${t.title}`).join('\n');

    const summary = `MY PERSONAL PURPOSE & CAREER DIRECTION BLUEPRINT
Name: ${studentName || 'Young Explorer'}
Current Stage: ${stageInfo.title} (${stageInfo.ageRange})
${blueprintRefCode ? `PCD Reference Code: ${blueprintRefCode}\n` : ''}${convictionFocus ? `My Season of Conviction (6-12 Month Focus): ${convictionFocus}\n` : ''}
1. HOW I AM WIRED (BROAD STREAMS):
• Primary Stream: ${BROAD_STREAMS[wiringProfile.primaryStream].name} (${wiringProfile.streamTotals[wiringProfile.primaryStream]}%)
• Secondary Stream: ${BROAD_STREAMS[wiringProfile.secondaryStream].name} (${wiringProfile.streamTotals[wiringProfile.secondaryStream]}%)

2. MY CHOSEN SPHERES OF INFLUENCE & SDG GLOBAL MISSIONS:
${spheresText}

3. MY FAVORITE TAILORED CAREER PATHS:
${pathsText || '• Exploring paths inside my chosen spheres'}

4. MY SMALL HABITS & NEXT ACTION STEPS:
${habitsText}`;

    navigator.clipboard.writeText(summary);
    setCopiedSummary(true);
    setTimeout(() => setCopiedSummary(false), 3500);
  };

  const handleSaveToPcdMentor = async () => {
    setSavingBlueprint(true);
    setBlueprintStatusMsg('');
    try {
      const res = await fetch('/api/career-blueprint', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          studentName: studentName || 'Young Explorer',
          lifeStage,
          primaryStream: BROAD_STREAMS[wiringProfile.primaryStream].name,
          secondaryStream: BROAD_STREAMS[wiringProfile.secondaryStream].name,
          selectedSpheres: activeSpheresList.map((s) => s.name),
          favoritePaths: starredPathsList.map((p) => p.path.title),
          sdgMissions: activeSpheresList.map((s) => s.sdgBadge),
          topHabit: convictionFocus || tasks[0]?.title || '',
        }),
      });
      const data = await res.json();
      if (data.referenceCode) {
        setBlueprintRefCode(data.referenceCode);
        localStorage.setItem('pcd_youth_ref_code', data.referenceCode);
        setBlueprintStatusMsg(data.message);
      } else {
        setBlueprintStatusMsg(data.error || 'Saved locally!');
      }
    } catch {
      setBlueprintStatusMsg('Saved in your browser! You can also Print/Save as PDF anytime.');
    } finally {
      setSavingBlueprint(false);
    }
  };

  const currentStageInfo = LIFE_STAGES[lifeStage];

  return (
    <div className="bg-pcd-purple-dark min-h-screen text-white pb-24">
      {/* HERO BANNER */}
      <section className="relative bg-pcd-purple/40 border-b border-pcd-purple-light/25 py-12 lg:py-16 overflow-hidden print:hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff04_1px,transparent_1px),linear-gradient(to_bottom,#ffffff04_1px,transparent_1px)] bg-[size:30px_30px]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div>
              <div className="flex flex-wrap items-center gap-3 mb-3">
                <span className="bg-pcd-yellow/15 border border-pcd-yellow/30 text-pcd-yellow px-3 py-1 text-xs font-bold uppercase tracking-widest font-space">
                  Step-by-Step Youth Career Discovery Guide
                </span>
                <button
                  onClick={() => setShowReadFirstGuide((prev) => !prev)}
                  className="bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/50 text-emerald-300 px-3 py-1 text-xs font-bold uppercase tracking-wider font-space flex items-center gap-1.5 transition-colors"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>
                    {showReadFirstGuide
                      ? 'Hide "Read This First" Guide'
                      : '📖 Read This First: How Careers Actually Work (3-Min Guide)'}
                  </span>
                </button>
                <Link
                  href="/programmes"
                  className="text-xs text-white/70 hover:text-pcd-yellow underline font-space uppercase tracking-wider"
                >
                  ← Back to Programmes
                </Link>
              </div>
              <h1 className="text-3xl sm:text-5xl font-extrabold uppercase font-space tracking-tight">
                Discover <span className="text-pcd-yellow">Where You Are Built to Shine</span>
              </h1>
              <p className="text-white/85 max-w-2xl mt-3 text-sm sm:text-base font-light leading-relaxed">
                You don’t need to have your whole life figured out today. Start with <strong>your current stage of life</strong>, discover <strong>how you are wired</strong>, explore the <strong>12 Spheres of Influence & Global Missions (SDGs)</strong>, bridge your <strong>school subjects</strong> to real paths, and print your <strong>Personal Direction Blueprint</strong>.
              </p>
            </div>

            {/* Live Summary Box */}
            <div className="bg-pcd-purple-dark/90 border border-pcd-purple-light/30 p-5 min-w-[300px] shadow-xl">
              <div className="flex items-center justify-between text-xs uppercase font-space tracking-wider text-pcd-yellow mb-3">
                <span>{studentName ? `${studentName}’s Map` : 'Your Discovery Map'}</span>
                <button
                  onClick={() => setActiveTab('step7_blueprint')}
                  className="flex items-center gap-1 bg-pcd-yellow text-pcd-purple-dark font-bold px-2.5 py-1 text-[11px] hover:bg-pcd-yellow-hover transition-colors"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>My Blueprint</span>
                </button>
              </div>
              <div className="text-[11px] text-white/75 mb-2.5 font-space">
                Stage: <strong className="text-pcd-yellow">{currentStageInfo.title} ({currentStageInfo.ageRange})</strong>
              </div>
              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="bg-pcd-purple/40 p-2.5 border border-pcd-purple-light/20">
                  <div className="text-lg font-bold text-pcd-yellow font-space uppercase">
                    {wiringProfile.primaryStream}
                  </div>
                  <div className="text-[10px] text-white/60 uppercase font-space">Top Stream</div>
                </div>
                <div className="bg-pcd-purple/40 p-2.5 border border-pcd-purple-light/20">
                  <div className="text-xl font-bold text-white font-space">
                    {selectedSpheres.length}
                  </div>
                  <div className="text-[10px] text-white/60 uppercase font-space">My Spheres</div>
                </div>
                <div className="bg-pcd-purple/40 p-2.5 border border-pcd-purple-light/20">
                  <div className="text-xl font-bold text-white font-space">
                    {doneTasksCount}/{tasks.length}
                  </div>
                  <div className="text-[10px] text-white/60 uppercase font-space">Habits Done</div>
                </div>
              </div>
            </div>
          </div>

          {/* 7 STEP-BY-STEP TABS (Stage & Wiring -> Spheres -> Tailored Paths -> Styles -> Habits -> Mentor -> Final Blueprint) */}
          <div className="mt-8 flex flex-wrap gap-2 border-t border-pcd-purple-light/20 pt-6">
            {[
              { id: 'step1_wiring', label: 'Step 1: My Stage & Wiring', icon: Compass },
              { id: 'step2_spheres', label: 'Step 2: Spheres & Combiner', icon: Globe },
              { id: 'step3_paths', label: 'Step 3: Paths & Subject Bridge', icon: Layers },
              { id: 'step4_styles', label: 'Step 4: Work Styles & Skills', icon: Wrench },
              { id: 'step5_habits', label: 'Step 5: My Habits & Plan', icon: ListChecks },
              { id: 'step6_mentor', label: 'Step 6: Notebook & AI Mentor', icon: Sparkles },
              { id: 'step7_blueprint', label: 'Step 7: My Final Blueprint', icon: FileText },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center gap-2 px-3.5 py-3 text-xs font-space font-bold uppercase tracking-wider transition-all border ${
                    isActive
                      ? 'bg-pcd-yellow text-pcd-purple-dark border-pcd-yellow shadow-lg'
                      : 'bg-pcd-purple-dark/60 text-white/80 border-pcd-purple-light/30 hover:border-pcd-yellow/50 hover:text-pcd-yellow'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* MAIN WORKSPACE */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        {/* ===================================================================
            CLICKABLE "READ THIS FIRST" ORIENTATION GUIDE (Before You Begin)
           =================================================================== */}
        <div className="mb-8 print:hidden">
          {!showReadFirstGuide ? (
            <div
              onClick={() => setShowReadFirstGuide(true)}
              className="bg-emerald-500/10 hover:bg-emerald-500/15 border-2 border-emerald-400/40 p-5 cursor-pointer transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="flex items-start sm:items-center gap-3.5">
                <div className="bg-emerald-500/20 border border-emerald-400/50 p-2.5 text-emerald-300 shrink-0">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-space font-bold uppercase tracking-widest text-emerald-300 block">
                    New Here? Read This First (3-Minute Orientation)
                  </span>
                  <h3 className="text-base sm:text-lg font-extrabold font-space uppercase text-white">
                    5 Truths About How Careers Actually Work & How to Use This Studio
                  </h3>
                  <p className="text-xs text-white/80 font-light mt-0.5">
                    Why some paths are straight highways while others change and evolve, why 10,000+ paths exist beyond our cards, and why <strong>focused conviction</strong> matters for your season.
                  </p>
                </div>
              </div>
              <span className="bg-pcd-yellow text-pcd-purple-dark font-space font-bold uppercase text-xs px-4 py-2.5 shrink-0 self-start sm:self-center">
                Click to Read Guide ↓
              </span>
            </div>
          ) : (
            <div className="bg-pcd-purple-dark/95 border-2 border-emerald-400/60 p-6 sm:p-8 space-y-6 shadow-2xl">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-pcd-purple-light/30 pb-4">
                <div>
                  <span className="text-xs font-space font-bold uppercase tracking-widest text-emerald-300">
                    Before You Begin • 3-Minute Orientation Guide
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold font-space uppercase text-white mt-1">
                    5 Truths About How Careers Actually Work
                  </h2>
                  <p className="text-xs sm:text-sm text-white/80 font-light mt-1 max-w-3xl">
                    Read these 5 short truths before you start clicking. They will take the pressure off your shoulders and help you get 10x more value out of this studio.
                  </p>
                </div>
                <button
                  onClick={() => setShowReadFirstGuide(false)}
                  className="bg-pcd-yellow text-pcd-purple-dark font-space font-bold uppercase text-xs px-5 py-2.5 shrink-0 hover:bg-pcd-yellow-hover transition-colors"
                >
                  ✓ Got It — Close Guide
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                {READ_FIRST_GUIDE_CHAPTERS.map((ch, idx) => (
                  <div
                    key={ch.id}
                    className={`bg-pcd-purple/30 border border-pcd-purple-light/30 p-5 flex flex-col justify-between ${
                      idx === 4 ? 'lg:col-span-2 border-pcd-yellow/40 bg-pcd-purple/40' : ''
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span className="text-xs font-space font-extrabold uppercase text-pcd-yellow">
                          {ch.number} • {ch.subtitle}
                        </span>
                      </div>
                      <h3 className="text-lg font-extrabold font-space uppercase text-white mb-2">
                        {ch.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-white/85 font-light leading-relaxed whitespace-pre-line mb-4">
                        {ch.body}
                      </p>
                    </div>
                    <div className="bg-pcd-purple-dark/80 border border-emerald-400/30 p-3 text-xs text-emerald-300">
                      <strong className="font-space uppercase">How This Helps You Here:</strong>{' '}
                      <span className="text-white/90 font-light">{ch.keyTakeaway}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex justify-end pt-2">
                <button
                  onClick={() => setShowReadFirstGuide(false)}
                  className="bg-pcd-yellow text-pcd-purple-dark font-space font-bold uppercase text-xs px-6 py-3 hover:bg-pcd-yellow-hover transition-colors"
                >
                  ✓ I’m Ready — Let’s Start Step 1 ↓
                </button>
              </div>
            </div>
          )}
        </div>

        {/* ===================================================================
            STEP 1: START BROAD — MY LIFE STAGE & HOW AM I WIRED?
           =================================================================== */}
        {activeTab === 'step1_wiring' && (
          <div className="space-y-8">
            {/* FUNDAMENTAL FIRST STEP: WHERE ARE YOU STARTING FROM? (Age / Life Stage & Name) */}
            <div className="bg-pcd-purple/35 border-2 border-pcd-yellow/50 p-6 sm:p-8">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
                <div>
                  <span className="text-xs font-space font-bold uppercase tracking-widest text-pcd-yellow">
                    First Things First • Where Are You Starting From?
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold font-space uppercase mt-1">
                    Tell Us Your Name & Current Stage of Life
                  </h2>
                  <p className="text-sm text-white/80 font-light mt-1 max-w-3xl">
                    A 13-year-old choosing between Science, Arts, and Commercial needs different immediate steps than an 18-year-old picking a course or skill. Pick your stage below so this entire guide fits where you are right now.
                  </p>
                </div>
                <div className="min-w-[260px]">
                  <label className="block text-[11px] font-space uppercase text-pcd-yellow font-bold mb-1">
                    Your First Name (For Your Blueprint):
                  </label>
                  <input
                    type="text"
                    placeholder="e.g., Tobi, Amara, David..."
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    className="w-full bg-pcd-purple-dark border border-pcd-yellow/40 px-3.5 py-2.5 text-sm text-white placeholder-white/40 focus:outline-none focus:border-pcd-yellow font-space"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                {(Object.values(LIFE_STAGES) as typeof LIFE_STAGES[LifeStageId][]).map((st) => {
                  const isSelected = lifeStage === st.id;
                  return (
                    <div
                      key={st.id}
                      onClick={() => setLifeStage(st.id)}
                      className={`p-5 border cursor-pointer transition-all flex flex-col justify-between ${
                        isSelected
                          ? 'bg-pcd-yellow/15 border-2 border-pcd-yellow shadow-lg'
                          : 'bg-pcd-purple-dark/70 border-pcd-purple-light/25 hover:border-pcd-yellow/40'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <span className="text-[11px] font-space font-bold uppercase text-pcd-yellow">
                            {st.ageRange}
                          </span>
                          <span
                            className={`text-[10px] font-space font-bold uppercase px-2 py-0.5 ${
                              isSelected
                                ? 'bg-pcd-yellow text-pcd-purple-dark'
                                : 'text-white/50 border border-white/20'
                            }`}
                          >
                            {isSelected ? 'My Stage ✓' : 'Select'}
                          </span>
                        </div>
                        <h3 className="text-lg font-extrabold font-space uppercase text-white mb-1">
                          {st.title}
                        </h3>
                        <p className="text-xs text-pcd-yellow/90 font-medium mb-2">{st.subtitle}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Tailored Stage Guidance Banner */}
              <div className="bg-pcd-purple-dark/85 border border-pcd-purple-light/30 p-5 space-y-2">
                <div className="text-xs font-space font-bold uppercase text-pcd-yellow">
                  💡 What Matters Most at Your Stage ({currentStageInfo.title} • {currentStageInfo.ageRange}):
                </div>
                <p className="text-xs sm:text-sm text-white/90 font-light leading-relaxed">
                  {currentStageInfo.whatMattersMost}
                </p>
                <p className="text-xs text-emerald-300 font-light">
                  <strong>Breathe Easy:</strong> {currentStageInfo.whatNotToStressOver}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Left: 16 Simple Everyday Questions */}
              <div className="lg:col-span-7 space-y-6">
                <div className="bg-pcd-purple/30 border border-pcd-purple-light/25 p-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-space uppercase tracking-widest text-pcd-yellow font-bold">
                      Step 1 of 7 • Discover Your Natural Wiring
                    </span>
                    <button
                      onClick={() => setSurveyAnswers({})}
                      className="text-xs text-white/60 hover:text-pcd-yellow flex items-center gap-1"
                    >
                      <RotateCcw className="w-3.5 h-3.5" /> Start Fresh
                    </button>
                  </div>
                  <h2 className="text-2xl font-extrabold font-space uppercase mb-2">
                    What Naturally Gives You Energy?
                  </h2>
                  <p className="text-sm text-white/80 font-light leading-relaxed">
                    Before you ever worry about job titles, look at the clues hiding in your everyday life. Rate each sentence below from <strong>1 ("Not really me")</strong> to <strong>5 ("That is totally me!")</strong>. There are no wrong answers!
                  </p>
                </div>

                <div className="space-y-4">
                  {SIMPLE_DISCOVERY_QUESTIONS.map((q, idx) => {
                    const val = surveyAnswers[q.id] || 0;
                    return (
                      <div
                        key={q.id}
                        className="bg-pcd-purple/25 border border-pcd-purple-light/20 p-5 hover:border-pcd-yellow/30 transition-colors"
                      >
                        <div className="flex items-center justify-between text-xs font-space text-pcd-yellow mb-1.5">
                          <span>{q.tag}</span>
                          <span className="text-white/50">
                            {idx + 1} of {SIMPLE_DISCOVERY_QUESTIONS.length}
                          </span>
                        </div>
                        <p className="text-sm sm:text-base text-white font-medium mb-4">{q.prompt}</p>
                        <div className="grid grid-cols-5 gap-2">
                          {[
                            { score: 1, text: '1 • Not Me' },
                            { score: 2, text: '2 • A Little' },
                            { score: 3, text: '3 • Sometimes' },
                            { score: 4, text: '4 • Yes, Often' },
                            { score: 5, text: '5 • Totally Me!' },
                          ].map((opt) => (
                            <button
                              key={opt.score}
                              onClick={() =>
                                setSurveyAnswers((prev) => ({ ...prev, [q.id]: opt.score }))
                              }
                              className={`py-2 px-2 text-xs font-space font-bold uppercase border transition-all ${
                                val === opt.score
                                  ? 'bg-pcd-yellow text-pcd-purple-dark border-pcd-yellow shadow-md'
                                  : 'bg-pcd-purple-dark/60 text-white/75 border-pcd-purple-light/30 hover:border-pcd-yellow/40'
                              }`}
                            >
                              {opt.text}
                            </button>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Right: Broad Stream Result (Science / Arts / Commercial / Makers) */}
              <div className="lg:col-span-5 space-y-6">
                <div className="bg-pcd-purple/40 border-2 border-pcd-yellow/50 p-6 sticky top-24">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-space font-bold uppercase tracking-widest text-pcd-yellow">
                      Your Broad Stream Compass
                    </span>
                    <span className="text-xs text-white/70 font-space">
                      {wiringProfile.answeredCount}/{SIMPLE_DISCOVERY_QUESTIONS.length} Answered
                    </span>
                  </div>

                  {/* Primary Stream Card */}
                  <div className="bg-pcd-purple-dark/85 border border-pcd-purple-light/30 p-5 mb-5">
                    <div className="text-xs text-pcd-yellow uppercase font-space font-bold">
                      Your #1 Natural Stream:
                    </div>
                    <div className="text-2xl font-extrabold text-white font-space uppercase mt-1">
                      {BROAD_STREAMS[wiringProfile.primaryStream].name}
                    </div>
                    <p className="text-xs text-white/80 mt-2 leading-relaxed font-light">
                      {BROAD_STREAMS[wiringProfile.primaryStream].description}
                    </p>
                    <div className="mt-3 pt-3 border-t border-pcd-purple-light/20 text-xs text-white/80">
                      <strong className="text-pcd-yellow">Your Secondary Blend:</strong>{' '}
                      {BROAD_STREAMS[wiringProfile.secondaryStream].name}
                    </div>
                  </div>

                  {/* 4 Broad Streams Breakdown */}
                  <div className="space-y-3 mb-6">
                    <div className="text-xs font-space uppercase text-white/75 font-bold">
                      How the 4 Broad Streams Compare for You
                    </div>
                    {(
                      [
                        ['science', 'Science, Health & Discovery'],
                        ['arts', 'Arts, Media, Law & Teaching'],
                        ['commercial', 'Commercial, Business & Leadership'],
                        ['makers', 'Hands-On Engineering, Craft & Makers'],
                      ] as const
                    ).map(([streamKey, label]) => {
                      const pct = wiringProfile.streamTotals[streamKey];
                      return (
                        <div key={streamKey}>
                          <div className="flex justify-between text-xs mb-1">
                            <span className="text-white/90">{label}</span>
                            <span className="text-pcd-yellow font-bold font-space">{pct}%</span>
                          </div>
                          <div className="w-full h-2.5 bg-pcd-purple-dark">
                            <div
                              className="h-2.5 bg-pcd-yellow transition-all duration-300"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Top Recommended Spheres Preview */}
                  <div className="bg-pcd-purple-dark/60 border border-pcd-purple-light/25 p-4 mb-5">
                    <div className="text-xs font-space font-bold uppercase text-pcd-yellow mb-2">
                      Top Spheres & SDG Missions for You:
                    </div>
                    <div className="space-y-2">
                      {wiringProfile.recommendedSpheres.slice(0, 4).map((sp) => (
                        <div
                          key={sp.id}
                          className="flex items-center justify-between text-xs border-b border-pcd-purple-light/15 pb-1.5"
                        >
                          <div>
                            <div className="font-bold text-white">{sp.name}</div>
                            <div className="text-[10px] text-pcd-yellow/80">{sp.sdgBadge}</div>
                          </div>
                          <span className="text-pcd-yellow font-space font-bold">{sp.matchPct}% Fit</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={() => goToStep('step2_spheres')}
                    className="w-full bg-pcd-yellow text-pcd-purple-dark font-space font-bold uppercase text-xs py-3.5 px-4 hover:bg-pcd-yellow-hover transition-all flex items-center justify-center gap-2 shadow-lg"
                  >
                    <span>Continue to Step 2: Pick Your Spheres</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ===================================================================
            STEP 2: PICK YOUR WORLDS — 12 SPHERES OF INFLUENCE, COMBINER & SDGs
           =================================================================== */}
        {activeTab === 'step2_spheres' && (
          <div className="space-y-10">
            <div className="bg-pcd-purple/30 border border-pcd-purple-light/25 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div>
                <span className="text-xs font-space font-bold uppercase tracking-widest text-pcd-yellow">
                  Step 2 of 7 • Spheres of Society & Global Missions (SDGs)
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold font-space uppercase mt-1 mb-2">
                  Which Spheres & Global Problems Excite You Most?
                </h2>
                <p className="text-sm text-white/80 font-light max-w-3xl leading-relaxed">
                  The most fulfilled people don’t just chase a job title—they choose a <strong>Sphere of Influence</strong> and a <strong>Global Problem (Sustainable Development Goal / SDG)</strong> they care about helping solve. Click any card below to select <strong>2 or 3 spheres</strong>—and see how your chosen worlds combine!
                </p>
              </div>
              <button
                onClick={() => goToStep('step3_paths')}
                className="bg-pcd-yellow text-pcd-purple-dark font-space font-bold uppercase text-xs py-3.5 px-6 shrink-0 hover:bg-pcd-yellow-hover transition-all flex items-center gap-2"
              >
                <span>Continue to Step 3: Paths & Subjects ({selectedSpheres.length})</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* DYNAMIC SPHERE BLENDER: What Happens When You Combine Your Selected Spheres? */}
            {dynamicHybridIdeas.length > 0 && (
              <div className="bg-pcd-purple-dark/85 border-2 border-pcd-yellow/50 p-6 sm:p-8">
                <div className="mb-4">
                  <span className="text-xs font-space font-bold uppercase tracking-widest text-pcd-yellow">
                    ✨ Your Unique Combination • Blending Your {selectedSpheres.length} Chosen Spheres
                  </span>
                  <h3 className="text-xl sm:text-2xl font-extrabold font-space uppercase text-white mt-1">
                    You Don’t Have to Pick Just One Box! Here Is How Your Worlds Meet:
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {dynamicHybridIdeas.map((hyb, idx) => (
                    <div
                      key={idx}
                      className="bg-pcd-purple/35 border border-pcd-yellow/30 p-4 flex flex-col justify-between"
                    >
                      <div>
                        <span className="text-[11px] font-space font-bold uppercase text-pcd-yellow block mb-1">
                          {hyb.pairTitle}
                        </span>
                        <p className="text-xs text-white/90 font-light leading-relaxed mb-3">
                          {hyb.blendIdea}
                        </p>
                      </div>
                      <div className="text-[10px] font-space font-bold text-emerald-300 bg-emerald-500/10 border border-emerald-400/25 px-2.5 py-1">
                        🎯 Mission: {hyb.sdgLink}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {wiringProfile.recommendedSpheres.map((sphere) => {
                const isSelected = selectedSpheres.includes(sphere.id);
                return (
                  <div
                    key={sphere.id}
                    onClick={() => toggleSphere(sphere.id)}
                    className={`p-6 border cursor-pointer transition-all flex flex-col justify-between ${
                      isSelected
                        ? 'bg-pcd-yellow/15 border-2 border-pcd-yellow shadow-xl'
                        : 'bg-pcd-purple/25 border-pcd-purple-light/25 hover:border-pcd-yellow/40'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="text-[11px] font-space uppercase font-bold px-2.5 py-0.5 bg-pcd-purple-dark text-pcd-yellow border border-pcd-yellow/30">
                          {sphere.shortTag} • {sphere.matchPct}% Fit
                        </span>
                        <span
                          className={`text-xs font-space font-bold uppercase px-2.5 py-0.5 ${
                            isSelected
                              ? 'bg-pcd-yellow text-pcd-purple-dark'
                              : 'text-white/50 border border-white/20'
                          }`}
                        >
                          {isSelected ? 'Selected ✓' : '+ Pick Sphere'}
                        </span>
                      </div>

                      <div className="mb-3">
                        <span className="inline-block text-[11px] font-space font-bold text-emerald-300 bg-emerald-500/15 border border-emerald-400/30 px-2.5 py-0.5">
                          🎯 {sphere.sdgBadge}
                        </span>
                      </div>

                      <h3 className="text-xl font-bold font-space uppercase text-white mb-2">
                        {sphere.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-white/80 font-light leading-relaxed mb-3">
                        {sphere.summary}
                      </p>

                      <div className="bg-pcd-purple-dark/60 border border-pcd-purple-light/20 p-3 mb-3 text-xs">
                        <strong className="text-pcd-yellow font-space uppercase block mb-0.5">
                          World Problem You Help Solve:
                        </strong>
                        <span className="text-white/85 font-light">{sphere.worldProblemSolved}</span>
                      </div>
                    </div>

                    <div className="border-t border-pcd-purple-light/20 pt-3 mt-1">
                      <div className="text-[11px] font-space uppercase text-pcd-yellow font-bold mb-1">
                        Who Loves This World:
                      </div>
                      <p className="text-xs text-white/75 font-light">{sphere.whoThrivesHere}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* REAL-LIFE STORY SPOTLIGHTS: How People Combine Two Spheres (Atomic Habits / Dale Carnegie Story Style) */}
            <div className="bg-pcd-purple/30 border border-pcd-purple-light/25 p-6 sm:p-8">
              <span className="text-xs font-space font-bold uppercase tracking-widest text-pcd-yellow">
                Real-Life Story Spotlights • Why Blending Two Worlds Works
              </span>
              <h3 className="text-2xl font-extrabold font-space uppercase mt-1 mb-2">
                Stories of Young People Who Combined Two Different Spheres
              </h3>
              <p className="text-sm text-white/80 font-light mb-6 max-w-3xl">
                In school, we are often told to pick just one lane—Science, Arts, or Commercial—and never look across the fence. But in real life, the most memorable careers happen when you build a bridge between <strong>two worlds you love</strong>.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {HYBRID_SPHERE_STORIES.map((story) => (
                  <div
                    key={story.id}
                    className="bg-pcd-purple-dark/80 border border-pcd-purple-light/25 p-5 flex flex-col justify-between"
                  >
                    <div>
                      <span className="text-[10px] font-space font-bold uppercase text-emerald-300 bg-emerald-500/15 border border-emerald-400/30 px-2 py-0.5 inline-block mb-2">
                        {story.sdgConnection}
                      </span>
                      <h4 className="text-base font-bold font-space uppercase text-pcd-yellow mb-2">
                        {story.title}
                      </h4>
                      <p className="text-xs text-white/85 font-light leading-relaxed mb-4">
                        {story.story}
                      </p>
                    </div>
                    <div className="bg-pcd-purple/40 border border-pcd-yellow/25 p-3">
                      <div className="text-[10px] font-space uppercase font-bold text-pcd-yellow mb-1">
                        Hybrid Paths Born From This Blend:
                      </div>
                      <ul className="text-xs text-white/90 space-y-1">
                        {story.hybridPaths.map((hp) => (
                          <li key={hp}>• {hp}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Step 2 Bottom Progression Footer */}
            <div className="bg-pcd-purple/40 border border-pcd-yellow/40 p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
              <button
                onClick={() => goToStep('step1_wiring')}
                className="border border-pcd-purple-light/40 text-white/80 hover:text-pcd-yellow text-xs font-space font-bold uppercase px-5 py-3 transition-colors"
              >
                ← Back to Step 1: My Stage & Wiring
              </button>
              <button
                onClick={() => goToStep('step3_paths')}
                className="bg-pcd-yellow text-pcd-purple-dark font-space font-bold uppercase text-xs px-6 py-3.5 hover:bg-pcd-yellow-hover transition-all flex items-center gap-2 shadow-lg"
              >
                <span>Continue to Step 3: Tailored Paths & Subject Bridge ({selectedSpheres.length} Spheres)</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* ===================================================================
            STEP 3: GET TAILORED — PATHS, SCHOOL SUBJECT BRIDGE & NARROWER
           =================================================================== */}
        {activeTab === 'step3_paths' && (
          <div className="space-y-12">
            <div className="bg-pcd-purple/30 border border-pcd-purple-light/25 p-6 sm:p-8">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
                <div>
                  <span className="text-xs font-space font-bold uppercase tracking-widest text-pcd-yellow">
                    Step 3 of 7 • Tailored Paths & School Subject Bridge
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold font-space uppercase mt-1">
                    Tailored Paths & What to Study Inside Your Chosen Spheres
                  </h2>
                  <p className="text-sm text-white/80 font-light mt-1">
                    For each of your chosen spheres below, see the <strong>School Subjects & Learning Bridge</strong> (including how to cross over if you are in a different school stream!), check whether a path is a <strong>Structured Highway</strong> or a <strong>Flexible River</strong>, and star your favorites.
                  </p>
                </div>
                <button
                  onClick={() => goToStep('step2_spheres')}
                  className="border border-pcd-yellow/40 text-pcd-yellow text-xs font-space font-bold uppercase px-4 py-2.5 hover:bg-pcd-yellow/10 shrink-0"
                >
                  ← Change My Spheres ({selectedSpheres.length})
                </button>
              </div>

              {/* Straight Highways vs. Winding Rivers Legend */}
              <div className="bg-pcd-purple-dark/80 border border-pcd-yellow/35 p-4 sm:p-5 mb-8 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-start gap-3">
                  <span className="text-xs font-space font-bold uppercase px-2.5 py-1 bg-amber-500/20 border border-amber-400/40 text-amber-300 shrink-0">
                    🛤️ Structured / Linear Track
                  </span>
                  <p className="text-xs text-white/80 font-light leading-relaxed">
                    <strong>Straight Highway:</strong> Requires specific school subjects early on (like Chemistry + Biology for Medicine, or Math + Physics for Engineering) and formal degrees or licenses.
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-xs font-space font-bold uppercase px-2.5 py-1 bg-sky-500/20 border border-sky-400/40 text-sky-300 shrink-0">
                    🌊 Flexible / Multi-Route Track
                  </span>
                  <p className="text-xs text-white/80 font-light leading-relaxed">
                    <strong>Winding River:</strong> Open to many school streams, university majors, vocational academies, or self-taught projects—and often evolves into new roles over time!
                  </p>
                </div>
              </div>

              {/* Paths grouped by chosen Sphere */}
              <div className="space-y-12">
                {activeSpheresList.map((sphere) => {
                  const bridge = SPHERE_LEARNING_BRIDGES[sphere.id];
                  const sphereCustomPaths = customPaths.filter((cp) => cp.sphereId === sphere.id);
                  return (
                    <div key={sphere.id} className="space-y-5">
                      <div className="border-b border-pcd-yellow/30 pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div>
                          <h3 className="text-xl font-extrabold font-space uppercase text-pcd-yellow">
                            Sphere: {sphere.name}
                          </h3>
                          <p className="text-xs text-white/75 font-light">
                            🎯 <strong>{sphere.sdgBadge}:</strong> {sphere.worldProblemSolved}
                          </p>
                        </div>
                        <span className="text-xs font-space uppercase text-white/60 shrink-0">
                          Stream: {BROAD_STREAMS[sphere.stream].name}
                        </span>
                      </div>

                      {/* SCHOOL SUBJECTS, LEARNING ROUTES & CROSSOVER BRIDGE */}
                      {bridge && (
                        <div className="bg-pcd-purple-dark/90 border border-pcd-yellow/35 p-5 grid grid-cols-1 lg:grid-cols-12 gap-4">
                          <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-pcd-purple-light/25 pb-3 lg:pb-0 lg:pr-4">
                            <div className="flex items-center gap-1.5 text-xs font-space font-bold uppercase text-pcd-yellow mb-2">
                              <BookOpen className="w-4 h-4" />
                              <span>Core School Subjects That Help:</span>
                            </div>
                            <div className="flex flex-wrap gap-1.5 mb-3">
                              {bridge.coreSchoolSubjects.map((subj) => (
                                <span
                                  key={subj}
                                  className="text-[11px] bg-pcd-purple/60 border border-pcd-yellow/30 text-white px-2.5 py-0.5 font-space"
                                >
                                  {subj}
                                </span>
                              ))}
                            </div>
                            <p className="text-xs text-emerald-300 font-light leading-relaxed">
                              <strong>Stream Crossover Tip:</strong> {bridge.crossoverBridge}
                            </p>
                          </div>

                          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                            <div className="bg-pcd-purple/30 border border-pcd-purple-light/20 p-3">
                              <strong className="text-pcd-yellow font-space uppercase block mb-1">
                                1. University / Polytechnic Route:
                              </strong>
                              <span className="text-white/85 font-light">
                                {bridge.learningRoutes.degreeOrDiploma}
                              </span>
                            </div>
                            <div className="bg-pcd-purple/30 border border-pcd-purple-light/20 p-3">
                              <strong className="text-pcd-yellow font-space uppercase block mb-1">
                                2. Vocational / Practical Academy:
                              </strong>
                              <span className="text-white/85 font-light">
                                {bridge.learningRoutes.vocationalOrCraft}
                              </span>
                            </div>
                            <div className="bg-pcd-purple/30 border border-pcd-purple-light/20 p-3">
                              <strong className="text-pcd-yellow font-space uppercase block mb-1">
                                3. Start Right Now in School/Home:
                              </strong>
                              <span className="text-white/85 font-light">
                                {bridge.learningRoutes.selfTaughtOrClub}
                              </span>
                            </div>
                          </div>
                        </div>
                      )}

                      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {sphere.examplePaths.map((path) => {
                          const isFav = favoritePathIds.includes(path.id);
                          const testDriveTitle = `7-Day Test Drive: ${path.title}`;
                          const isTestDriveSaved = tasks.some((t) => t.title === testDriveTitle);
                          const trackMeta = PATH_TRACK_TYPES[path.id];
                          const isLinear = trackMeta?.type === 'linear';
                          return (
                            <div
                              key={path.id}
                              className={`p-5 border flex flex-col justify-between transition-all ${
                                isFav
                                  ? 'bg-pcd-yellow/15 border-pcd-yellow'
                                  : 'bg-pcd-purple-dark/75 border-pcd-purple-light/25'
                              }`}
                            >
                              <div>
                                <div className="flex items-center justify-between gap-2 mb-2">
                                  <span className="text-[10px] font-space uppercase text-pcd-yellow font-bold">
                                    {sphere.shortTag}
                                  </span>
                                  <button
                                    onClick={() => toggleFavoritePath(path.id)}
                                    className={`text-[11px] font-space font-bold uppercase px-2.5 py-0.5 ${
                                      isFav
                                        ? 'bg-pcd-yellow text-pcd-purple-dark'
                                        : 'border border-pcd-yellow/40 text-pcd-yellow hover:bg-pcd-yellow/10'
                                    }`}
                                  >
                                    {isFav ? '★ Starred Path' : '☆ Star This Path'}
                                  </button>
                                </div>

                                <h4 className="text-lg font-bold font-space uppercase text-white mb-2">
                                  {path.title}
                                </h4>

                                {/* Track Type Badge (Structured Highway vs. Flexible River) */}
                                {trackMeta && (
                                  <div className="mb-3">
                                    <span
                                      className={`inline-block text-[10px] font-space font-bold uppercase px-2 py-0.5 border mb-1 ${
                                        isLinear
                                          ? 'bg-amber-500/20 border-amber-400/40 text-amber-300'
                                          : 'bg-sky-500/20 border-sky-400/40 text-sky-300'
                                      }`}
                                    >
                                      {trackMeta.badge}
                                    </span>
                                    <p className="text-[11px] text-white/70 font-light leading-snug">
                                      {trackMeta.shortNote}
                                    </p>
                                  </div>
                                )}

                                <p className="text-xs text-white/85 mb-3 leading-relaxed">
                                  <strong className="text-pcd-yellow">What You Actually Do:</strong>{' '}
                                  {path.whatYouDo}
                                </p>
                                <p className="text-xs text-white/80 mb-3 leading-relaxed">
                                  <strong className="text-pcd-yellow">Why You Might Love It:</strong>{' '}
                                  {path.whyYouMightLoveIt}
                                </p>
                                <div className="text-xs text-white/75 mb-4">
                                  <strong className="text-white">Helpful Subjects & Skills:</strong>{' '}
                                  {path.helpfulSubjectsAndSkills.join(' • ')}
                                </div>
                              </div>

                              <div className="bg-pcd-purple/40 border border-pcd-yellow/30 p-3 mt-2">
                                <div className="text-[11px] font-space uppercase font-bold text-pcd-yellow mb-1">
                                  7-Day Tiny Test Drive:
                                </div>
                                <p className="text-xs text-white/85 font-light mb-2.5">
                                  {path.tinyTestDrive}
                                </p>
                                <button
                                  onClick={() =>
                                    addQuickTask(
                                      testDriveTitle,
                                      path.tinyTestDrive,
                                    )
                                  }
                                  className={`w-full text-[11px] font-space font-bold uppercase py-1.5 transition-colors ${
                                    isTestDriveSaved
                                      ? 'bg-emerald-500/20 border border-emerald-400/40 text-emerald-300'
                                      : 'bg-pcd-yellow text-pcd-purple-dark hover:bg-pcd-yellow-hover'
                                  }`}
                                >
                                  {isTestDriveSaved
                                    ? '✓ Saved to My Step 5 Action Plan'
                                    : '+ Save Test Drive for Step 5'}
                                </button>
                              </div>
                            </div>
                          );
                        })}

                        {/* Any Custom User Paths created for this Sphere */}
                        {sphereCustomPaths.map((cp) => {
                          const isFav = favoritePathIds.includes(cp.id);
                          const testDriveTitle = `7-Day Test Drive: ${cp.title}`;
                          const isTestDriveSaved = tasks.some((t) => t.title === testDriveTitle);
                          const isLinear = cp.trackType === 'linear';
                          return (
                            <div
                              key={cp.id}
                              className={`p-5 border flex flex-col justify-between transition-all ${
                                isFav
                                  ? 'bg-pcd-yellow/15 border-pcd-yellow'
                                  : 'bg-pcd-purple-dark/75 border-emerald-400/40'
                              }`}
                            >
                              <div>
                                <div className="flex items-center justify-between gap-2 mb-2">
                                  <span className="text-[10px] font-space uppercase text-emerald-300 font-bold">
                                    ✨ My Custom Path • {sphere.shortTag}
                                  </span>
                                  <div className="flex items-center gap-1.5">
                                    <button
                                      onClick={() => toggleFavoritePath(cp.id)}
                                      className={`text-[11px] font-space font-bold uppercase px-2.5 py-0.5 ${
                                        isFav
                                          ? 'bg-pcd-yellow text-pcd-purple-dark'
                                          : 'border border-pcd-yellow/40 text-pcd-yellow hover:bg-pcd-yellow/10'
                                      }`}
                                    >
                                      {isFav ? '★ Starred' : '☆ Star'}
                                    </button>
                                    <button
                                      onClick={() => deleteCustomPath(cp.id)}
                                      className="text-white/40 hover:text-red-400 p-1"
                                      title="Delete Custom Path"
                                    >
                                      <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                </div>

                                <h4 className="text-lg font-bold font-space uppercase text-white mb-2">
                                  {cp.title}
                                </h4>

                                <div className="mb-3">
                                  <span
                                    className={`inline-block text-[10px] font-space font-bold uppercase px-2 py-0.5 border ${
                                      isLinear
                                        ? 'bg-amber-500/20 border-amber-400/40 text-amber-300'
                                        : 'bg-sky-500/20 border-sky-400/40 text-sky-300'
                                    }`}
                                  >
                                    {isLinear
                                      ? '🛤️ Structured / Linear Track'
                                      : '🌊 Flexible / Multi-Route Track'}
                                  </span>
                                </div>

                                <p className="text-xs text-white/85 mb-3 leading-relaxed">
                                  <strong className="text-pcd-yellow">What You Actually Do:</strong>{' '}
                                  {cp.whatYouDo}
                                </p>
                                <div className="text-xs text-white/75 mb-4">
                                  <strong className="text-white">Helpful Subjects & Skills:</strong>{' '}
                                  {cp.helpfulSubjectsAndSkills.join(' • ')}
                                </div>
                              </div>

                              <div className="bg-pcd-purple/40 border border-pcd-yellow/30 p-3 mt-2">
                                <div className="text-[11px] font-space uppercase font-bold text-pcd-yellow mb-1">
                                  7-Day Tiny Test Drive:
                                </div>
                                <p className="text-xs text-white/85 font-light mb-2.5">
                                  {cp.tinyTestDrive}
                                </p>
                                <button
                                  onClick={() => addQuickTask(testDriveTitle, cp.tinyTestDrive)}
                                  className={`w-full text-[11px] font-space font-bold uppercase py-1.5 transition-colors ${
                                    isTestDriveSaved
                                      ? 'bg-emerald-500/20 border border-emerald-400/40 text-emerald-300'
                                      : 'bg-pcd-yellow text-pcd-purple-dark hover:bg-pcd-yellow-hover'
                                  }`}
                                >
                                  {isTestDriveSaved
                                    ? '✓ Saved to My Step 5 Action Plan'
                                    : '+ Save Test Drive for Step 5'}
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* + Create My Own Custom Path Builder (10,000+ Paths Exist!) */}
              <div className="mt-12 bg-pcd-purple-dark/90 border-2 border-dashed border-pcd-yellow/50 p-6 sm:p-8">
                <div className="max-w-3xl mb-5">
                  <span className="text-xs font-space font-bold uppercase tracking-widest text-emerald-300">
                    Remember Truth #3: 10,000+ Career Paths Exist!
                  </span>
                  <h3 className="text-xl sm:text-2xl font-extrabold font-space uppercase mt-1 mb-2">
                    + Don’t See Your Exact Dream Card Above? Create Your Own Custom Path
                  </h3>
                  <p className="text-xs sm:text-sm text-white/80 font-light leading-relaxed">
                    Our pre-made cards are just sample doors to spark your imagination. Whether you want to be a <strong>Sports Physiotherapist, Marine Biologist, Robotics Designer, Aviation Pilot, Pastry Chef, Documentary Filmmaker, or Voice Actor</strong>, add your custom card below and it will be starred and added to your personal Blueprint!
                  </p>
                </div>

                <form onSubmit={handleAddCustomPath} className="grid grid-cols-1 md:grid-cols-12 gap-4">
                  <div className="md:col-span-5">
                    <label className="block text-[11px] font-space font-bold uppercase text-pcd-yellow mb-1">
                      1. Career / Path Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g., Sports Physiotherapist, Aviation Pilot, Game Sound Designer"
                      value={customTitle}
                      onChange={(e) => setCustomTitle(e.target.value)}
                      className="w-full bg-pcd-purple/50 border border-pcd-purple-light/40 px-3 py-2 text-xs text-white placeholder-white/40 focus:outline-none focus:border-pcd-yellow"
                    />
                  </div>

                  <div className="md:col-span-4">
                    <label className="block text-[11px] font-space font-bold uppercase text-pcd-yellow mb-1">
                      2. Which Sphere Does It Belong To?
                    </label>
                    <select
                      value={customSphereId}
                      onChange={(e) => setCustomSphereId(e.target.value)}
                      className="w-full bg-pcd-purple/50 border border-pcd-purple-light/40 px-3 py-2 text-xs text-white font-space focus:outline-none focus:border-pcd-yellow"
                    >
                      {SPHERES_OF_INFLUENCE.map((sp) => (
                        <option key={sp.id} value={sp.id}>
                          {sp.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="md:col-span-3">
                    <label className="block text-[11px] font-space font-bold uppercase text-pcd-yellow mb-1">
                      3. What Kind of Entry Route?
                    </label>
                    <select
                      value={customTrackType}
                      onChange={(e) => setCustomTrackType(e.target.value as TrackType)}
                      className="w-full bg-pcd-purple/50 border border-pcd-purple-light/40 px-3 py-2 text-xs text-white font-space focus:outline-none focus:border-pcd-yellow"
                    >
                      <option value="flexible">🌊 Flexible / Multi-Route</option>
                      <option value="linear">🛤️ Structured / Linear Track</option>
                    </select>
                  </div>

                  <div className="md:col-span-6">
                    <label className="block text-[11px] font-space font-bold uppercase text-pcd-yellow mb-1">
                      4. What Do People in This Role Actually Do?
                    </label>
                    <input
                      type="text"
                      placeholder="e.g., Help athletes recover from injuries and stay strong..."
                      value={customWhatYouDo}
                      onChange={(e) => setCustomWhatYouDo(e.target.value)}
                      className="w-full bg-pcd-purple/50 border border-pcd-purple-light/40 px-3 py-2 text-xs text-white placeholder-white/40 focus:outline-none focus:border-pcd-yellow"
                    />
                  </div>

                  <div className="md:col-span-6">
                    <label className="block text-[11px] font-space font-bold uppercase text-pcd-yellow mb-1">
                      5. Helpful School Subjects or Skills (comma-separated)
                    </label>
                    <input
                      type="text"
                      placeholder="e.g., Biology, Physical Education, Empathy, Communication"
                      value={customSubjects}
                      onChange={(e) => setCustomSubjects(e.target.value)}
                      className="w-full bg-pcd-purple/50 border border-pcd-purple-light/40 px-3 py-2 text-xs text-white placeholder-white/40 focus:outline-none focus:border-pcd-yellow"
                    />
                  </div>

                  <div className="md:col-span-9">
                    <label className="block text-[11px] font-space font-bold uppercase text-pcd-yellow mb-1">
                      6. My 7-Day Tiny Test Drive for This Path
                    </label>
                    <input
                      type="text"
                      placeholder="e.g., Watch 2 day-in-the-life videos and interview 1 person or teacher in this field this week."
                      value={customTestDrive}
                      onChange={(e) => setCustomTestDrive(e.target.value)}
                      className="w-full bg-pcd-purple/50 border border-pcd-purple-light/40 px-3 py-2 text-xs text-white placeholder-white/40 focus:outline-none focus:border-pcd-yellow"
                    />
                  </div>

                  <div className="md:col-span-3 flex items-end">
                    <button
                      type="submit"
                      className="w-full bg-pcd-yellow text-pcd-purple-dark font-space font-bold uppercase text-xs py-2.5 px-4 hover:bg-pcd-yellow-hover transition-colors"
                    >
                      + Add & Star My Custom Path
                    </button>
                  </div>
                </form>
              </div>
            </div>

            {/* Simple Choice Narrower ("When You Like Too Many Things") */}
            <div className="bg-pcd-purple/30 border border-pcd-purple-light/25 p-6 sm:p-8">
              <span className="text-xs font-space font-bold uppercase tracking-widest text-pcd-yellow">
                Simple Choice Helper
              </span>
              <h2 className="text-2xl font-extrabold font-space uppercase mt-1 mb-2">
                When You Like Too Many Things: Compare Your Top 3 Ideas
              </h2>
              <p className="text-sm text-white/80 font-light mb-6">
                Having more than one interest is a blessing! Type your top 3 favorite career ideas below and slide the bars from 1 to 10. The highest score is a great place to start for the next 30 days—while keeping the others as fun side hobbies.
              </p>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {comparePaths.map((cp, idx) => {
                  const avg = ((cp.fun + cp.gift + cp.helps + cp.future) / 4).toFixed(1);
                  return (
                    <div
                      key={idx}
                      className="bg-pcd-purple-dark/75 border border-pcd-purple-light/30 p-5 space-y-4"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <input
                          type="text"
                          value={cp.name}
                          onChange={(e) => {
                            const val = e.target.value;
                            setComparePaths((prev) =>
                              prev.map((item, i) => (i === idx ? { ...item, name: val } : item)),
                            );
                          }}
                          className="bg-pcd-purple/50 border border-pcd-yellow/30 px-3 py-1.5 text-xs font-bold text-white w-full font-space"
                        />
                        <span className="bg-pcd-yellow text-pcd-purple-dark px-2.5 py-1.5 font-space font-extrabold text-xs shrink-0">
                          {avg}/10
                        </span>
                      </div>

                      {(
                        [
                          ['fun', 'Do I enjoy this when nobody forces me?'],
                          ['gift', 'Does it fit my natural strengths?'],
                          ['helps', 'Does it solve a world problem (SDG) I care about?'],
                          ['future', 'Can I grow and build a good life with it?'],
                        ] as const
                      ).map(([k, label]) => (
                        <div key={k}>
                          <div className="flex justify-between text-xs mb-1">
                            <span className="text-white/85">{label}</span>
                            <span className="text-pcd-yellow font-bold font-space">
                              {cp[k]}/10
                            </span>
                          </div>
                          <input
                            type="range"
                            min={1}
                            max={10}
                            value={cp[k]}
                            onChange={(e) => {
                              const num = Number(e.target.value);
                              setComparePaths((prev) =>
                                prev.map((item, i) => (i === idx ? { ...item, [k]: num } : item)),
                              );
                            }}
                            className="w-full accent-yellow-400"
                          />
                        </div>
                      ))}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Step 3 Bottom Progression Footer */}
            <div className="bg-pcd-purple/40 border border-pcd-yellow/40 p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
              <button
                onClick={() => goToStep('step2_spheres')}
                className="border border-pcd-purple-light/40 text-white/80 hover:text-pcd-yellow text-xs font-space font-bold uppercase px-5 py-3 transition-colors"
              >
                ← Back to Step 2: Spheres & Combiner
              </button>
              <button
                onClick={() => goToStep('step4_styles')}
                className="bg-pcd-yellow text-pcd-purple-dark font-space font-bold uppercase text-xs px-6 py-3.5 hover:bg-pcd-yellow-hover transition-all flex items-center gap-2 shadow-lg"
              >
                <span>Continue to Step 4: Work Styles & Core Skills</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* ===================================================================
            STEP 4: EXPLORE WORK STYLES & SKILLS THAT GROW WITH YOU
           =================================================================== */}
        {activeTab === 'step4_styles' && (
          <div className="space-y-12">
            {/* 6 Different Ways People Work */}
            <div className="bg-pcd-purple/30 border border-pcd-purple-light/25 p-6 sm:p-8">
              <span className="text-xs font-space font-bold uppercase tracking-widest text-pcd-yellow">
                Step 4 of 7 • How Do You Want to Work?
              </span>
              <h2 className="text-2xl font-extrabold font-space uppercase mt-1 mb-2">
                6 Different Ways People Work in the Real World
              </h2>
              <p className="text-sm text-white/80 font-light mb-6">
                Even if two people study the exact same subject, they can live very different lives depending on <em>where</em> and <em>how</em> they work. Read through these 6 styles to see which environment feels most like home to you.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {YOUTH_WORK_STYLES.map((ws) => (
                  <div
                    key={ws.style}
                    className="bg-pcd-purple-dark/70 border border-pcd-purple-light/25 p-5 flex flex-col justify-between"
                  >
                    <div>
                      <h3 className="text-base font-bold font-space uppercase text-pcd-yellow mb-2">
                        {ws.style}
                      </h3>
                      <p className="text-xs text-white/85 mb-3 leading-relaxed">
                        <strong className="text-white">What It Feels Like:</strong> {ws.whatItFeelsLike}
                      </p>
                      <p className="text-xs text-white/75 mb-4 leading-relaxed">
                        <strong className="text-white">Why People Love It:</strong> {ws.whyPeopleLikeIt}
                      </p>
                    </div>
                    <div className="bg-pcd-purple/40 border border-pcd-yellow/25 p-3 text-xs">
                      <strong className="text-pcd-yellow font-space uppercase block mb-1">
                        How to Try It:
                      </strong>
                      <span className="text-white/85 font-light">{ws.tinyExperiment}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 6 Life-Long Skills That Help in Every Sphere */}
            <div className="bg-pcd-purple/30 border border-pcd-purple-light/25 p-6 sm:p-8">
              <span className="text-xs font-space font-bold uppercase tracking-widest text-pcd-yellow">
                Skills That Never Go Out of Style
              </span>
              <h2 className="text-2xl font-extrabold font-space uppercase mt-1 mb-2">
                6 Life-Long Skills That Help You Win in Every Sphere
              </h2>
              <p className="text-sm text-white/80 font-light mb-6">
                Whether you become a doctor, filmmaker, engineer, lawyer, chef, or entrepreneur, these 6 everyday habits will make you stand out. Rate where you are right now from <strong>1 (Just Starting)</strong> to <strong>5 (Growing Strong)</strong>.
              </p>
              <div className="space-y-4">
                {Object.entries(skillLevels).map(([skillName, level]) => (
                  <div
                    key={skillName}
                    className="bg-pcd-purple-dark/60 border border-pcd-purple-light/20 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div>
                      <div className="font-bold text-sm text-white">{skillName}</div>
                      <div className="text-xs text-white/60">
                        My Current Level: {level} out of 5
                      </div>
                    </div>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map((num) => (
                        <button
                          key={num}
                          onClick={() =>
                            setSkillLevels((prev) => ({ ...prev, [skillName]: num }))
                          }
                          className={`w-9 h-9 text-xs font-space font-bold border ${
                            level >= num
                              ? 'bg-pcd-yellow text-pcd-purple-dark border-pcd-yellow'
                              : 'bg-pcd-purple-dark text-white/50 border-pcd-purple-light/30'
                          }`}
                        >
                          {num}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Step 4 Bottom Progression Footer */}
            <div className="bg-pcd-purple/40 border border-pcd-yellow/40 p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
              <button
                onClick={() => goToStep('step3_paths')}
                className="border border-pcd-purple-light/40 text-white/80 hover:text-pcd-yellow text-xs font-space font-bold uppercase px-5 py-3 transition-colors"
              >
                ← Back to Step 3: Paths & Subject Bridge
              </button>
              <button
                onClick={() => goToStep('step5_habits')}
                className="bg-pcd-yellow text-pcd-purple-dark font-space font-bold uppercase text-xs px-6 py-3.5 hover:bg-pcd-yellow-hover transition-all flex items-center gap-2 shadow-lg"
              >
                <span>Continue to Step 5: My Small Habits & Action Plan</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* ===================================================================
            STEP 5: MY SMALL HABITS & 1-TO-3 YEAR ACTION PLAN (TASKS)
           =================================================================== */}
        {activeTab === 'step5_habits' && (
          <div className="space-y-8">
            <div className="bg-pcd-purple/30 border border-pcd-purple-light/25 p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div>
                <span className="text-xs font-space font-bold uppercase tracking-widest text-pcd-yellow">
                  Step 5 of 7 • Small Habits & SDG Impact Steps
                </span>
                <h2 className="text-2xl font-extrabold font-space uppercase mt-1 mb-2">
                  My Small Habits, SDG Missions & 1-to-3 Year Action Board
                </h2>
                <p className="text-sm text-white/80 font-light">
                  A big goal is just a series of small steps practiced consistently. Add a small habit or SDG community project below and move cards from <strong>To Do</strong> → <strong>Doing Now</strong> → <strong>Done!</strong>
                </p>
              </div>
              <button
                onClick={addStageStarterHabits}
                className="bg-pcd-yellow text-pcd-purple-dark font-space font-bold uppercase text-xs py-3 px-5 shrink-0 hover:bg-pcd-yellow-hover transition-colors"
              >
                + Add 3 Starter Habits for My Stage ({currentStageInfo.ageRange})
              </button>
            </div>

            {/* "My Season of Conviction" (6-to-12 Month Focused Direction) */}
            <div className="bg-pcd-purple-dark/90 border-2 border-pcd-yellow/50 p-6 sm:p-8 space-y-4">
              <div className="max-w-3xl">
                <span className="text-xs font-space font-bold uppercase tracking-widest text-emerald-300">
                  Truth #2 • Conviction Without Fear (“You Can’t Steer a Parked Car”)
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold font-space uppercase mt-1 mb-1">
                  🔥 My Season of Conviction: My 6-to-12 Month Focus
                </h3>
                <p className="text-xs sm:text-sm text-white/80 font-light leading-relaxed">
                  You don’t need to lock in the next 40 years today—careers can grow, pivot, and combine! <strong>But drifting from idea to idea every week builds nothing.</strong> Pick ONE clear direction to give your best energy and conviction to for the next 6 to 12 months.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-space font-bold uppercase text-pcd-yellow mb-1.5">
                    1. For the Next 6 to 12 Months, I Am Focusing My Energy On:
                  </label>
                  <input
                    type="text"
                    placeholder="e.g., Building my foundation in Health & Biotech + Science Communication..."
                    value={convictionFocus}
                    onChange={(e) => setConvictionFocus(e.target.value)}
                    className="w-full bg-pcd-purple/40 border border-pcd-yellow/40 px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-white/40 focus:outline-none focus:border-pcd-yellow"
                  />
                </div>
                <div>
                  <label className="block text-xs font-space font-bold uppercase text-pcd-yellow mb-1.5">
                    2. Why I Have Conviction About This Season (Who It Helps & Why It Matters):
                  </label>
                  <input
                    type="text"
                    placeholder="e.g., Because I love understanding how the body works and helping people live healthier lives..."
                    value={convictionWhy}
                    onChange={(e) => setConvictionWhy(e.target.value)}
                    className="w-full bg-pcd-purple/40 border border-pcd-yellow/40 px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-white/40 focus:outline-none focus:border-pcd-yellow"
                  />
                </div>
              </div>
            </div>

            {/* Quick-Add SDG Impact Habits from Chosen Spheres */}
            <div className="bg-pcd-purple-dark/70 border border-pcd-yellow/30 p-5">
              <div className="text-xs font-space font-bold uppercase text-pcd-yellow mb-3">
                🎯 Quick-Add an SDG Community or Scholarship Step From Your Chosen Spheres:
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {activeSpheresList.slice(0, 3).map((sp) => {
                  const sdgTaskTitle = `SDG Mission (${sp.name})`;
                  const alreadyAdded = tasks.some((t) => t.title === sdgTaskTitle);
                  return (
                    <div
                      key={sp.id}
                      className="bg-pcd-purple/30 border border-pcd-purple-light/25 p-3.5 flex flex-col justify-between"
                    >
                      <div>
                        <span className="text-[10px] font-space font-bold text-emerald-300 block mb-1">
                          {sp.sdgBadge}
                        </span>
                        <p className="text-xs text-white/85 font-light mb-3">{sp.sdgActionIdea}</p>
                      </div>
                      <button
                        onClick={() =>
                          addQuickTask(sdgTaskTitle, sp.sdgActionIdea)
                        }
                        className={`text-[11px] font-space font-bold uppercase py-1.5 transition-colors border ${
                          alreadyAdded
                            ? 'bg-emerald-500/20 border-emerald-400/40 text-emerald-300'
                            : 'text-pcd-yellow border-pcd-yellow/40 hover:bg-pcd-yellow/15'
                        }`}
                      >
                        {alreadyAdded ? '✓ Added to My Action Board' : '+ Add to My Action Board'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <form
                onSubmit={handleAddTask}
                className="lg:col-span-5 bg-pcd-purple/30 border border-pcd-purple-light/25 p-5 space-y-3"
              >
                <div className="text-xs font-space font-bold uppercase text-pcd-yellow">
                  + Add My Own Small Habit or Step
                </div>
                <input
                  type="text"
                  placeholder="What small step will you take? (e.g., Read 10 pages a day)"
                  value={newTaskTitle}
                  onChange={(e) => setNewTaskTitle(e.target.value)}
                  className="w-full bg-pcd-purple-dark border border-pcd-purple-light/40 px-3 py-2 text-sm text-white placeholder-white/40"
                />
                <input
                  type="text"
                  placeholder="Why does this step matter to you?"
                  value={newTaskDesc}
                  onChange={(e) => setNewTaskDesc(e.target.value)}
                  className="w-full bg-pcd-purple-dark border border-pcd-purple-light/40 px-3 py-2 text-xs text-white placeholder-white/40"
                />
                <select
                  value={newTaskHorizon}
                  onChange={(e) => setNewTaskHorizon(e.target.value as any)}
                  className="w-full bg-pcd-purple-dark border border-pcd-purple-light/40 px-3 py-2 text-xs text-white font-space"
                >
                  <option value="ThisMonth">Right Now (This Month’s Tiny Habits)</option>
                  <option value="Next3Months">Next 3–6 Months (Exploring & Trying)</option>
                  <option value="Year1">1 Year From Now (Building My Foundation)</option>
                  <option value="Year2to3">2–3 Years From Now (Stepping Into My Path)</option>
                </select>
                <button
                  type="submit"
                  className="w-full bg-pcd-yellow text-pcd-purple-dark font-space font-bold uppercase text-xs py-2.5 hover:bg-pcd-yellow-hover transition-colors"
                >
                  Add to My Action Board
                </button>
              </form>

              <div className="lg:col-span-7 bg-pcd-purple/20 border border-pcd-purple-light/20 p-5 flex flex-col justify-between">
                <div>
                  <div className="text-xs font-space font-bold uppercase text-pcd-yellow mb-2">
                    View Steps by Time Stage
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {[
                      { id: 'ALL', label: 'All Stages' },
                      { id: 'ThisMonth', label: 'This Month' },
                      { id: 'Next3Months', label: 'Next 3–6 Months' },
                      { id: 'Year1', label: '1 Year Out' },
                      { id: 'Year2to3', label: '2–3 Years Out' },
                    ].map((h) => (
                      <button
                        key={h.id}
                        onClick={() => setHorizonFilter(h.id)}
                        className={`px-3 py-1.5 text-xs font-space uppercase font-bold border ${
                          horizonFilter === h.id
                            ? 'bg-pcd-yellow text-pcd-purple-dark border-pcd-yellow'
                            : 'bg-pcd-purple-dark/60 text-white/75 border-pcd-purple-light/30 hover:border-pcd-yellow/40'
                        }`}
                      >
                        {h.label}
                      </button>
                    ))}
                  </div>
                </div>
                <p className="text-xs text-white/75 mt-4 font-light">
                  Tip: Don’t try to do 20 things at once. Pick <strong>1 or 2 small habits</strong> in the "Doing Now" column and enjoy making progress week by week.
                </p>
              </div>
            </div>

            {/* 3-Column Board */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {(
                [
                  { status: 'todo', title: 'To Do (Ideas & Steps)', badgeColor: 'bg-white/10 text-white' },
                  {
                    status: 'in_progress',
                    title: 'Doing Now (This Week’s Focus)',
                    badgeColor: 'bg-pcd-yellow/20 text-pcd-yellow',
                  },
                  {
                    status: 'done',
                    title: 'Done! (Small Wins)',
                    badgeColor: 'bg-emerald-500/20 text-emerald-300',
                  },
                ] as const
              ).map((col) => {
                const colTasks = filteredTasks.filter((t) => t.status === col.status);
                return (
                  <div
                    key={col.status}
                    className="bg-pcd-purple/25 border border-pcd-purple-light/25 p-4 flex flex-col min-h-[380px]"
                  >
                    <div className="flex items-center justify-between border-b border-pcd-purple-light/20 pb-3 mb-4">
                      <h3 className="font-space font-bold uppercase text-sm text-white">
                        {col.title}
                      </h3>
                      <span className={`text-xs font-space font-bold px-2.5 py-0.5 ${col.badgeColor}`}>
                        {colTasks.length}
                      </span>
                    </div>

                    <div className="space-y-3 flex-1">
                      {colTasks.map((t) => (
                        <div
                          key={t.id}
                          className="bg-pcd-purple-dark/80 border border-pcd-purple-light/25 p-4 hover:border-pcd-yellow/40 transition-all"
                        >
                          <div className="flex items-center justify-between gap-2 mb-2">
                            <span className="text-[10px] font-space font-bold uppercase bg-pcd-purple px-2 py-0.5 text-pcd-yellow border border-pcd-yellow/20">
                              {t.horizon}
                            </span>
                            <button
                              onClick={() => deleteTask(t.id)}
                              className="text-white/40 hover:text-red-400"
                              title="Remove"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <h4 className="font-bold text-sm text-white mb-1">{t.title}</h4>
                          <p className="text-xs text-white/70 font-light mb-3">{t.description}</p>
                          <button
                            onClick={() => cycleTaskStatus(t.id)}
                            className="text-xs font-space font-bold uppercase text-pcd-yellow hover:underline"
                          >
                            {t.status === 'todo'
                              ? 'Start Doing This →'
                              : t.status === 'in_progress'
                                ? 'Mark as Done! ✓'
                                : 'Move Back to To-Do ↺'}
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Step 5 Bottom Progression Footer */}
            <div className="bg-pcd-purple/40 border border-pcd-yellow/40 p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
              <button
                onClick={() => goToStep('step4_styles')}
                className="border border-pcd-purple-light/40 text-white/80 hover:text-pcd-yellow text-xs font-space font-bold uppercase px-5 py-3 transition-colors"
              >
                ← Back to Step 4: Work Styles & Skills
              </button>
              <button
                onClick={() => goToStep('step6_mentor')}
                className="bg-pcd-yellow text-pcd-purple-dark font-space font-bold uppercase text-xs px-6 py-3.5 hover:bg-pcd-yellow-hover transition-all flex items-center gap-2 shadow-lg"
              >
                <span>Continue to Step 6: Notebook & AI Mentor</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* ===================================================================
            STEP 6: MY DISCOVERY NOTEBOOK & FRIENDLY AI MENTOR
           =================================================================== */}
        {activeTab === 'step6_mentor' && (
          <div className="space-y-12">
            {/* Friendly AI Discovery Mentor */}
            <div className="bg-pcd-purple/35 border-2 border-pcd-yellow/40 p-6 sm:p-8">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-4">
                <div>
                  <span className="text-xs font-space font-bold uppercase tracking-widest text-pcd-yellow">
                    Step 6 of 7 • Talk It Through With a Friendly Guide
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold font-space uppercase mt-1 mb-2">
                    Ask Your Friendly AI Discovery Mentor
                  </h2>
                  <p className="text-sm text-white/80 font-light">
                    Tell the mentor what subjects, hobbies, or spheres of life you enjoy—or ask how to bridge your <strong>school subjects & stream</strong>, combine two spheres, or connect your gifts to a <strong>Global Mission (SDG)</strong>!
                  </p>
                </div>
                {activeSpheresList.length >= 2 && (
                  <button
                    onClick={() => {
                      setCoachMode('spheres');
                      setCoachInput(
                        `I selected ${activeSpheresList.map((s) => s.name).join(' and ')}. How can I combine these worlds into an exciting career path at my stage (${currentStageInfo.title})?`,
                      );
                    }}
                    className="border border-pcd-yellow text-pcd-yellow text-xs font-space font-bold uppercase px-4 py-2.5 hover:bg-pcd-yellow/15 shrink-0"
                  >
                    ✨ Pre-fill Question With My Chosen Spheres
                  </button>
                )}
              </div>

              <div className="flex flex-wrap gap-2 mb-4">
                {[
                  { id: 'wiring', label: '1. Help Me Understand My Gifts' },
                  { id: 'spheres', label: '2. Combine Two Spheres I Love' },
                  { id: 'sdg', label: '3. Connect My Gifts to an SDG Mission' },
                  { id: 'subjects', label: '4. School Subjects & Stream Crossover Help' },
                  { id: 'narrow', label: '5. Help! I Like Too Many Things' },
                  { id: 'habits', label: '6. Give Me Small Habits for This Week' },
                ].map((m) => (
                  <button
                    key={m.id}
                    onClick={() => setCoachMode(m.id as any)}
                    className={`px-3.5 py-2 text-xs font-space font-bold uppercase border transition-all ${
                      coachMode === m.id
                        ? 'bg-pcd-yellow text-pcd-purple-dark border-pcd-yellow'
                        : 'bg-pcd-purple-dark/70 text-white/80 border-pcd-purple-light/30 hover:border-pcd-yellow/40'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>

              <textarea
                rows={4}
                placeholder={
                  coachMode === 'wiring'
                    ? 'Example: I really like biology, cooking, and talking to people, and I want to know what kinds of paths could fit me...'
                    : coachMode === 'spheres'
                      ? 'Example: I love both Music/Entertainment and Technology—how can I combine those two spheres?'
                      : coachMode === 'sdg'
                        ? 'Example: I enjoy drawing, stories, and helping younger kids learn. Which SDG Global Mission fits me and how can I start a small project in my school?'
                        : coachMode === 'subjects'
                          ? 'Example: I am in Arts class (or Commercial class), but I really love Technology and Health Media. What subjects and skills should I focus on to cross over?'
                          : coachMode === 'narrow'
                            ? 'Example: My parents want me to study Medicine, I enjoy Drawing and Architecture, and I also like Business...'
                            : 'Example: I want to explore becoming a filmmaker or journalist, what small habits can I start in school right now?'
                }
                value={coachInput}
                onChange={(e) => setCoachInput(e.target.value)}
                className="w-full bg-pcd-purple-dark border border-pcd-purple-light/40 p-4 text-sm text-white placeholder-white/40 mb-4 focus:outline-none focus:border-pcd-yellow"
              />

              <button
                onClick={handleRunCoach}
                disabled={coachLoading}
                className="bg-pcd-yellow text-pcd-purple-dark font-space font-bold uppercase text-xs px-6 py-3 hover:bg-pcd-yellow-hover transition-colors disabled:opacity-50"
              >
                {coachLoading ? 'Thinking Through Your Question...' : 'Ask My Discovery Mentor →'}
              </button>

              {coachReply && (
                <div className="mt-6 bg-pcd-purple-dark/90 border border-pcd-yellow/40 p-6">
                  <div className="flex items-center justify-between border-b border-pcd-purple-light/25 pb-3 mb-4">
                    <span className="text-xs font-space uppercase text-pcd-yellow font-bold">
                      Mentor’s Advice for You ({currentStageInfo.title})
                    </span>
                    <button
                      onClick={() => {
                        handleCreateNote(
                          coachMode === 'sdg' ? 'sdg_mission' : coachMode === 'spheres' ? 'spheres' : 'wiring',
                          `Mentor Note: ${coachInput.slice(0, 35)}...`,
                          coachReply,
                        );
                      }}
                      className="text-xs font-space uppercase font-bold text-pcd-yellow border border-pcd-yellow/40 px-3 py-1 hover:bg-pcd-yellow/10"
                    >
                      Save to My Notebook ↓
                    </button>
                  </div>
                  <div className="text-sm text-white/90 whitespace-pre-line leading-relaxed font-light">
                    {coachReply}
                  </div>
                </div>
              )}
            </div>

            {/* My Discovery Notebook (Notes) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-4 space-y-4">
                <div className="bg-pcd-purple/30 border border-pcd-purple-light/25 p-5 space-y-3">
                  <div className="text-xs font-space font-bold uppercase text-pcd-yellow">
                    + Add a Page to My Discovery Notebook
                  </div>
                  <input
                    type="text"
                    placeholder="Page title..."
                    value={newNoteTitle}
                    onChange={(e) => setNewNoteTitle(e.target.value)}
                    className="w-full bg-pcd-purple-dark border border-pcd-purple-light/40 px-3 py-2 text-sm text-white placeholder-white/40"
                  />
                  <select
                    value={newNoteType}
                    onChange={(e) => setNewNoteType(e.target.value as any)}
                    className="w-full bg-pcd-purple-dark border border-pcd-purple-light/40 px-3 py-2 text-xs text-white font-space"
                  >
                    <option value="wiring">What Makes Me Lose Track of Time</option>
                    <option value="sdg_mission">My Global Mission (SDG Problem I Care About)</option>
                    <option value="spheres">My Favorite Spheres of Influence</option>
                    <option value="people_chat">Notes From Talking to Someone</option>
                    <option value="tiny_habit">My 30-Day Tiny Habit Journal</option>
                  </select>
                  <button
                    onClick={() => handleCreateNote()}
                    className="w-full bg-pcd-yellow text-pcd-purple-dark font-space font-bold uppercase text-xs py-2.5 hover:bg-pcd-yellow-hover transition-colors"
                  >
                    Create Notebook Page
                  </button>
                </div>

                <div className="bg-pcd-purple/20 border border-pcd-purple-light/20 p-4 space-y-2">
                  {notes.map((n) => (
                    <div
                      key={n.id}
                      onClick={() => setActiveNoteId(n.id)}
                      className={`p-3.5 border cursor-pointer transition-all ${
                        activeNote?.id === n.id
                          ? 'bg-pcd-yellow/15 border-pcd-yellow'
                          : 'bg-pcd-purple-dark/60 border-pcd-purple-light/20 hover:border-pcd-yellow/30'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-space uppercase text-pcd-yellow font-bold">
                          Notebook Page
                        </span>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            deleteNote(n.id);
                          }}
                          className="text-white/40 hover:text-red-400"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <div className="font-bold text-sm text-white mt-1">{n.title}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-8">
                {activeNote ? (
                  <div className="bg-pcd-purple/30 border border-pcd-purple-light/25 p-6">
                    <div className="flex items-center justify-between border-b border-pcd-purple-light/20 pb-4 mb-4">
                      <div>
                        <span className="text-xs font-space uppercase text-pcd-yellow font-bold">
                          My Personal Discovery Notebook • Saved Automatically
                        </span>
                        <h3 className="text-xl font-bold font-space text-white mt-1">
                          {activeNote.title}
                        </h3>
                      </div>
                    </div>
                    <textarea
                      rows={14}
                      value={activeNote.content}
                      onChange={(e) => updateActiveNoteContent(e.target.value)}
                      className="w-full bg-pcd-purple-dark/90 border border-pcd-purple-light/30 p-4 text-sm text-white leading-relaxed focus:outline-none focus:border-pcd-yellow"
                    />
                  </div>
                ) : null}
              </div>
            </div>

            {/* Step 6 Bottom Progression Footer */}
            <div className="bg-pcd-purple/40 border border-pcd-yellow/40 p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
              <button
                onClick={() => goToStep('step5_habits')}
                className="border border-pcd-purple-light/40 text-white/80 hover:text-pcd-yellow text-xs font-space font-bold uppercase px-5 py-3 transition-colors"
              >
                ← Back to Step 5: My Small Habits & Plan
              </button>
              <button
                onClick={() => goToStep('step7_blueprint')}
                className="bg-pcd-yellow text-pcd-purple-dark font-space font-bold uppercase text-xs px-6 py-3.5 hover:bg-pcd-yellow-hover transition-all flex items-center gap-2 shadow-lg"
              >
                <span>Continue to Step 7: View & Print My Final Blueprint</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* ===================================================================
            STEP 7: MY PERSONAL DIRECTION BLUEPRINT (PRINTABLE / SHAREABLE CARD)
           =================================================================== */}
        {activeTab === 'step7_blueprint' && (
          <div className="space-y-8">
            {/* Action Bar (Hidden when printing) */}
            <div className="bg-pcd-purple/35 border-2 border-pcd-yellow/50 p-6 sm:p-8 print:hidden">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div>
                  <span className="text-xs font-space font-bold uppercase tracking-widest text-pcd-yellow">
                    Step 7 of 7 • Your Complete Discovery Summary
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold font-space uppercase mt-1 mb-2">
                    My Personal Purpose & Career Direction Blueprint
                  </h2>
                  <p className="text-sm text-white/80 font-light max-w-2xl leading-relaxed">
                    Everything you discovered across Steps 1 to 6 is gathered right here on one page. Print or save it as a PDF, copy a summary to share with your parents, teacher, or PCD Mentor, or save a backup file to your phone or computer!
                  </p>
                </div>

                <div className="flex flex-wrap gap-3">
                  <button
                    onClick={() => window.print()}
                    className="bg-pcd-yellow text-pcd-purple-dark font-space font-bold uppercase text-xs px-5 py-3 hover:bg-pcd-yellow-hover transition-colors flex items-center gap-2 shadow-lg"
                  >
                    <Printer className="w-4 h-4" />
                    <span>Print / Save as PDF</span>
                  </button>

                  <button
                    onClick={copySummaryForMentorOrParent}
                    className="bg-pcd-purple-dark border border-pcd-yellow text-pcd-yellow font-space font-bold uppercase text-xs px-4 py-3 hover:bg-pcd-yellow/15 transition-colors flex items-center gap-2"
                  >
                    {copiedSummary ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                        <span className="text-emerald-300">Copied for Mentor/Parent!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>Copy Summary for Mentor/Parent</span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={handleSaveToPcdMentor}
                    disabled={savingBlueprint}
                    className="bg-emerald-500/20 border border-emerald-400/50 text-emerald-300 font-space font-bold uppercase text-xs px-4 py-3 hover:bg-emerald-500/30 transition-colors flex items-center gap-2"
                  >
                    <UserCheck className="w-4 h-4" />
                    <span>
                      {savingBlueprint
                        ? 'Saving...'
                        : blueprintRefCode
                          ? `Saved (${blueprintRefCode})`
                          : 'Save & Get PCD Mentor Code'}
                    </span>
                  </button>

                  <button
                    onClick={exportDiscoveryJson}
                    className="bg-pcd-purple-dark/80 border border-pcd-purple-light/40 text-white/85 font-space font-bold uppercase text-xs px-4 py-3 hover:border-pcd-yellow/50 transition-colors flex items-center gap-2"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download Backup (.json)</span>
                  </button>

                  <label className="bg-pcd-purple-dark/80 border border-pcd-purple-light/40 text-white/85 font-space font-bold uppercase text-xs px-4 py-3 hover:border-pcd-yellow/50 transition-colors flex items-center gap-2 cursor-pointer">
                    <Upload className="w-4 h-4" />
                    <span>Load Saved File</span>
                    <input
                      type="file"
                      accept=".json"
                      onChange={importDiscoveryJson}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              {blueprintStatusMsg && (
                <div className="mt-4 bg-emerald-500/15 border border-emerald-400/40 p-3.5 text-xs text-emerald-200 font-space">
                  ✓ {blueprintStatusMsg}
                </div>
              )}
            </div>

            {/* PRINTABLE / SHAREABLE BLUEPRINT SHEET */}
            <div className="bg-pcd-purple-dark border-2 border-pcd-yellow p-6 sm:p-10 space-y-8 print:bg-white print:text-black print:border-black">
              {/* Blueprint Header */}
              <div className="border-b-2 border-pcd-yellow/50 pb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-space font-bold uppercase tracking-widest text-pcd-yellow print:text-black">
                    PCD Youth Purpose & Career Direction Blueprint
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-extrabold font-space uppercase mt-1">
                    {studentName ? `${studentName}’s Direction Blueprint` : 'My Personal Direction Blueprint'}
                  </h2>
                  <p className="text-xs sm:text-sm text-white/80 print:text-black mt-1">
                    <strong>Current Life Stage:</strong> {currentStageInfo.title} ({currentStageInfo.ageRange}) — {currentStageInfo.subtitle}
                  </p>
                </div>
                <div className="text-left sm:text-right font-space text-xs">
                  {blueprintRefCode && (
                    <div className="bg-pcd-yellow text-pcd-purple-dark font-extrabold px-3 py-1 inline-block mb-1">
                      Mentor Code: {blueprintRefCode}
                    </div>
                  )}
                  <div className="text-white/60 print:text-black">
                    Date: {new Date().toLocaleDateString()}
                  </div>
                </div>
              </div>

              {/* Section 1: Natural Wiring & Broad Streams */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-6 bg-pcd-purple/30 border border-pcd-purple-light/30 p-5">
                  <div className="text-xs font-space font-bold uppercase text-pcd-yellow mb-2">
                    1. How I Am Naturally Wired (Broad Streams)
                  </div>
                  <div className="text-xl font-extrabold font-space uppercase mb-1">
                    Primary: {BROAD_STREAMS[wiringProfile.primaryStream].name} ({wiringProfile.streamTotals[wiringProfile.primaryStream]}%)
                  </div>
                  <p className="text-xs text-white/85 font-light leading-relaxed mb-3">
                    {BROAD_STREAMS[wiringProfile.primaryStream].description}
                  </p>
                  <div className="text-xs border-t border-pcd-purple-light/20 pt-2">
                    <strong className="text-pcd-yellow">Secondary Stream Blend:</strong>{' '}
                    {BROAD_STREAMS[wiringProfile.secondaryStream].name} ({wiringProfile.streamTotals[wiringProfile.secondaryStream]}%)
                  </div>
                </div>

                <div className="lg:col-span-6 bg-pcd-purple/30 border border-pcd-purple-light/30 p-5">
                  <div className="text-xs font-space font-bold uppercase text-pcd-yellow mb-2">
                    2. What Matters Most at My Current Stage ({currentStageInfo.ageRange})
                  </div>
                  <p className="text-xs text-white/90 font-light leading-relaxed mb-3">
                    {currentStageInfo.whatMattersMost}
                  </p>
                  <div className="text-xs text-emerald-300 border-t border-pcd-purple-light/20 pt-2">
                    <strong>Remember:</strong> {currentStageInfo.whatNotToStressOver}
                  </div>
                </div>
              </div>

              {/* Section 1B: My Season of Conviction (6-to-12 Month Focused Commitment) */}
              <div className="bg-pcd-purple/35 border-2 border-pcd-yellow/50 p-5">
                <div className="text-xs font-space font-bold uppercase text-pcd-yellow mb-1">
                  🔥 My Season of Conviction (My 6-to-12 Month Focus — “You Can’t Steer a Parked Car”)
                </div>
                <div className="text-base sm:text-lg font-bold text-white mb-1">
                  {convictionFocus || 'Exploring my chosen Spheres of Influence and practicing 1–2 small weekly habits with focus.'}
                </div>
                {convictionWhy && (
                  <p className="text-xs text-white/85 font-light">
                    <strong className="text-emerald-300">Why This Matters to Me:</strong> {convictionWhy}
                  </p>
                )}
              </div>

              {/* Section 2: Chosen Spheres of Influence & SDG Global Missions */}
              <div className="space-y-4">
                <h3 className="text-lg font-extrabold font-space uppercase text-pcd-yellow border-b border-pcd-purple-light/25 pb-2">
                  3. My Chosen Spheres of Influence & SDG Global Missions
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {activeSpheresList.map((sp) => {
                    const br = SPHERE_LEARNING_BRIDGES[sp.id];
                    return (
                      <div
                        key={sp.id}
                        className="bg-pcd-purple/25 border border-pcd-yellow/35 p-4 flex flex-col justify-between"
                      >
                        <div>
                          <span className="text-[10px] font-space font-bold text-emerald-300 block mb-1">
                            🎯 {sp.sdgBadge}
                          </span>
                          <h4 className="text-base font-bold font-space uppercase mb-1">
                            {sp.name}
                          </h4>
                          <p className="text-xs text-white/80 font-light mb-3">
                            <strong>Problem I Help Solve:</strong> {sp.worldProblemSolved}
                          </p>
                        </div>
                        {br && (
                          <div className="border-t border-pcd-purple-light/20 pt-2 text-[11px] text-white/80">
                            <strong className="text-pcd-yellow">Helpful Subjects:</strong>{' '}
                            {br.coreSchoolSubjects.slice(0, 4).join(', ')}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Hybrid Combination Summary */}
                {dynamicHybridIdeas.length > 0 && (
                  <div className="bg-pcd-purple/35 border border-pcd-yellow/40 p-4">
                    <div className="text-xs font-space font-bold uppercase text-pcd-yellow mb-1">
                      ✨ How I Can Blend My Chosen Spheres Together:
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                      {dynamicHybridIdeas.slice(0, 2).map((hyb, idx) => (
                        <div key={idx}>
                          <strong>{hyb.pairTitle}:</strong> {hyb.blendIdea}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Section 3: Starred Career Paths & 7-Day Test Drives */}
              <div className="space-y-4">
                <h3 className="text-lg font-extrabold font-space uppercase text-pcd-yellow border-b border-pcd-purple-light/25 pb-2">
                  4. My Starred Tailored Paths & 7-Day Tiny Test Drives
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {starredPathsList.map((item) => (
                    <div
                      key={item.path.id}
                      className="bg-pcd-purple/25 border border-pcd-purple-light/30 p-4 flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-1 mb-1">
                          <span className="text-[10px] font-space uppercase text-pcd-yellow font-bold">
                            {item.sphereName}
                          </span>
                          <span className="text-[9px] font-space uppercase px-1.5 py-0.5 bg-pcd-purple-dark/80 border border-pcd-purple-light/30 text-white/80">
                            {item.trackBadge}
                          </span>
                        </div>
                        <h4 className="text-base font-bold font-space uppercase mt-0.5 mb-2">
                          ★ {item.path.title}
                        </h4>
                        <p className="text-xs text-white/80 font-light mb-2">
                          {item.path.whatYouDo}
                        </p>
                      </div>
                      <div className="bg-pcd-purple-dark/70 border border-pcd-yellow/25 p-2.5 text-xs">
                        <strong className="text-pcd-yellow block">7-Day Test Drive:</strong>
                        <span className="font-light">{item.path.tinyTestDrive}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Section 4: My Small Habits & Next Steps */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-7 space-y-3">
                  <h3 className="text-lg font-extrabold font-space uppercase text-pcd-yellow border-b border-pcd-purple-light/25 pb-2">
                    5. My Small Habits & Action Plan
                  </h3>
                  <div className="space-y-2">
                    {tasks.slice(0, 6).map((t) => (
                      <div
                        key={t.id}
                        className="bg-pcd-purple/20 border border-pcd-purple-light/25 p-3 flex items-start justify-between gap-3 text-xs"
                      >
                        <div>
                          <div className="font-bold">
                            [{t.horizon}] {t.title}
                          </div>
                          <div className="text-white/75 font-light">{t.description}</div>
                        </div>
                        <span className="text-[10px] font-space uppercase px-2 py-0.5 bg-pcd-yellow/20 text-pcd-yellow shrink-0">
                          {t.status === 'done' ? 'Done ✓' : t.status === 'in_progress' ? 'Doing Now' : 'To Do'}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-5 space-y-3">
                  <h3 className="text-lg font-extrabold font-space uppercase text-pcd-yellow border-b border-pcd-purple-light/25 pb-2">
                    6. My Growing Life-Long Skills
                  </h3>
                  <div className="space-y-2">
                    {Object.entries(skillLevels).map(([sk, lvl]) => (
                      <div
                        key={sk}
                        className="bg-pcd-purple/20 border border-pcd-purple-light/25 p-2.5 flex items-center justify-between text-xs"
                      >
                        <span>{sk}</span>
                        <span className="font-space font-bold text-pcd-yellow">{lvl}/5</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Step 7 Bottom Progression Footer (Hidden when printing) */}
            <div className="bg-pcd-purple/40 border border-pcd-yellow/40 p-5 flex flex-col sm:flex-row items-center justify-between gap-4 print:hidden">
              <button
                onClick={() => goToStep('step6_mentor')}
                className="border border-pcd-purple-light/40 text-white/80 hover:text-pcd-yellow text-xs font-space font-bold uppercase px-5 py-3 transition-colors"
              >
                ← Back to Step 6: Notebook & AI Mentor
              </button>
              <button
                onClick={() => window.print()}
                className="bg-pcd-yellow text-pcd-purple-dark font-space font-bold uppercase text-xs px-6 py-3.5 hover:bg-pcd-yellow-hover transition-all flex items-center gap-2 shadow-lg"
              >
                <Printer className="w-4 h-4" />
                <span>Print / Save My Blueprint as PDF</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
