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
  category?: 'purpose' | 'career'
}

export interface GalleryItem {
  _id: string
  title: string
  description?: string
  category: 'Seminars' | 'Teaching Series' | 'Events' | 'PCD 1.0'
  date: string
  imageUrl?: string
}

export interface GalleryCollection {
  _id: string
  title: string
  slug: { current: string }
  coverImageUrl?: string
  date: string
  imageCount: number
}

export interface GalleryCollectionDetail {
  _id: string
  title: string
  slug: { current: string }
  coverImageUrl?: string
  date: string
  images: Array<{
    url: string
    caption?: string
    alt?: string
  }>
}

export interface InstagramPost {
  _id: string
  caption: string
  platform: 'instagram' | 'facebook'
  postUrl: string
  imageUrl?: string
  publishedAt: string
}

export interface PcdEventConfig {
  _id: string
  title: string
  eventFlyerUrl?: string
  phase2FlyerUrl?: string
  phase1Status: 'active' | 'locked'
  phase2Status: 'active' | 'locked'
  registrationDeadline?: string
  flashbackImages?: Array<{
    _id: string
    title: string
    description?: string
    imageUrl?: string
  }>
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
    name: 'Sarah Oyebade',
    role: 'Writer',
    location: 'Ondo, Nigeria',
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

const MOCK_EVENTS: UpcomingEvent[] = [];
const MOCK_POSTS: BlogPost[] = [];
const MOCK_MILESTONES: Milestone[] = [];
const MOCK_TEAM: TeamMember[] = [];

const MOCK_CURRICULUM: CurriculumModule[] = [
  {
    _id: 'mock-curr-1',
    title: 'Identity: The Original Blueprint',
    description: 'Knowing who you are before the world tells you. Discovering your true spiritual identity in Christ and understanding why you exist in this season.',
    outcomes: [
      'Define your spiritual gifts and unique redemptive design.',
      'Deconstruct cultural timeline pressures and vocational anxieties.',
      'Draft a personalized Personal Purpose Statement aligned with faith foundations.'
    ]
  },
  {
    _id: 'mock-curr-2',
    title: 'You Were Sent Here',
    description: 'Understanding calling and assignment. Map professional skills, passions, and markets onto a God-given vision to understand your career as a channel for kingdom impact.',
    outcomes: [
      'Identify your specific sphere of influence and career assignment.',
      'Align your skills and market opportunities with divine positioning.',
      'Formulate an action plan to fulfill your calling in your chosen industry.'
    ]
  },
  {
    _id: 'mock-curr-3',
    title: 'Wired: Passion and Potential',
    description: 'Unlocking the gifts, interests and strengths wired into you. Explore how your innate capabilities and desires are designed for marketplace excellence.',
    outcomes: [
      'Assess and map your natural talents, strengths, and spiritual gifts.',
      'Identify the alignment between your passions and professional avenues.',
      'Harness your potential to create value and influence in your career.'
    ]
  },
  {
    _id: 'mock-curr-4',
    title: 'It\'s All Part of the Plan',
    description: 'How your story, pain and experiences are preparation. Deconstruct how past challenges and background elements build your leadership capacity.',
    outcomes: [
      'Trace the redemptive thread of your unique life story and background.',
      'Repurpose past setbacks and struggles into empathy and marketplace value.',
      'Leverage lessons from your history to lead others with wisdom and integrity.'
    ]
  },
  {
    _id: 'mock-curr-5',
    title: 'Vision and Strategy',
    description: 'Turning purpose into a plan you can actually execute. Establish strategic goals and career roadmaps that transform big-picture vision into daily execution.',
    outcomes: [
      'Create a detailed 5-year strategic career roadmap.',
      'Set actionable, values-aligned professional and spiritual goals.',
      'Master tactical tools to measure and sustain career progress.'
    ]
  },
  {
    _id: 'mock-curr-6',
    title: 'The Engine: Faith',
    description: 'Living and working with intention, conviction and purpose. Anchoring your marketplace habits in daily devotion, spiritual discipline, and divine wisdom.',
    outcomes: [
      'Establish core spiritual habits for daily career guidance and peace.',
      'Maintain moral clarity and Christian integrity in high-pressure environments.',
      'Operate as a marketplace minister, bringing faith to your workspace.'
    ]
  },
  {
    _id: 'mock-curr-7',
    title: 'Relationships and Community',
    description: 'Mentorship, network, accountability, and collaboration. Build a strong support ecosystem of experienced guides and peers.',
    outcomes: [
      'Connect with seasoned mentors in your industry for 1-on-1 coaching.',
      'Cultivate a high-value professional network aligned with your values.',
      'Participate in active peer study circles for mutual growth and safety.'
    ]
  },
  {
    _id: 'mock-curr-8',
    title: 'Finish What You Started',
    description: 'How to sustain purpose, walk in excellence, and finish strong. Build the resilience and strategic habits needed to stay committed to your life assignment.',
    outcomes: [
      'Develop long-term persistence and self-discipline strategies.',
      'Handle career transitions and setbacks with grace and fortitude.',
      'Ensure a sustainable pace that avoids burnout while pursuing excellence.'
    ]
  }
]

const MOCK_GALLERY: GalleryItem[] = [
  {
    _id: 'mock-gal-1',
    title: 'Autumn Seminar Orientation',
    description: 'Our global participants meeting for the first time in their peer groups to establish study circles and discuss their Personal Purpose Statements.',
    category: 'PCD 1.0',
    date: '2025-10-12',
    imageUrl: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80'
  },
  {
    _id: 'mock-gal-2',
    title: 'Marketplace Leadership Summit',
    description: 'Pastor Joshua Elijah keynote address at the London Summit, detailing the theology of workplace excellence and marketplace alignment.',
    category: 'PCD 1.0',
    date: '2025-11-18',
    imageUrl: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=800&q=80'
  },
  {
    _id: 'mock-gal-3',
    title: 'Lakeside Spiritual Reflection Session',
    description: 'A beautiful morning session where students took time in complete silence by the lake to meditate, journal, and reflect on their divine assignments.',
    category: 'PCD 1.0',
    date: '2026-03-05',
    imageUrl: 'https://images.unsplash.com/photo-1492534513006-37715f336a39?auto=format&fit=crop&w=800&q=80'
  },
  {
    _id: 'mock-gal-4',
    title: 'One-on-One Mentorship Roundtable',
    description: 'Dr. Michelle Vance hosting an interactive career alignment session, reviewing curriculum progress and CV templates for upcoming internship applications.',
    category: 'PCD 1.0',
    date: '2026-04-10',
    imageUrl: 'https://images.unsplash.com/photo-1531538606174-0f90ff5dce83?auto=format&fit=crop&w=800&q=80'
  },
  {
    _id: 'mock-gal-5',
    title: 'Seminar Team Project Presentation',
    description: 'Participants from our North American group presenting their joint case study on integrating ethical standards and corporate governance inside tech organizations.',
    category: 'PCD 1.0',
    date: '2025-12-08',
    imageUrl: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80'
  },
  {
    _id: 'mock-gal-6',
    title: 'Vocation and Identity Webinar',
    description: 'Over 200 young professionals joined this live webinar session covering redemptive career plans and modern work stewardship principles.',
    category: 'PCD 1.0',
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
      outcomes,
      category
    }`
    const result = await client.fetch<CurriculumModule[]>(query)
    return result && result.length > 0 ? result : MOCK_CURRICULUM
  } catch (error) {
    console.warn('Error fetching curriculum modules from Sanity, falling back to mock data:', error)
    return MOCK_CURRICULUM
  }
}

export async function getGalleryCollections(): Promise<GalleryCollection[]> {
  if (projectId === 'PLACEHOLDER_ID') {
    return [
      {
        _id: 'mock-col-1',
        title: 'PCD 1.0',
        slug: { current: 'pcd-1-0' },
        coverImageUrl: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80',
        date: '2025-10-12',
        imageCount: 6,
      }
    ]
  }
  try {
    const query = `*[_type == "galleryCollection"] | order(date desc){
      _id,
      title,
      slug,
      "coverImageUrl": coverImage.asset->url,
      date,
      "imageCount": count(images)
    }`
    const result = await client.fetch<GalleryCollection[]>(query)
    return result && result.length > 0 ? result : [
      {
        _id: 'mock-col-1',
        title: 'PCD 1.0',
        slug: { current: 'pcd-1-0' },
        coverImageUrl: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80',
        date: '2025-10-12',
        imageCount: 6,
      }
    ]
  } catch (error) {
    console.warn('Error fetching gallery collections from Sanity, falling back to mock data:', error)
    return [
      {
        _id: 'mock-col-1',
        title: 'PCD 1.0',
        slug: { current: 'pcd-1-0' },
        coverImageUrl: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80',
        date: '2025-10-12',
        imageCount: 6,
      }
    ]
  }
}

export async function getGalleryCollectionBySlug(slug: string): Promise<GalleryCollectionDetail | null> {
  if (projectId === 'PLACEHOLDER_ID') {
    if (slug === 'pcd-1-0') {
      return {
        _id: 'mock-col-1',
        title: 'PCD 1.0',
        slug: { current: 'pcd-1-0' },
        coverImageUrl: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80',
        date: '2025-10-12',
        images: MOCK_GALLERY.map(img => ({
          url: img.imageUrl || '',
          caption: img.title,
          alt: img.description || img.title
        }))
      }
    }
    return null
  }
  try {
    const query = `*[_type == "galleryCollection" && slug.current == $slug][0]{
      _id,
      title,
      slug,
      "coverImageUrl": coverImage.asset->url,
      date,
      "images": images[]{
        "url": asset->url,
        caption,
        alt
      }
    }`
    const result = await client.fetch<GalleryCollectionDetail | null>(query, { slug })
    if (result) return result;

    // fallback to mock if slug is pcd-1-0
    if (slug === 'pcd-1-0') {
      return {
        _id: 'mock-col-1',
        title: 'PCD 1.0',
        slug: { current: 'pcd-1-0' },
        coverImageUrl: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80',
        date: '2025-10-12',
        images: MOCK_GALLERY.map(img => ({
          url: img.imageUrl || '',
          caption: img.title,
          alt: img.description || img.title
        }))
      }
    }
    return null;
  } catch (error) {
    console.warn(`Error fetching gallery collection by slug ${slug} from Sanity, falling back to mock:`, error)
    if (slug === 'pcd-1-0') {
      return {
        _id: 'mock-col-1',
        title: 'PCD 1.0',
        slug: { current: 'pcd-1-0' },
        coverImageUrl: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80',
        date: '2025-10-12',
        images: MOCK_GALLERY.map(img => ({
          url: img.imageUrl || '',
          caption: img.title,
          alt: img.description || img.title
        }))
      }
    }
    return null
  }
}


export const MOCK_PCD_EVENT_CONFIG: PcdEventConfig = {
  _id: 'mock-pcd-event',
  title: 'PCD 2.0: Built On Purpose',
  eventFlyerUrl: undefined, // Leaves default beautiful visual placeholder as fallback
  phase1Status: 'active',
  phase2Status: 'locked',
  registrationDeadline: '2026-09-25T10:00:00+01:00',
  flashbackImages: [
    {
      _id: 'mock-gal-2',
      title: 'Inaugural Leadership Summit',
      description: 'Participants gathered at the London Summit, detailing the theology of workplace excellence.',
      imageUrl: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=800&q=80',
    },
    {
      _id: 'mock-gal-1',
      title: 'Small-Group Mentorship Session',
      description: 'Interactive roundtable reviewing curriculum progress and career roadmaps.',
      imageUrl: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80',
    },
    {
      _id: 'mock-gal-3',
      title: 'Morning Spiritual Reflection',
      description: 'Quiet reflection session by the lake to meditate, journal, and align with divine assignment.',
      imageUrl: 'https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?auto=format&fit=crop&w=800&q=80',
    },
  ],
}

export async function getPcdEventConfig(): Promise<PcdEventConfig> {
  if (projectId === 'PLACEHOLDER_ID') {
    return MOCK_PCD_EVENT_CONFIG
  }
  try {
    const query = `*[_type == "pcdEvent"][0]{
      _id,
      title,
      "eventFlyerUrl": eventFlyer.asset->url,
      "phase2FlyerUrl": phase2Flyer.asset->url,
      phase1Status,
      phase2Status,
      registrationDeadline,
      "flashbackImages": flashbackImages[]->{
        _id,
        title,
        "description": coalesce(description, "Moments from PCD 1.0"),
        "imageUrl": coverImage.asset->url
      }
    }`
    const result = await client.fetch<PcdEventConfig | null>(query)
    return result || MOCK_PCD_EVENT_CONFIG
  } catch (error) {
    console.warn('Error fetching PCD event config from Sanity, falling back to mock data:', error)
    return MOCK_PCD_EVENT_CONFIG
  }
}

export const MOCK_INSTAGRAM_POSTS: InstagramPost[] = [
  {
    _id: 'mock-ig-1',
    caption: "Unlocking structural clarity and divine direction in your career. Inside 'The Blueprint Series', we guide undergraduates and early-stage professionals through the critical transition from the classroom to marketplace placement. Join our global cohort today! 🎓✨ #PCDBlueprint #MarketplaceExcellence",
    platform: 'instagram',
    postUrl: 'https://www.instagram.com/pcd_global',
    imageUrl: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80',
    publishedAt: '2026-06-01T10:00:00Z'
  },
  {
    _id: 'mock-ig-2',
    caption: "Vocational mapping and career definition require deliberate mentorship. Our participants are paired with mature Christian executives who provide 1-on-1 feedback, CV styling, and interview preparation. Watch highlights from our recent London Roundtable. 💼🙌 #PurposeDrivenCareer #Mentorship",
    platform: 'instagram',
    postUrl: 'https://www.instagram.com/pcd_global',
    imageUrl: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=800&q=80',
    publishedAt: '2026-06-04T14:30:00Z'
  },
  {
    _id: 'mock-ig-3',
    caption: "PCD 2.0 Registration is officially open! Volunteering tracks are available in Creative Media, Web Platform, and Event Operations. Apply your professional skills to scale our global ministry and impact lives worldwide. Link in bio! 🌐❤️ #PCD2 #Volunteering #BuiltOnPurpose",
    platform: 'facebook',
    postUrl: 'https://www.facebook.com/pcd_global',
    imageUrl: 'https://images.unsplash.com/photo-1531538606174-0f90ff5dce83?auto=format&fit=crop&w=800&q=80',
    publishedAt: '2026-06-08T09:15:00Z'
  }
]

export async function getInstagramPosts(): Promise<InstagramPost[]> {
  if (projectId === 'PLACEHOLDER_ID') {
    return MOCK_INSTAGRAM_POSTS
  }
  try {
    const query = `*[_type == "instagramPost"] | order(publishedAt desc)[0...3]{
      _id,
      caption,
      platform,
      postUrl,
      "imageUrl": image.asset->url,
      publishedAt
    }`
    const result = await client.fetch<InstagramPost[]>(query)
    return result && result.length > 0 ? result : MOCK_INSTAGRAM_POSTS
  } catch (error) {
    console.warn('Error fetching Instagram posts from Sanity, falling back to mock data:', error)
    return MOCK_INSTAGRAM_POSTS
  }
}



export interface SiteSettings {
  whatsappNumber: string
  introVideoUrl?: string
}

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  whatsappNumber: '2349080393294',
  introVideoUrl: undefined,
}

export async function getSiteSettings(): Promise<SiteSettings> {
  if (projectId === 'PLACEHOLDER_ID') {
    return DEFAULT_SITE_SETTINGS
  }
  try {
    const result = await client.fetch<Partial<SiteSettings> | null>(
      `*[_type == "siteSettings"][0]{ whatsappNumber, introVideoUrl }`
    )
    return {
      whatsappNumber: result?.whatsappNumber || DEFAULT_SITE_SETTINGS.whatsappNumber,
      introVideoUrl: result?.introVideoUrl || undefined,
    }
  } catch (error) {
    console.warn('Error fetching site settings from Sanity, using defaults:', error)
    return DEFAULT_SITE_SETTINGS
  }
}
