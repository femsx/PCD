import { createClient } from 'next-sanity'

export interface Testimonial {
  _id: string
  name: string
  role: string
  location: string
  quote: string
  avatarUrl?: string
}

export interface UpcomingEvent {
  _id: string
  title: string
  date: string
  location: string
  registrationLink: string
  description?: string
}

export interface BlogPost {
  _id: string
  title: string
  slug: { current: string }
  category: string
  excerpt: string
  publishedAt: string
  imageUrl?: string
  content?: string
  author?: {
    name: string
    role: string
    avatarUrl?: string
  }
}

export interface Milestone {
  _id: string
  year: string
  title: string
  description: string
}

export interface TeamMember {
  _id: string
  name: string
  role: string
  bio: string
  imageUrl?: string
}

export interface CurriculumModule {
  _id: string
  title: string
  description: string
  outcomes: string[]
}

export interface GalleryItem {
  _id: string
  title: string
  description?: string
  category: 'Cohorts' | 'Seminars' | 'Retreats' | 'Community'
  date: string
  imageUrl?: string
}

// Configured with placeholders, falling back to beautiful mock data for a global brand
const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'PLACEHOLDER_ID'
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production'
const apiVersion = '2024-05-20'

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: true,
})

// Rich mock data representing PCD as a premium global brand
const MOCK_TESTIMONIALS: Testimonial[] = [
  {
    _id: 'mock-test-1',
    name: 'Sarah Jenkins',
    role: 'Management Consultant',
    location: 'London, UK',
    quote: "PCD completely transformed how I view my career. I realized that my profession is not just a way to make a living, but an active channel to express God's purpose in the marketplace.",
  },
  {
    _id: 'mock-test-2',
    name: 'David Adebayo',
    role: 'Tech Entrepreneur',
    location: 'Houston, USA',
    quote: "Integrating my spiritual identity with practical strategic career alignment gave me the clarity I was searching for. The mentorship and community at PCD are unmatched.",
  },
  {
    _id: 'mock-test-3',
    name: 'Chloe Martinez',
    role: 'Non-profit Director',
    location: 'Toronto, Canada',
    quote: "The pillar of Urgent Action & Stewardship taught me how to live intentionally with urgency and grace. PCD gave me the tools to align my day-to-day work with divine vision.",
  },
]

const MOCK_EVENTS: UpcomingEvent[] = [
  {
    _id: 'mock-event-1',
    title: 'Strategic Career Alignment Summit 2026',
    date: '2026-06-15T18:00:00Z',
    location: 'Online (Global Zoom Webinar)',
    registrationLink: 'https://zoom.us/webinar/register/pcd-summit',
    description: 'Learn how to align your career choices and professional skills with a God-given vision to make a lasting global impact.',
  },
  {
    _id: 'mock-event-2',
    title: 'Spiritual Identity & Purpose Workshop',
    date: '2026-07-02T19:00:00Z',
    location: 'Online (PCD Virtual Hub)',
    registrationLink: 'https://zoom.us/webinar/register/pcd-identity',
    description: 'Discover who you are in Christ, identify your unique spiritual gifts, and understand why you exist in this specific season.',
  },
]

