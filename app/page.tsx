import Link from 'next/link'
import { 
  Compass, 
  Briefcase, 
  Clock, 
  Play, 
  Calendar, 
  ArrowRight, 
  Mail, 
  Award, 
  BookOpen, 
  CheckCircle2, 
  User 
} from 'lucide-react'
import { getTestimonials, getUpcomingEvents, getLatestPosts } from '@/sanity/lib/client'

export const revalidate = 60 // Revalidate page every 60 seconds

export default async function Home() {
  // Fetch dynamic content from Sanity service (safely falls back to global mock data)
  const testimonials = await getTestimonials()
  const events = await getUpcomingEvents()
  const posts = await getLatestPosts()

  return (
    <div className="bg-white dark:bg-neutral-950 text-neutral-900 dark:text-neutral-50 overflow-hidden transition-colors duration-300">
      
      {/* 1. Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center bg-gradient-to-br from-pcd-purple-dark via-pcd-purple to-pcd-purple-light text-white px-4 py-20 md:py-32">
        {/* Subtle decorative grid/overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:30px_30px]" />
        <div className="absolute inset-0 bg-radial-gradient-to-t from-pcd-purple-dark/80 via-transparent to-transparent" />
        
        {/* Glowing abstract background circle */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-pcd-yellow/10 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-pcd-purple-light/30 blur-[120px] pointer-events-none" />

        <div className="relative max-w-5xl mx-auto text-center z-10">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-pcd-yellow/15 text-pcd-yellow border border-pcd-yellow/20 mb-8 animate-fade-in">
            <Award size={14} /> Global Mentorship & Equipping Programme
          </span>
          
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mb-8 leading-[1.15] max-w-4xl mx-auto">
            Discover Your <span className="text-pcd-yellow">Purpose</span>.<br className="hidden sm:inline" /> 
            Build Your <span className="text-pcd-yellow">Career</span>.<br className="hidden sm:inline" /> 
            Live with <span className="text-pcd-yellow">Intention</span>.
          </h1>
          
          <p className="text-lg sm:text-xl text-pcd-white/90 max-w-2xl mx-auto mb-10 leading-relaxed font-light">
            A faith-based programme for young people that integrates spiritual identity with practical career and life planning to launch you into your God-given assignment.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
            <Link 
              href="/join" 
              className="w-full sm:w-auto px-8 py-4 bg-pcd-yellow text-pcd-purple font-extrabold rounded-full shadow-lg shadow-pcd-purple-dark/40 hover:bg-pcd-yellow-hover hover:scale-[1.02] active:scale-[0.98] transition-all text-center tracking-wide"
            >
              Join the Programme
            </Link>
            <Link 
              href="#pillars" 
              className="w-full sm:w-auto px-8 py-4 bg-white/10 text-white font-bold rounded-full border border-white/20 backdrop-blur-sm hover:bg-white/20 hover:scale-[1.02] active:scale-[0.98] transition-all text-center tracking-wide"
            >
              Learn More
            </Link>
          </div>
        </div>

        {/* Waves divider */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0] translate-y-[1px]">
          <svg className="relative block w-full h-[60px] fill-white dark:fill-neutral-950 transition-colors duration-300" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V0C26.9,8.75,57.05,18.3,87.43,26.24,143,40.83,203.22,50.21,321.39,56.44Z"></path>
          </svg>
        </div>
      </section>

      {/* 2. Mission Snapshot (Three Pillars) */}
      <section id="pillars" className="relative py-24 md:py-32 px-4 bg-white dark:bg-neutral-950 transition-colors duration-300">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-base font-bold text-pcd-purple dark:text-pcd-yellow uppercase tracking-wider mb-3">Our Foundation</h2>
            <p className="text-3xl sm:text-4xl font-extrabold text-pcd-purple-dark dark:text-neutral-100 tracking-tight mb-6">
              Three Pillars of Divine Alignment
            </p>
            <div className="w-16 h-1 bg-pcd-yellow mx-auto mb-6" />
            <p className="text-gray-600 dark:text-neutral-300 leading-relaxed text-lg">
              True alignment is a journey of defining who you are, strategically developing the channels of your gifts, and executing your mission with intentional urgency.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            
            {/* Card 1 */}
            <div className="group bg-pcd-cream/50 dark:bg-neutral-900/40 rounded-3xl p-8 lg:p-10 border border-gray-100 dark:border-neutral-800/80 hover:border-pcd-purple/10 dark:hover:border-pcd-yellow/20 hover:bg-white dark:hover:bg-neutral-900 hover:shadow-xl hover:shadow-pcd-purple-dark/5 hover:-translate-y-1.5 transition-all duration-300">
              <div className="w-14 h-14 rounded-2xl bg-pcd-purple/10 dark:bg-pcd-yellow/10 text-pcd-purple dark:text-pcd-yellow flex items-center justify-center mb-8 group-hover:bg-pcd-purple dark:group-hover:bg-pcd-yellow group-hover:text-white dark:group-hover:text-pcd-purple transition-colors duration-300">
                <Compass size={28} />
              </div>
              <h3 className="text-2xl font-bold text-pcd-purple-dark dark:text-neutral-100 mb-4 group-hover:text-pcd-purple dark:group-hover:text-pcd-yellow transition-colors duration-300">
                Discover Your Purpose
              </h3>
              <p className="text-gray-600 dark:text-neutral-300 leading-relaxed mb-6 font-light">
                Helping participants understand their true spiritual identity and why they exist. Discovering purpose begins first with knowing God and realizing you are designed for a specific destiny.
              </p>
              <div className="flex items-center gap-2 text-pcd-purple dark:text-pcd-yellow font-semibold text-sm group-hover:gap-3 transition-all duration-300">
                Learn to Align <ArrowRight size={16} />
              </div>
            </div>

            {/* Card 2 */}
            <div className="group bg-pcd-cream/50 dark:bg-neutral-900/40 rounded-3xl p-8 lg:p-10 border border-gray-100 dark:border-neutral-800/80 hover:border-pcd-purple/10 dark:hover:border-pcd-yellow/20 hover:bg-white dark:hover:bg-neutral-900 hover:shadow-xl hover:shadow-pcd-purple-dark/5 hover:-translate-y-1.5 transition-all duration-300">
              <div className="w-14 h-14 rounded-2xl bg-pcd-purple/10 dark:bg-pcd-yellow/10 text-pcd-purple dark:text-pcd-yellow flex items-center justify-center mb-8 group-hover:bg-pcd-purple dark:group-hover:bg-pcd-yellow group-hover:text-white dark:group-hover:text-pcd-purple transition-colors duration-300">
                <Briefcase size={28} />
              </div>
              <h3 className="text-2xl font-bold text-pcd-purple-dark dark:text-neutral-100 mb-4 group-hover:text-pcd-purple dark:group-hover:text-pcd-yellow transition-colors duration-300">
                Purposeful Career Development
              </h3>
              <p className="text-gray-600 dark:text-neutral-300 leading-relaxed mb-6 font-light">
                Aligning career choices with a God-given vision. A career is not merely a job or a paycheck, but the physical channel through which God's intent and grace is expressed in the world.
              </p>
              <div className="flex items-center gap-2 text-pcd-purple dark:text-pcd-yellow font-semibold text-sm group-hover:gap-3 transition-all duration-300">
                Discover Career Paths <ArrowRight size={16} />
              </div>
            </div>

            {/* Card 3 */}
            <div className="group bg-pcd-cream/50 dark:bg-neutral-900/40 rounded-3xl p-8 lg:p-10 border border-gray-100 dark:border-neutral-800/80 hover:border-pcd-purple/10 dark:hover:border-pcd-yellow/20 hover:bg-white dark:hover:bg-neutral-900 hover:shadow-xl hover:shadow-pcd-purple-dark/5 hover:-translate-y-1.5 transition-all duration-300">
              <div className="w-14 h-14 rounded-2xl bg-pcd-purple/10 dark:bg-pcd-yellow/10 text-pcd-purple dark:text-pcd-yellow flex items-center justify-center mb-8 group-hover:bg-pcd-purple dark:group-hover:bg-pcd-yellow group-hover:text-white dark:group-hover:text-pcd-purple transition-colors duration-300">
                <Clock size={28} />
              </div>
              <h3 className="text-2xl font-bold text-pcd-purple-dark dark:text-neutral-100 mb-4 group-hover:text-pcd-purple dark:group-hover:text-pcd-yellow transition-colors duration-300">
                Urgent Action & Stewardship
              </h3>
              <p className="text-gray-600 dark:text-neutral-300 leading-relaxed mb-6 font-light">
                Living intentionally with urgency and grace. Actively mastering your talents, managing opportunities as sacred trusts, and taking bold steps today for an eternal impact.
              </p>
              <div className="flex items-center gap-2 text-pcd-purple dark:text-pcd-yellow font-semibold text-sm group-hover:gap-3 transition-all duration-300">
                Begin Live Action <ArrowRight size={16} />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. Impact Stats Bar */}
      <section className="relative bg-pcd-purple text-white py-12 px-4 shadow-inner">
        {/* Subtle grid pattern overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff08_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />
        
        <div className="relative max-w-7xl mx-auto z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-white/10">
            
            <div className="flex flex-col items-center justify-center py-4 md:py-0">
              <span className="text-4xl lg:text-5xl font-black text-pcd-yellow mb-2 tracking-tight">200+</span>
              <span className="text-pcd-white/80 font-medium text-sm lg:text-base tracking-wider uppercase">Young People Equipped</span>
            </div>
            
            <div className="flex flex-col items-center justify-center py-6 md:py-0">
              <span className="text-4xl lg:text-5xl font-black text-pcd-yellow mb-2 tracking-tight">3 Core</span>
              <span className="text-pcd-white/80 font-medium text-sm lg:text-base tracking-wider uppercase">Pillars of Alignment</span>
            </div>
            
            <div className="flex flex-col items-center justify-center py-4 md:py-0">
              <span className="text-4xl lg:text-5xl font-black text-pcd-yellow mb-2 tracking-tight">1 Clear</span>
              <span className="text-pcd-white/80 font-medium text-sm lg:text-base tracking-wider uppercase">Mission of Impact</span>
            </div>

          </div>
        </div>
      </section>

      {/* 4. Intro Video Section */}
      <section className="relative py-24 md:py-32 px-4 bg-pcd-cream dark:bg-neutral-900/30 transition-colors duration-300">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-12">
            <h2 className="text-base font-bold text-pcd-purple dark:text-pcd-yellow uppercase tracking-wider mb-3">Learn More About Us</h2>
            <p className="text-3xl sm:text-4xl font-extrabold text-pcd-purple-dark dark:text-neutral-100 tracking-tight mb-4">
              Watch: What is PCD?
            </p>
            <div className="w-12 h-1 bg-pcd-yellow mx-auto" />
          </div>

          {/* Interactive video placeholder container */}
          <div className="group relative rounded-3xl overflow-hidden aspect-video shadow-2xl bg-pcd-purple-dark/95 border-4 border-white">
            {/* Abstract visual graphic simulating video overlay */}
            <div className="absolute inset-0 bg-gradient-to-tr from-pcd-purple via-pcd-purple-dark/90 to-pcd-purple-light opacity-80 group-hover:opacity-75 transition-opacity duration-300" />
            <div className="absolute inset-0 bg-[radial-gradient(#ffffff10_1px,transparent_1px)] bg-[size:20px_20px]" />
            
            {/* Logo watermark */}
            <div className="absolute top-6 left-6 text-xl font-bold tracking-tight text-white/50">
              PCD 2.0
            </div>
            
            {/* Centered play button overlay */}
            <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
              <button 
                aria-label="Play video"
                className="w-20 h-20 rounded-full bg-pcd-yellow text-pcd-purple flex items-center justify-center shadow-lg shadow-pcd-purple-dark/50 hover:bg-pcd-yellow-hover hover:scale-110 active:scale-95 transition-all duration-300 relative group/btn"
              >
                {/* Ping wave effect */}
                <div className="absolute inset-0 rounded-full bg-pcd-yellow/40 animate-ping group-hover/btn:duration-75" />
                <Play size={32} className="ml-1 relative fill-current" />
              </button>
              <span className="mt-6 text-sm font-semibold tracking-widest text-white/80 uppercase">
                Click to Watch Introduction
              </span>
            </div>

            {/* Video footer tag */}
            <div className="absolute bottom-4 left-0 right-0 text-center text-white/60 text-xs font-light tracking-wide">
              Video Introduction &bull; Duration: 3 mins
            </div>
          </div>
        </div>
      </section>

      {/* 5. Testimonials */}
      <section className="relative py-24 md:py-32 px-4 bg-white dark:bg-neutral-950 transition-colors duration-300">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-base font-bold text-pcd-purple dark:text-pcd-yellow uppercase tracking-wider mb-3">Participant Stories</h2>
            <p className="text-3xl sm:text-4xl font-extrabold text-pcd-purple-dark dark:text-neutral-100 tracking-tight mb-6">
              Hear from Our Alumni
            </p>
            <div className="w-16 h-1 bg-pcd-yellow mx-auto mb-6" />
            <p className="text-gray-600 dark:text-neutral-300 leading-relaxed text-lg">
              Inspiring insights from young professionals globally who have found deep clarity and aligned their daily careers with God's design.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((test) => (
              <div 
                key={test._id}
                className="relative bg-pcd-cream/40 dark:bg-neutral-900/30 rounded-3xl p-8 border border-gray-100 dark:border-neutral-800/80 hover:bg-white dark:hover:bg-neutral-900 hover:shadow-xl hover:border-pcd-purple/5 transition-all duration-300 flex flex-col justify-between"
              >
                {/* Decorative quote mark */}
                <span className="absolute top-4 right-6 text-7xl font-serif text-pcd-purple/5 select-none pointer-events-none">
                  “
                </span>
                
                <p className="text-gray-600 dark:text-neutral-300 leading-relaxed italic mb-8 font-light relative z-10">
                  "{test.quote}"
                </p>
                
                <div className="flex items-center gap-4 border-t border-gray-100 dark:border-neutral-800 pt-6">
                  {test.avatarUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img 
                      src={test.avatarUrl} 
                      alt={test.name} 
                      className="w-12 h-12 rounded-full object-cover border border-pcd-yellow"
                    />
                  ) : (
                    <div className="w-12 h-12 rounded-full bg-pcd-purple/10 dark:bg-neutral-800 text-pcd-purple dark:text-pcd-yellow border border-pcd-yellow flex items-center justify-center font-bold">
                      <User size={20} />
                    </div>
                  )}
                  <div>
                    <h4 className="font-bold text-pcd-purple-dark dark:text-neutral-100">{test.name}</h4>
                    <p className="text-xs text-gray-500 dark:text-neutral-400 font-medium">
                      {test.role} &bull; <span className="text-pcd-purple/80 dark:text-pcd-yellow">{test.location}</span>
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Upcoming Events Preview */}
      <section className="relative py-24 md:py-32 px-4 bg-pcd-cream dark:bg-neutral-900/30 transition-colors duration-300">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <h2 className="text-base font-bold text-pcd-purple dark:text-pcd-yellow uppercase tracking-wider mb-3">Live Gatherings</h2>
              <p className="text-3xl sm:text-4xl font-extrabold text-pcd-purple-dark dark:text-neutral-100 tracking-tight">
                Upcoming Seminars & Webinars
              </p>
            </div>
            <Link 
              href="/programmes" 
              className="inline-flex items-center gap-2 text-pcd-purple dark:text-pcd-yellow font-bold hover:text-pcd-purple-light dark:hover:text-pcd-yellow-hover transition-colors group"
            >
              View Full Schedule <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {events.map((ev) => {
              const eventDate = new Date(ev.date)
              const monthStr = eventDate.toLocaleString('default', { month: 'short' }).toUpperCase()
              const dayStr = eventDate.getDate()
              const timeStr = eventDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })

              return (
                <div 
                  key={ev._id}
                  className="bg-white dark:bg-neutral-900 rounded-3xl p-8 border border-gray-100 dark:border-neutral-800 flex flex-col sm:flex-row gap-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                >
                  {/* Event calendar icon badge */}
                  <div className="flex-shrink-0 w-20 h-20 bg-pcd-purple rounded-2xl flex flex-col items-center justify-center text-white border-b-4 border-pcd-yellow">
                    <span className="text-xs font-black text-pcd-yellow tracking-wider">{monthStr}</span>
                    <span className="text-3xl font-black">{dayStr}</span>
                  </div>

                  <div className="flex flex-col justify-between flex-grow">
                    <div>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-pcd-purple dark:text-pcd-yellow bg-pcd-purple/5 dark:bg-neutral-800 px-2.5 py-1 rounded-md mb-3 border border-pcd-purple/10 dark:border-neutral-700">
                        <Calendar size={12} /> {timeStr} &bull; {ev.location}
                      </span>
                      <h3 className="text-xl font-bold text-pcd-purple-dark dark:text-neutral-100 mb-2 hover:text-pcd-purple dark:hover:text-pcd-yellow transition-colors">
                        {ev.title}
                      </h3>
                      {ev.description && (
                        <p className="text-sm text-gray-500 dark:text-neutral-400 font-light line-clamp-2 mb-4 leading-relaxed">
                          {ev.description}
                        </p>
                      )}
                    </div>

                    <a 
                      href={ev.registrationLink} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center px-6 py-2.5 bg-pcd-purple text-white font-bold rounded-xl hover:bg-pcd-purple-light transition-all text-center text-sm shadow-sm"
                    >
                      Register Now
                    </a>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* 7. Latest Blog Posts */}
      <section className="relative py-24 md:py-32 px-4 bg-white dark:bg-neutral-950 transition-colors duration-300">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <h2 className="text-base font-bold text-pcd-purple dark:text-pcd-yellow uppercase tracking-wider mb-3">Resource Hub</h2>
              <p className="text-3xl sm:text-4xl font-extrabold text-pcd-purple-dark dark:text-neutral-100 tracking-tight">
                Latest Purpose-Driven Articles
              </p>
            </div>
            <Link 
              href="/blog" 
              className="inline-flex items-center gap-2 text-pcd-purple dark:text-pcd-yellow font-bold hover:text-pcd-purple-light dark:hover:text-pcd-yellow-hover transition-colors group"
            >
              Read All Articles <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
            {posts.map((post) => (
              <article 
                key={post._id}
                className="group bg-white dark:bg-neutral-900 rounded-3xl overflow-hidden border border-gray-100 dark:border-neutral-800 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col"
              >
                {/* Article Cover Image Container */}
                <div className="relative aspect-video w-full bg-pcd-purple-dark/10 overflow-hidden">
                  {post.imageUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img 
                      src={post.imageUrl} 
                      alt={post.title} 
                      className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="absolute inset-0 bg-gradient-to-br from-pcd-purple-light/20 to-pcd-purple-dark/40 flex items-center justify-center text-pcd-purple/20">
                      <BookOpen size={48} className="stroke-[1.5]" />
                    </div>
                  )}
                  <span className="absolute top-4 left-4 bg-pcd-yellow text-pcd-purple font-bold text-xs px-3 py-1.5 rounded-full shadow-sm">
                    {post.category}
                  </span>
                </div>

                <div className="p-6 lg:p-8 flex flex-col justify-between flex-grow">
                  <div>
                    <span className="text-xs text-gray-400 dark:text-neutral-500 font-medium mb-3 block">
                      {new Date(post.publishedAt).toLocaleDateString('default', { month: 'long', day: 'numeric', year: 'numeric' })}
                    </span>
                    <h3 className="text-xl font-bold text-pcd-purple-dark dark:text-neutral-100 mb-3 group-hover:text-pcd-purple dark:group-hover:text-pcd-yellow transition-colors line-clamp-2 leading-snug">
                      {post.title}
                    </h3>
                    <p className="text-gray-500 dark:text-neutral-400 text-sm font-light leading-relaxed line-clamp-3 mb-6">
                      {post.excerpt}
                    </p>
                  </div>

                  <Link 
                    href={`/blog/${post.slug.current}`}
                    className="inline-flex items-center gap-1.5 text-pcd-purple dark:text-pcd-yellow font-bold text-sm group/btn"
                  >
                    Read Full Article <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Newsletter CTA Banner */}
      <section className="relative py-20 px-4 bg-white dark:bg-neutral-950 transition-colors duration-300">
        <div className="max-w-5xl mx-auto">
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-pcd-purple-dark via-pcd-purple to-pcd-purple-light text-white px-8 py-12 md:p-16 shadow-2xl">
            {/* Grid background layer */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
            <div className="absolute top-12 right-12 w-64 h-64 rounded-full bg-pcd-yellow/5 blur-3xl pointer-events-none" />

            <div className="relative z-10 max-w-2xl mx-auto text-center">
              <div className="w-12 h-12 rounded-2xl bg-white/10 text-pcd-yellow flex items-center justify-center mx-auto mb-6">
                <Mail size={24} />
              </div>
              
              <h2 className="text-3xl font-extrabold tracking-tight mb-4">
                Get purpose-driven content in your inbox
              </h2>
              
              <p className="text-pcd-white/80 font-light mb-8 max-w-lg mx-auto">
                Join our newsletter list to receive strategic career advice, theological insights on work, and spiritual updates directly from PCD guides.
              </p>

              <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <input 
                  type="email" 
                  placeholder="Enter your professional email" 
                  required
                  className="px-5 py-3.5 rounded-full text-gray-900 w-full focus:outline-none focus:ring-2 focus:ring-pcd-yellow bg-white/95 border-0 text-sm"
                />
                <button 
                  type="submit" 
                  className="w-full sm:w-auto px-6 py-3.5 bg-pcd-yellow text-pcd-purple font-extrabold rounded-full hover:bg-pcd-yellow-hover transition-colors shadow-md text-sm shrink-0 whitespace-nowrap"
                >
                  Subscribe
                </button>
              </form>
              
              <span className="inline-block mt-4 text-[10px] text-white/40 tracking-wider font-light">
                No spam &bull; Safe and secure &bull; Unsubscribe at any time
              </span>
            </div>
          </div>
        </div>
      </section>

    </div>
  )
}