const MOCK_POSTS: BlogPost[] = [
  {
    _id: 'mock-post-1',
    title: 'Defining Purpose in a Distracted World',
    category: 'Defining Purpose',
    excerpt: 'In an era of endless scrolling and social pressure, how do we quiet the noise and align our hearts to hear God\'s specific call for our lives?',
    slug: { current: 'defining-purpose-in-a-distracted-world' },
    publishedAt: '2026-05-18T10:00:00Z',
    content: `In an era of endless scrolling, notification banners, and relentless societal pressures, finding genuine focus can feel like an impossible task. We live in a world that clamors for our attention, yet the most critical voice we need to hear operates in a gentle whisper.

## 1. The Noise of a Digital Generation
Every day, we are bombarded with visual streams of other people's milestones. From career advancements to lavish lifestyles, this constant intake feeds a subterranean anxiety: the fear of falling behind. However, true vocational identity is not conceived in competitive pacing. It is discovered in deliberate solitude. 

> "Be still, and know that I am God... I will be exalted among the nations, I will be exalted in the earth." — Psalm 46:10

To quiet the external expectations is to create a digital sanctuary where your thoughts can realign with divine coordinates.

## 2. The Sovereignty of Your Calling
Your "sovereign why" is the foundational truth that you were created on purpose, by design, for a specific timeline in history. God did not create you to merely absorb resources or fit into generic corporate moulds; you are an active, designated representative of His grace. 

When you anchor your sense of identity first in who God says you are, your profession shifts from a source of absolute validation to a secondary channel of divine expression. You are freed from the desperate need to prove yourself because you are already fully approved in Him.

## 3. Practical Steps to Build Solitude
To integrate quietness into your modern career path, consider establishing these small habits:
* **The First Hour Rule**: Keep your phone out of reach for the first 60 minutes of your morning. Spend this time in scripture, prayer, and silent journaling.
* **Intention Breaks**: Set a brief mid-day alarm to step away from screens, take deep breaths, and recite a short prayer of gratitude.
* **Weekly Digital Sabbaths**: Dedicate a 4- to 8-hour block on weekends entirely offline. Reconnect with nature, mature peers, and spiritual materials.

By guarding your attention, you turn a distracted environment into an intentional, purposeful workspace.`,
    author: {
      name: 'Pastor Joshua Elijah',
      role: 'Founder & Visionary Guide',
    }
  },
  {
    _id: 'mock-post-2',
    title: 'Your Career: A Channel of Divine Grace',
    category: 'Strategic Career Alignment',
    excerpt: 'A career is more than a title. Discover how your everyday work can become a holy expression of God\'s intent and influence in the world.',
    slug: { current: 'your-career-channel-of-divine-grace' },
    publishedAt: '2026-05-12T14:30:00Z',
    content: `For decades, a subtle but damaging boundary has been drawn between the "spiritual" and the "secular". We have been taught that spiritual work only happens within church walls, while our professional careers are simply practical measures to pay bills. This divide is completely unbiblical. Your career is not a secular necessity; it is a holy channel of divine grace.

## 1. Reclaiming the Sacred-Secular Divide
In scripture, the Hebrew word *Avodah* carries a dual meaning: it translates to both "work" and "worship". There is no division. When you construct software, balance financial ledgers, or treat patients with absolute precision, you are performing an act of service that mirrors God's creative order.

By understanding that your desk is an altar, the quality of your work becomes a direct representation of your faith.

## 2. Excellence as a Spiritual Habit
The market does not reward mediocre outcomes, nor does God's intent call for lazy execution. Excellence is a primary credential for marketplace influence. Look at Daniel in Babylon—he was chosen because of his exceptional skill, sharp mind, and outstanding integrity.

To align strategically:
1. **Develop High-Value Skills**: Dedicate yourself to master-level competency. Learn the advanced tools, read the case studies, and perfect your craft.
2. **Prioritize Ethical Anchors**: Be the colleague who refuses to cut corners, who communicates with complete candor, and who supports peers selflessly.
3. **Model Stewardship**: Treat every company budget or client project as if you were managing resources directly entrusted to you by God.

## 3. Working for a Higher Auditory
When your main reviewer is no longer just your corporate manager, but the Creator of the universe, your daily motivation shifts. You no longer work for accolades or fear criticism. You work with a profound, peace-filled confidence, knowing that your ultimate reward is an eternal legacy.`,
    author: {
      name: 'Dr. Michelle Vance',
      role: 'Career Alignment Specialist',
    }
  },
  {
    _id: 'mock-post-3',
    title: 'The Art of Urgent Stewardship',
    category: 'Intentional Living',
    excerpt: 'Living intentionally with urgency and grace means treating our time, talents, and opportunities as sacred resources entrusted to us by God.',
    slug: { current: 'art-of-urgent-stewardship' },
    publishedAt: '2026-05-05T09:15:00Z',
    content: `Time is a non-renewable currency. Every second represents an allocation of sovereign grace. The third pillar of PCD is Urgent Action and Stewardship—a call to live with bold intentionality, recognizing that our days are finite and our assignments are significant.

## 1. Redemptive Stewardship
Stewardship is the recognition that we do not own our lives, talents, or opportunities; we are merely caretakers. The question is not, "What do I want to build for myself?" but rather, "How can I deploy what has been loaned to me for the greatest redemptive yield?"

When we view our time through this lens, procrastination and complacency are replaced by a healthy, energetic urgency.

## 2. Setting Eternal Milestones
A standard career plan focus solely on salary targets, promotion cycles, and retirement plans. An intentional, steward-focused roadmap measures progress differently:
* **Influence Yield**: Are you actively cultivating environments of peace, ethical standards, and mentorship in your current workspace?
* **Resource Deployment**: How are you sharing your financial resources, time, and insights to lift up other young leaders in your community?
* **Accountability Metrics**: Do you have a circle of trusted peers who can challenge your blind spots and protect your vision from drift?

## 3. Taking Courageous Faith Actions
Stewardship requires action. The servant who buried his talent out of fear was called lazy because he refused to take a risk. Don't let vocational anxiety freeze you in place. Step out in faith: initiate the new venture, apply for that stretch role, write the proposal, or speak up for values in the boardroom.

Live deliberately, act with grace, and steward with urgency. Your legacy is waiting.`,
    author: {
      name: 'Emmanuel Okoye',
      role: 'Programme Director',
    }
  },
]

const MOCK_MILESTONES: Milestone[] = [
  {
    _id: 'mock-mile-1',
    year: '2023',
    title: 'The Vision Conceived',
    description: 'PCD was founded as a faith-inspired initiative to address the critical gap between professional career development and spiritual identity among young people.',
  },
  {
    _id: 'mock-mile-2',
    year: '2024',
    title: 'PCD 1.0 Launch',
    description: 'Our inaugural virtual summit successfully equipped over 100 participants, combining strategic teachings, roadmap creation, and small-group mentorship.',
  },
  {
    _id: 'mock-mile-3',
    year: '2025',
    title: 'Global Expansion & PCD 2.0',
    description: 'PCD expanded into a global brand, connecting guides and participants across multiple continents, launching a dedicated virtual learning hub, and refining our curriculum.',
  },
]

const MOCK_TEAM: TeamMember[] = [
  {
    _id: 'mock-team-1',
    name: 'Pastor Joshua Elijah',
    role: 'Founder & Visionary Guide',
    bio: 'Deeply committed to helping the next generation align their career pursuits with a God-given assignment.',
  },
  {
    _id: 'mock-team-2',
    name: 'Dr. Michelle Vance',
    role: 'Career Alignment Specialist',
    bio: 'With over 15 years in human resources and career counseling, she translates spiritual purpose into practical corporate strategy.',
  },
  {
    _id: 'mock-team-3',
    name: 'Emmanuel Okoye',
    role: 'Programme Director',
    bio: 'Coordinates global mentorship tracks and ensures that participants transition smoothly from learning to urgent stewardship.',
  },
]

const MOCK_CURRICULUM: CurriculumModule[] = [
  {
    _id: 'mock-curr-1',
    title: 'Defining Purpose',
    description: 'Discovering your identity and sovereign why. Learn to quiet external expectations and listen to God\'s intentional call.',
    outcomes: [
      'Define your spiritual gifts and unique redemptive design.',
      'Deconstruct cultural timeline pressures and vocational anxieties.',
      'Draft a personalized Personal Purpose Statement aligned with faith foundations.'
    ]
  },
  {
    _id: 'mock-curr-2',
    title: 'Strategic Career Alignment',
    description: 'Mapping professional skills, passions, and markets onto a God-given vision. Understand your career as a channel for kingdom impact.',
    outcomes: [
      'Evaluate career options using a faith-driven alignment rubric.',
      'Develop high-value marketplace skills that command influence and respect.',
      'Create a 5-year strategic career roadmap that honors your calling.'
    ]
  },
  {
    _id: 'mock-curr-3',
    title: 'Alignment with Divine Vision',
    description: 'Co-creating your future with the Holy Spirit. Learn to submit strategic professional planning to sovereign directions and timing.',
    outcomes: [
      'Establish spiritual habits for daily career guidance and peace.',
      'Identify and navigate divine transitions, waiting seasons, and open doors.',
      'Master marketplace self-leadership and ethics anchored in Christian integrity.'
    ]
  },
  {
    _id: 'mock-curr-4',
    title: 'Intentional Living',
    description: 'Living with bold urgency, grace, and deliberate action. Master personal stewardship to make a lasting eternal legacy.',
    outcomes: [
      'Implement time and resource management strategies under stewardship principles.',
      'Take courageous, faith-based actions to initiate new projects or ventures.',
      'Build peer accountability partnerships to protect your vision long-term.'
    ]
  }
]

const MOCK_GALLERY: GalleryItem[] = [
  {
    _id: 'mock-gal-1',
    title: 'Autumn Cohort Orientation',
    description: 'Our global participants meeting for the first time in their peer groups to establish study circles and discuss their Personal Purpose Statements.',
    category: 'Cohorts',
    date: '2025-10-12',
    imageUrl: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80'
  },
  {
    _id: 'mock-gal-2',
    title: 'Marketplace Leadership Summit',
    description: 'Pastor Joshua Elijah keynote address at the London Summit, detailing the theology of workplace excellence and marketplace alignment.',
    category: 'Seminars',
    date: '2025-11-18',
    imageUrl: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=800&q=80'
  },
  {
    _id: 'mock-gal-3',
    title: 'Lakeside Spiritual Reflection Retreat',
    description: 'A beautiful morning session where students took time in complete silence by the lake to meditate, journal, and reflect on their divine assignments.',
    category: 'Retreats',
    date: '2026-03-05',
    imageUrl: 'https://images.unsplash.com/photo-1492534513006-37715f336a39?auto=format&fit=crop&w=800&q=80'
  },
  {
    _id: 'mock-gal-4',
    title: 'One-on-One Mentorship Roundtable',
    description: 'Dr. Michelle Vance hosting an interactive career alignment session, reviewing curriculum progress and CV templates for upcoming internship applications.',
    category: 'Community',
    date: '2026-04-10',
    imageUrl: 'https://images.unsplash.com/photo-1531538606174-0f90ff5dce83?auto=format&fit=crop&w=800&q=80'
  },
  {
    _id: 'mock-gal-5',
    title: 'Cohort Team Project Presentation',
    description: 'Participants from our North American group presenting their joint case study on integrating ethical standards and corporate governance inside tech organizations.',
    category: 'Cohorts',
    date: '2025-12-08',
    imageUrl: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80'
  },
  {
    _id: 'mock-gal-6',
    title: 'Vocation and Identity Webinar',
    description: 'Over 200 young professionals joined this live webinar session covering redemptive career plans and modern work stewardship principles.',
    category: 'Seminars',
    date: '2026-02-14',
    imageUrl: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80'
  }
]

// Service layer which safely falls back if Sanity is not connected or returns empty/errors
export async function getTestimonials(): Promise<Testimonial[]> {
  if (projectId === 'PLACEHOLDER_ID') {
    return MOCK_TESTIMONIALS
  }
  try {
    const query = `*[_type == "testimonial"]{
      _id,
      name,
      role,
      location,
      quote,
      "avatarUrl": avatar.asset->url
    }`
    const result = await client.fetch<Testimonial[]>(query)
    return result && result.length > 0 ? result : MOCK_TESTIMONIALS
  } catch (error) {
    console.warn('Error fetching testimonials from Sanity, falling back to mock data:', error)
    return MOCK_TESTIMONIALS
  }
}

export async function getUpcomingEvents(): Promise<UpcomingEvent[]> {
  if (projectId === 'PLACEHOLDER_ID') {
    return MOCK_EVENTS
  }
  try {
    const query = `*[_type == "event"] | order(date asc){
      _id,
      title,
      date,
      location,
      registrationLink,
      description
    }`
    const result = await client.fetch<UpcomingEvent[]>(query)
    return result && result.length > 0 ? result : MOCK_EVENTS
  } catch (error) {
    console.warn('Error fetching events from Sanity, falling back to mock data:', error)
    return MOCK_EVENTS
  }
}

export async function getLatestPosts(): Promise<BlogPost[]> {
  if (projectId === 'PLACEHOLDER_ID') {
    return MOCK_POSTS.slice(0, 3)
  }
  try {
    const query = `*[_type == "post"] | order(publishedAt desc)[0...3]{
      _id,
      title,
      slug,
      category,
      excerpt,
      publishedAt,
      "imageUrl": mainImage.asset->url,
      content,
      "author": {
        "name": author->name,
        "role": author->role,
        "avatarUrl": author->image.asset->url
      }
    }`
    const result = await client.fetch<BlogPost[]>(query)
    return result && result.length > 0 ? result : MOCK_POSTS.slice(0, 3)
  } catch (error) {
    console.warn('Error fetching blog posts from Sanity, falling back to mock data:', error)
    return MOCK_POSTS.slice(0, 3)
  }
}

export async function getAllPosts(): Promise<BlogPost[]> {
  if (projectId === 'PLACEHOLDER_ID') {
    return MOCK_POSTS
  }
  try {
    const query = `*[_type == "post"] | order(publishedAt desc){
      _id,
      title,
      slug,
      category,
      excerpt,
      publishedAt,
      "imageUrl": mainImage.asset->url,
      content,
      "author": {
        "name": author->name,
        "role": author->role,
        "avatarUrl": author->image.asset->url
      }
    }`
    const result = await client.fetch<BlogPost[]>(query)
    return result && result.length > 0 ? result : MOCK_POSTS
  } catch (error) {
    console.warn('Error fetching all blog posts from Sanity, falling back to mock data:', error)
    return MOCK_POSTS
  }
}

export async function getPostBySlug(slug: string): Promise<BlogPost | null> {
  if (projectId === 'PLACEHOLDER_ID') {
    const match = MOCK_POSTS.find(p => p.slug.current === slug)
    return match || null
  }
  try {
    const query = `*[_type == "post" && slug.current == $slug][0]{
      _id,
      title,
      slug,
      category,
      excerpt,
      publishedAt,
      "imageUrl": mainImage.asset->url,
      content,
      "author": {
        "name": author->name,
        "role": author->role,
        "avatarUrl": author->image.asset->url
      }
    }`
    const result = await client.fetch<BlogPost | null>(query, { slug })
    return result || MOCK_POSTS.find(p => p.slug.current === slug) || null
  } catch (error) {
    console.warn(`Error fetching blog post by slug ${slug} from Sanity, falling back to mock:`, error)
    return MOCK_POSTS.find(p => p.slug.current === slug) || null
  }
}

export async function getMilestones(): Promise<Milestone[]> {
  if (projectId === 'PLACEHOLDER_ID') {
    return MOCK_MILESTONES
  }
  try {
    const query = `*[_type == "milestone"] | order(year asc){
      _id,
      year,
      title,
      description
    }`
    const result = await client.fetch<Milestone[]>(query)
    return result && result.length > 0 ? result : MOCK_MILESTONES
  } catch (error) {
    console.warn('Error fetching milestones from Sanity, falling back to mock data:', error)
    return MOCK_MILESTONES
  }
}

export async function getTeamMembers(): Promise<TeamMember[]> {
  if (projectId === 'PLACEHOLDER_ID') {
    return MOCK_TEAM
  }
  try {
    const query = `*[_type == "teamMember"]{
      _id,
      name,
      role,
      bio,
      "imageUrl": image.asset->url
    }`
    const result = await client.fetch<TeamMember[]>(query)
    return result && result.length > 0 ? result : MOCK_TEAM
  } catch (error) {
    console.warn('Error fetching team members from Sanity, falling back to mock data:', error)
    return MOCK_TEAM
  }
}

export async function getCurriculumModules(): Promise<CurriculumModule[]> {
  if (projectId === 'PLACEHOLDER_ID') {
    return MOCK_CURRICULUM
  }
  try {
    const query = `*[_type == "curriculumModule"]{
      _id,
      title,
      description,
      outcomes
    }`
    const result = await client.fetch<CurriculumModule[]>(query)
    return result && result.length > 0 ? result : MOCK_CURRICULUM
  } catch (error) {
    console.warn('Error fetching curriculum modules from Sanity, falling back to mock data:', error)
    return MOCK_CURRICULUM
  }
}

export async function getGalleryItems(): Promise<GalleryItem[]> {
  if (projectId === 'PLACEHOLDER_ID') {
    return MOCK_GALLERY
  }
  try {
    const query = `*[_type == "galleryItem"] | order(date desc){
      _id,
      title,
      description,
      category,
      date,
      "imageUrl": image.asset->url
    }`
    const result = await client.fetch<GalleryItem[]>(query)
    return result && result.length > 0 ? result : MOCK_GALLERY
  } catch (error) {
    console.warn('Error fetching gallery items from Sanity, falling back to mock data:', error)
    return MOCK_GALLERY
  }
}
