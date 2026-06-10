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
  User,
  GraduationCap,
  Rocket,
  TrendingUp,
  Users,
  Search,
  CheckCircle,
  Layers
} from 'lucide-react'
import { getTestimonials, getUpcomingEvents, getLatestPosts } from '@/sanity/lib/client'

export const revalidate = 60 // Revalidate page every 60 seconds

export default async function Home() {
  // Fetch dynamic content from Sanity service (safely falls back to global mock data)
  const testimonials = await getTestimonials()
  const events = await getUpcomingEvents()
  const posts = await getLatestPosts()

  return (
    <div className="bg-pcd-purple-dark text-white overflow-hidden transition-colors duration-300 pb-16 md:pb-0">
      
      {/* 1. Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center bg-gradient-to-br from-pcd-purple-dark via-pcd-purple to-pcd-purple-light text-white px-4 py-20 md:py-32 bg-section-glow">
        {/* Subtle decorative grid/overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:30px_30px]" />
        
        {/* Glowing abstract background circle */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-pcd-yellow/5 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-pcd-purple-light/10 blur-[120px] pointer-events-none" />

        <div className="relative max-w-5xl mx-auto text-center z-10">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-none text-[10px] font-space font-semibold tracking-widest uppercase bg-pcd-yellow/10 text-pcd-yellow border border-pcd-yellow/20 mb-8">
            <Award size={12} /> Global Mentorship & Equipping Programme
          </span>
          
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mb-8 leading-[1.15] max-w-4xl mx-auto font-space uppercase">
            Discover Your <span className="text-gradient-gold">Purpose</span>.<br className="hidden sm:inline" /> 
            Build Your <span className="text-gradient-gold">Career</span>.<br className="hidden sm:inline" /> 
            Live with <span className="text-gradient-gold">Intention</span>.
          </h1>
          
          <p className="text-lg sm:text-xl text-white/80 max-w-2xl mx-auto mb-10 leading-relaxed font-light">
            A faith-based programme for young people that integrates spiritual identity with practical career and life planning to launch you into your God-given assignment.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
            <Link 
              href="/join" 
              className="w-full sm:w-auto px-8 py-4 bg-pcd-yellow text-pcd-purple font-space font-bold uppercase tracking-wider text-xs rounded-none shadow-lg hover:bg-pcd-yellow-hover hover:scale-[1.02] active:scale-[0.98] transition-all text-center border border-pcd-yellow/20"
            >
              Join the Movement
            </Link>
            <Link 
              href="#pillars" 
              className="w-full sm:w-auto px-8 py-4 bg-transparent text-white font-space font-bold uppercase tracking-wider text-xs rounded-none border border-white/20 hover:bg-white/10 hover:scale-[1.02] active:scale-[0.98] transition-all text-center"
            >
              Learn More
            </Link>
          </div>
        </div>

        {/* Waves divider */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0] translate-y-[1px]">
          <svg className="relative block w-full h-[60px] fill-pcd-purple-dark transition-colors duration-300" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V0C26.9,8.75,57.05,18.3,87.43,26.24,143,40.83,203.22,50.21,321.39,56.44Z"></path>
          </svg>
        </div>
      </section>

      {/* PCD 2.0 Registration Teaser Banner */}
      <section className="relative py-16 md:py-24 px-4 bg-pcd-purple-dark border-t border-b border-pcd-purple-light/10 transition-colors duration-300">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(253,215,0,0.05),transparent_50%)]" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="bg-pcd-purple/20 border border-pcd-purple-light/30 p-8 md:p-12 shadow-2xl card-glow flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
            
            {/* Left: Flyer Placeholder */}
            <div className="w-full lg:w-2/5 aspect-[4/5] max-w-[360px] bg-pcd-purple-dark border-2 border-dashed border-pcd-purple-light/50 flex flex-col items-center justify-center p-6 text-center relative group overflow-hidden">
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:20px_20px]" />
              <div className="w-16 h-16 bg-pcd-purple/40 border border-pcd-purple-light text-pcd-yellow/60 flex items-center justify-center mb-4 rounded-none group-hover:scale-105 transition-transform">
                <Layers size={28} />
              </div>
              <h4 className="font-space font-bold uppercase tracking-wider text-sm text-white/80 mb-2">PCD 2.0 Event Flyer</h4>
              <p className="text-xs text-white/40 max-w-[220px] leading-relaxed">
                Flyer designs are being finalized and will be uploaded via Sanity CMS shortly.
              </p>
              <div className="absolute bottom-4 text-[9px] font-space text-pcd-yellow/30 uppercase tracking-widest">
                Placeholder State
              </div>
            </div>

            {/* Right: Event Info */}
            <div className="flex-grow flex flex-col justify-between">
              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-none text-[9px] font-space font-bold tracking-widest uppercase bg-pcd-yellow/10 text-pcd-yellow border border-pcd-yellow/20 mb-6 animate-pulse">
                  <Award size={10} /> Registrations Open
                </span>
                
                <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight font-space uppercase text-white mb-4">
                  PCD 2.0: Built On Purpose
                </h3>
                
                <p className="text-white/80 leading-relaxed font-light text-sm sm:text-base mb-8">
                  Get ready for the next edition of the Purpose and Career Definition program. Running in two customized cohort phases to align you with divine vision, kingdom placement, and professional excellence.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                  <div className="bg-pcd-purple-dark/60 border border-pcd-purple-light/20 p-4 rounded-none">
                    <div className="flex items-center gap-2 mb-2">
                      <GraduationCap size={16} className="text-pcd-yellow" />
                      <span className="font-space font-bold text-xs uppercase tracking-wider text-white">Phase 1: Students</span>
                    </div>
                    <p className="text-xs text-white/60 font-light mb-1">For secondary school students</p>
                    <span className="text-[10px] font-space font-bold text-emerald-400 uppercase tracking-wider bg-emerald-500/10 px-2 py-0.5 border border-emerald-500/20">Open &bull; Sept 2026</span>
                  </div>

                  <div className="bg-pcd-purple-dark/60 border border-pcd-purple-light/20 p-4 rounded-none opacity-80">
                    <div className="flex items-center gap-2 mb-2">
                      <Users size={16} className="text-white/40" />
                      <span className="font-space font-bold text-xs uppercase tracking-wider text-white/60">Phase 2: Youth</span>
                    </div>
                    <p className="text-xs text-white/40 font-light mb-1">For early professionals & youth</p>
                    <span className="text-[10px] font-space font-bold text-white/40 uppercase tracking-wider bg-white/5 px-2 py-0.5 border border-white/10">Coming Soon</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link 
                  href="/pcd2" 
                  className="w-full sm:w-auto px-8 py-4 bg-pcd-yellow text-pcd-purple font-space font-bold uppercase tracking-wider text-xs rounded-none shadow-lg hover:bg-pcd-yellow-hover hover:scale-[1.02] active:scale-[0.98] transition-all text-center border border-pcd-yellow/20 flex items-center justify-center gap-2"
                >
                  Register Now <ArrowRight size={14} />
                </Link>
                <Link 
                  href="/pcd2#phases" 
                  className="w-full sm:w-auto px-8 py-4 bg-transparent text-white font-space font-bold uppercase tracking-wider text-xs rounded-none border border-white/20 hover:bg-white/10 hover:scale-[1.02] active:scale-[0.98] transition-all text-center"
                >
                  View Details
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. Mission Snapshot (Three Pillars) */}
      <section id="pillars" className="relative py-24 md:py-32 px-4 bg-pcd-purple-dark border-t border-pcd-purple-light/10 transition-colors duration-300">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-sm font-bold text-pcd-yellow font-space uppercase tracking-widest mb-3">Our Foundation</h2>
            <p className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-6 font-space uppercase">
              Three Pillars of Divine Alignment
            </p>
            <div className="w-16 h-0.5 bg-gradient-gold mx-auto mb-6" />
            <p className="text-white/80 leading-relaxed text-lg font-light">
              True alignment is a journey of defining who you are, strategically developing the channels of your gifts, and executing your mission with intentional urgency.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            
            {/* Card 1 */}
            <div className="group bg-pcd-purple/30 rounded-none p-8 lg:p-10 border border-pcd-purple-light/20 hover:border-pcd-yellow/40 hover:shadow-2xl transition-all duration-300 card-glow">
              <div className="w-14 h-14 bg-pcd-purple-dark border border-pcd-purple-light text-pcd-yellow flex items-center justify-center mb-8 group-hover:bg-pcd-yellow group-hover:text-pcd-purple group-hover:border-transparent transition-all duration-300 rounded-none">
                <Compass size={24} />
              </div>
              <h3 className="text-xl font-bold text-white mb-4 font-space group-hover:text-pcd-yellow transition-colors duration-300 uppercase tracking-wide">
                Discover Your Purpose
              </h3>
              <p className="text-white/70 leading-relaxed mb-6 font-light text-sm sm:text-base">
                Helping participants understand their true spiritual identity and why they exist. Discovering purpose begins first with knowing God and realizing you are designed for a specific destiny.
              </p>
              <div className="flex items-center gap-2 text-pcd-yellow font-space font-semibold text-xs group-hover:gap-3 transition-all duration-300 uppercase tracking-widest">
                Learn to Align <ArrowRight size={14} />
              </div>
            </div>

            {/* Card 2 */}
            <div className="group bg-pcd-purple/30 rounded-none p-8 lg:p-10 border border-pcd-purple-light/20 hover:border-pcd-yellow/40 hover:shadow-2xl transition-all duration-300 card-glow">
              <div className="w-14 h-14 bg-pcd-purple-dark border border-pcd-purple-light text-pcd-yellow flex items-center justify-center mb-8 group-hover:bg-pcd-yellow group-hover:text-pcd-purple group-hover:border-transparent transition-all duration-300 rounded-none">
                <Briefcase size={24} />
              </div>
              <h3 className="text-xl font-bold text-white mb-4 font-space group-hover:text-pcd-yellow transition-colors duration-300 uppercase tracking-wide">
                Career Definition
              </h3>
              <p className="text-white/70 leading-relaxed mb-6 font-light text-sm sm:text-base">
                Aligning career choices with a God-given vision. A career is not merely a job or a paycheck, but the physical channel through which God's intent and grace is expressed in the world.
              </p>
              <div className="flex items-center gap-2 text-pcd-yellow font-space font-semibold text-xs group-hover:gap-3 transition-all duration-300 uppercase tracking-widest">
                Discover Career Paths <ArrowRight size={14} />
              </div>
            </div>

            {/* Card 3 */}
            <div className="group bg-pcd-purple/30 rounded-none p-8 lg:p-10 border border-pcd-purple-light/20 hover:border-pcd-yellow/40 hover:shadow-2xl transition-all duration-300 card-glow">
              <div className="w-14 h-14 bg-pcd-purple-dark border border-pcd-purple-light text-pcd-yellow flex items-center justify-center mb-8 group-hover:bg-pcd-yellow group-hover:text-pcd-purple group-hover:border-transparent transition-all duration-300 rounded-none">
                <Clock size={24} />
              </div>
              <h3 className="text-xl font-bold text-white mb-4 font-space group-hover:text-pcd-yellow transition-colors duration-300 uppercase tracking-wide">
                Urgent Action
              </h3>
              <p className="text-white/70 leading-relaxed mb-6 font-light text-sm sm:text-base">
                Living intentionally with urgency and grace. Actively mastering your talents, managing opportunities as sacred trusts, and taking bold steps today for an eternal impact.
              </p>
              <div className="flex items-center gap-2 text-pcd-yellow font-space font-semibold text-xs group-hover:gap-3 transition-all duration-300 uppercase tracking-widest">
                Begin Live Action <ArrowRight size={14} />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* [NEW ADDITION] 2b. Programme Curriculum Timeline (Inspired by afrotalks.com Agenda) */}
      <section className="relative py-24 md:py-32 px-4 bg-pcd-purple-dark border-t border-pcd-purple-light/10 transition-colors duration-300">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <span className="text-xs font-bold text-pcd-yellow font-space uppercase tracking-widest mb-3 block">Weekly Agenda</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-space uppercase">
                What's Happening: <span className="text-gradient-sunset">The Blueprint Series Journey</span>
              </h2>
            </div>
            <Link 
              href="/programmes" 
              className="inline-flex items-center gap-2 text-pcd-yellow font-space uppercase text-xs tracking-wider font-bold hover:text-pcd-yellow-hover transition-colors group"
            >
              See Full Agenda &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Step 1 */}
            <div className="relative group bg-pcd-purple/30 p-8 border border-pcd-purple-light/20 hover:border-pcd-yellow/30 transition-all duration-300 card-glow rounded-none flex flex-col justify-between">
              <div>
                <div className="absolute top-0 inset-x-0 h-1 bg-pcd-purple-light group-hover:bg-pcd-yellow transition-colors duration-300" />
                <span className="text-[10px] font-space font-bold uppercase tracking-wider text-pcd-yellow mb-4 block">MAY 15TH-17TH</span>
                <h4 className="font-bold font-space text-base text-white uppercase mb-2 group-hover:text-pcd-yellow transition-colors">Identity: The Original Blueprint</h4>
                <p className="text-white/60 text-xs font-light leading-relaxed">
                  Knowing who you are before the world tells you. Discovering your true spiritual identity.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="relative group bg-pcd-purple/30 p-8 border border-pcd-purple-light/20 hover:border-pcd-yellow/30 transition-all duration-300 card-glow rounded-none flex flex-col justify-between">
              <div>
                <div className="absolute top-0 inset-x-0 h-1 bg-pcd-purple-light group-hover:bg-pcd-yellow transition-colors duration-300" />
                <span className="text-[10px] font-space font-bold uppercase tracking-wider text-pcd-yellow mb-4 block">JUNE 12TH-14TH</span>
                <h4 className="font-bold font-space text-base text-white uppercase mb-2 group-hover:text-pcd-yellow transition-colors">You Were Sent Here</h4>
                <p className="text-white/60 text-xs font-light leading-relaxed">
                  Understanding calling and assignment, mapping career paths onto a God-given vision.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="relative group bg-pcd-purple/30 p-8 border border-pcd-purple-light/20 hover:border-pcd-yellow/30 transition-all duration-300 card-glow rounded-none flex flex-col justify-between">
              <div>
                <div className="absolute top-0 inset-x-0 h-1 bg-pcd-purple-light group-hover:bg-pcd-yellow transition-colors duration-300" />
                <span className="text-[10px] font-space font-bold uppercase tracking-wider text-pcd-yellow mb-4 block">JULY 10TH-12TH</span>
                <h4 className="font-bold font-space text-base text-white uppercase mb-2 group-hover:text-pcd-yellow transition-colors">Wired: Passion & Potential</h4>
                <p className="text-white/60 text-xs font-light leading-relaxed">
                  Unlocking the gifts, interests, and strengths uniquely wired into your design.
                </p>
              </div>
            </div>

            {/* Step 4 */}
            <div className="relative group bg-pcd-purple/30 p-8 border border-pcd-purple-light/20 hover:border-pcd-yellow/30 transition-all duration-300 card-glow rounded-none flex flex-col justify-between">
              <div>
                <div className="absolute top-0 inset-x-0 h-1 bg-pcd-purple-light group-hover:bg-pcd-yellow transition-colors duration-300" />
                <span className="text-[10px] font-space font-bold uppercase tracking-wider text-pcd-yellow mb-4 block">AUGUST 14TH-16TH</span>
                <h4 className="font-bold font-space text-base text-white uppercase mb-2 group-hover:text-pcd-yellow transition-colors">It's All Part of the Plan</h4>
                <p className="text-white/60 text-xs font-light leading-relaxed">
                  How your story, background, pain, and experiences are preparation for leadership.
                </p>
              </div>
            </div>

            {/* Step 5 */}
            <div className="relative group bg-pcd-purple/30 p-8 border border-pcd-purple-light/20 hover:border-pcd-yellow/30 transition-all duration-300 card-glow rounded-none flex flex-col justify-between">
              <div>
                <div className="absolute top-0 inset-x-0 h-1 bg-pcd-purple-light group-hover:bg-pcd-yellow transition-colors duration-300" />
                <span className="text-[10px] font-space font-bold uppercase tracking-wider text-pcd-yellow mb-4 block">SEPTEMBER 11TH-13TH</span>
                <h4 className="font-bold font-space text-base text-white uppercase mb-2 group-hover:text-pcd-yellow transition-colors">Vision & Strategy</h4>
                <p className="text-white/60 text-xs font-light leading-relaxed">
                  Turning purpose into a plan and professional roadmap you can actually execute.
                </p>
              </div>
            </div>

            {/* Step 6 */}
            <div className="relative group bg-pcd-purple/30 p-8 border border-pcd-purple-light/20 hover:border-pcd-yellow/30 transition-all duration-300 card-glow rounded-none flex flex-col justify-between">
              <div>
                <div className="absolute top-0 inset-x-0 h-1 bg-pcd-purple-light group-hover:bg-pcd-yellow transition-colors duration-300" />
                <span className="text-[10px] font-space font-bold uppercase tracking-wider text-pcd-yellow mb-4 block">OCTOBER 16TH-18TH</span>
                <h4 className="font-bold font-space text-base text-white uppercase mb-2 group-hover:text-pcd-yellow transition-colors">The Engine: Faith</h4>
                <p className="text-white/60 text-xs font-light leading-relaxed">
                  Living and working with intention, moral conviction, and divine direction.
                </p>
              </div>
            </div>

            {/* Step 7 */}
            <div className="relative group bg-pcd-purple/30 p-8 border border-pcd-purple-light/20 hover:border-pcd-yellow/30 transition-all duration-300 card-glow rounded-none flex flex-col justify-between">
              <div>
                <div className="absolute top-0 inset-x-0 h-1 bg-pcd-purple-light group-hover:bg-pcd-yellow transition-colors duration-300" />
                <span className="text-[10px] font-space font-bold uppercase tracking-wider text-pcd-yellow mb-4 block">NOVEMBER 13TH-15TH</span>
                <h4 className="font-bold font-space text-base text-white uppercase mb-2 group-hover:text-pcd-yellow transition-colors">Relationships & Community</h4>
                <p className="text-white/60 text-xs font-light leading-relaxed">
                  Mentorship, industry networks, mutual accountability, and collaboration.
                </p>
              </div>
            </div>

            {/* Step 8 */}
            <div className="relative group bg-pcd-purple/30 p-8 border border-pcd-purple-light/20 hover:border-pcd-yellow/30 transition-all duration-300 card-glow rounded-none flex flex-col justify-between">
              <div>
                <div className="absolute top-0 inset-x-0 h-1 bg-pcd-purple-light group-hover:bg-pcd-yellow transition-colors duration-300" />
                <span className="text-[10px] font-space font-bold uppercase tracking-wider text-pcd-yellow mb-4 block">DECEMBER 11TH-13TH</span>
                <h4 className="font-bold font-space text-base text-white uppercase mb-2 group-hover:text-pcd-yellow transition-colors">Finish What You Started</h4>
                <p className="text-white/60 text-xs font-light leading-relaxed">
                  How to sustain purpose, walk in marketplace excellence, and finish strong.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. Impact Stats Bar */}
      <section className="relative bg-pcd-purple/40 text-white py-16 px-4 border-y border-pcd-purple-light/20 shadow-inner">
        {/* Subtle grid pattern overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff03_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />
        
        <div className="relative max-w-7xl mx-auto z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-pcd-purple-light/20">
            
            <div className="flex flex-col items-center justify-center py-4 md:py-0">
              <span className="text-4xl lg:text-5xl font-black text-gradient-gold mb-2 tracking-tight font-space">200+</span>
              <span className="text-white/60 font-space font-medium text-xs tracking-widest uppercase">Young People Equipped</span>
            </div>
            
            <div className="flex flex-col items-center justify-center py-6 md:py-0">
              <span className="text-4xl lg:text-5xl font-black text-gradient-gold mb-2 tracking-tight font-space">3 Core</span>
              <span className="text-white/60 font-space font-medium text-xs tracking-widest uppercase">Pillars of Alignment</span>
            </div>
            
            <div className="flex flex-col items-center justify-center py-4 md:py-0">
              <span className="text-4xl lg:text-5xl font-black text-gradient-gold mb-2 tracking-tight font-space">1 Clear</span>
              <span className="text-white/60 font-space font-medium text-xs tracking-widest uppercase">Mission of Impact</span>
            </div>

          </div>
        </div>
      </section>

      {/* 4. Intro Video Section */}
      <section className="relative py-24 md:py-32 px-4 bg-pcd-purple-dark border-b border-pcd-purple-light/20 transition-colors duration-300">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-12">
            <h2 className="text-sm font-bold text-pcd-yellow font-space uppercase tracking-widest mb-3">Learn More About Us</h2>
            <p className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4 font-space uppercase">
              Watch: What is PCD?
            </p>
            <div className="w-12 h-0.5 bg-gradient-gold mx-auto" />
          </div>

          {/* Interactive video placeholder container */}
          <div className="group relative rounded-none overflow-hidden aspect-video shadow-2xl bg-pcd-purple border border-pcd-purple-light/30">
            {/* Abstract visual graphic simulating video overlay */}
            <div className="absolute inset-0 bg-gradient-to-tr from-pcd-purple-dark via-pcd-purple/90 to-pcd-purple-dark opacity-90 group-hover:opacity-85 transition-opacity duration-300" />
            <div className="absolute inset-0 bg-[radial-gradient(#ffffff03_1px,transparent_1px)] bg-[size:20px_20px]" />
            
            {/* Logo watermark */}
            <div className="absolute top-6 left-6 text-lg font-space font-bold tracking-widest text-white/20 uppercase">
              PCD 2.0
            </div>
            
            {/* Centered play button overlay */}
            <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
              <button 
                aria-label="Play video"
                className="w-20 h-20 rounded-none bg-pcd-yellow text-pcd-purple flex items-center justify-center shadow-lg hover:scale-105 active:scale-95 transition-all duration-300 relative border border-pcd-yellow/20 group/btn"
              >
                <Play size={24} className="ml-1 relative fill-current" />
              </button>
              <span className="mt-6 text-xs font-space font-semibold tracking-widest text-white/70 uppercase">
                Click to Watch Introduction
              </span>
            </div>

            {/* Video footer tag */}
            <div className="absolute bottom-4 left-0 right-0 text-center text-white/50 text-[10px] font-space font-light tracking-widest uppercase">
              Video Introduction &bull; Duration: 3 mins
            </div>
          </div>
        </div>
      </section>

      {/* [NEW ADDITION] 4b. Audience Profiling: "Who is PCD For?" (Inspired by afrotalks.com Who Should Attend) */}
      <section className="relative py-24 md:py-32 px-4 bg-pcd-purple-dark border-b border-pcd-purple-light/10 transition-colors duration-300">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-sm font-bold text-pcd-yellow font-space uppercase tracking-widest mb-3">Target Profiles</h2>
            <p className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-6 font-space uppercase">
              Who Should <span className="text-gradient-sunset">Join Us?</span>
            </p>
            <div className="w-16 h-0.5 bg-gradient-gold mx-auto mb-6" />
            <p className="text-white/80 leading-relaxed text-lg font-light">
              PCD serves as a vibrant, faith-first launchpad uniting diverse young minds seeking to manifest their career callings.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Card 1: Students */}
            <div className="group bg-pcd-purple/30 rounded-none p-8 lg:p-10 border border-pcd-purple-light/20 hover:border-pcd-yellow/30 hover:shadow-xl transition-all duration-300 card-glow">
              <div className="w-14 h-14 bg-pcd-purple-dark border border-pcd-purple-light text-pcd-yellow flex items-center justify-center mb-6 group-hover:bg-pcd-yellow group-hover:text-pcd-purple group-hover:border-transparent transition-all duration-300 rounded-none">
                <GraduationCap size={24} />
              </div>
              <h3 className="text-lg font-bold text-white mb-3 font-space group-hover:text-pcd-yellow transition-colors uppercase tracking-wide">
                Students & Graduates
              </h3>
              <p className="text-white/70 text-sm font-light leading-relaxed">
                Navigating the transition from classroom theory into spiritual alignment, structural clarity, and kingdom placement.
              </p>
            </div>

            {/* Card 2: Early Career */}
            <div className="group bg-pcd-purple/30 rounded-none p-8 lg:p-10 border border-pcd-purple-light/20 hover:border-pcd-yellow/30 hover:shadow-xl transition-all duration-300 card-glow">
              <div className="w-14 h-14 bg-pcd-purple-dark border border-pcd-purple-light text-pcd-yellow flex items-center justify-center mb-6 group-hover:bg-pcd-yellow group-hover:text-pcd-purple group-hover:border-transparent transition-all duration-300 rounded-none">
                <Briefcase size={24} />
              </div>
              <h3 className="text-lg font-bold text-white mb-3 font-space group-hover:text-pcd-yellow transition-colors uppercase tracking-wide">
                Early Career
              </h3>
              <p className="text-white/70 text-sm font-light leading-relaxed">
                Professionals in their first 1-5 years looking to pivot, break caps, and build strategic influence in their industries.
              </p>
            </div>

            {/* Card 3: Entrepreneurs */}
            <div className="group bg-pcd-purple/30 rounded-none p-8 lg:p-10 border border-pcd-purple-light/20 hover:border-pcd-yellow/30 hover:shadow-xl transition-all duration-300 card-glow">
              <div className="w-14 h-14 bg-pcd-purple-dark border border-pcd-purple-light text-pcd-yellow flex items-center justify-center mb-6 group-hover:bg-pcd-yellow group-hover:text-pcd-purple group-hover:border-transparent transition-all duration-300 rounded-none">
                <Rocket size={24} />
              </div>
              <h3 className="text-lg font-bold text-white mb-3 font-space group-hover:text-pcd-yellow transition-colors uppercase tracking-wide">
                Market Pioneers
              </h3>
              <p className="text-white/70 text-sm font-light leading-relaxed">
                Aspiring startup founders and kingdom builders seeking strategies to launch mission-driven market ventures.
              </p>
            </div>

            {/* Card 4: Leaders */}
            <div className="group bg-pcd-purple/30 rounded-none p-8 lg:p-10 border border-pcd-purple-light/20 hover:border-pcd-yellow/30 hover:shadow-xl transition-all duration-300 card-glow">
              <div className="w-14 h-14 bg-pcd-purple-dark border border-pcd-purple-light text-pcd-yellow flex items-center justify-center mb-6 group-hover:bg-pcd-yellow group-hover:text-pcd-purple group-hover:border-transparent transition-all duration-300 rounded-none">
                <TrendingUp size={24} />
              </div>
              <h3 className="text-lg font-bold text-white mb-3 font-space group-hover:text-pcd-yellow transition-colors uppercase tracking-wide">
                Aspiring Leaders
              </h3>
              <p className="text-white/70 text-sm font-light leading-relaxed">
                Talented young minds seeking to develop leadership capacities grounded in theological truths and marketplace excellence.
              </p>
            </div>

            {/* Card 5: Job Seekers */}
            <div className="group bg-pcd-purple/30 rounded-none p-8 lg:p-10 border border-pcd-purple-light/20 hover:border-pcd-yellow/30 hover:shadow-xl transition-all duration-300 card-glow">
              <div className="w-14 h-14 bg-pcd-purple-dark border border-pcd-purple-light text-pcd-yellow flex items-center justify-center mb-6 group-hover:bg-pcd-yellow group-hover:text-pcd-purple group-hover:border-transparent transition-all duration-300 rounded-none">
                <Search size={24} />
              </div>
              <h3 className="text-lg font-bold text-white mb-3 font-space group-hover:text-pcd-yellow transition-colors uppercase tracking-wide">
                Opportunity Seekers
              </h3>
              <p className="text-white/70 text-sm font-light leading-relaxed">
                Active candidates looking to structure their CVs, unlock global network placement, and secure divine assignments.
              </p>
            </div>

            {/* Card 6: Mentors */}
            <div className="group bg-pcd-purple/30 rounded-none p-8 lg:p-10 border border-pcd-purple-light/20 hover:border-pcd-yellow/30 hover:shadow-xl transition-all duration-300 card-glow">
              <div className="w-14 h-14 bg-pcd-purple-dark border border-pcd-purple-light text-pcd-yellow flex items-center justify-center mb-6 group-hover:bg-pcd-yellow group-hover:text-pcd-purple group-hover:border-transparent transition-all duration-300 rounded-none">
                <Users size={24} />
              </div>
              <h3 className="text-lg font-bold text-white mb-3 font-space group-hover:text-pcd-yellow transition-colors uppercase tracking-wide">
                Mentors & Allies
              </h3>
              <p className="text-white/70 text-sm font-light leading-relaxed">
                Experienced professionals and kingdom leaders dedicated to raising, mentoring, and pouring into the next generation.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 5. Testimonials */}
      <section className="relative py-24 md:py-32 px-4 bg-pcd-purple-dark transition-colors duration-300">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-sm font-bold text-pcd-yellow font-space uppercase tracking-widest mb-3">Participant Stories</h2>
            <p className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-6 font-space uppercase">
              Hear Our Testimonies
            </p>
            <div className="w-16 h-0.5 bg-gradient-gold mx-auto mb-6" />
            <p className="text-white/80 leading-relaxed text-lg font-light">
              Inspiring insights from young professionals globally who have found deep clarity and aligned their daily careers with God's design.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((test) => (
              <div 
                key={test._id}
                className="relative bg-pcd-purple/30 rounded-none p-8 border border-pcd-purple-light/20 hover:border-pcd-yellow/30 hover:shadow-xl transition-all duration-300 flex flex-col justify-between card-glow"
              >
                {/* Decorative quote mark */}
                <span className="absolute top-4 right-6 text-7xl font-serif text-pcd-purple-light/10 select-none pointer-events-none">
                  “
                </span>
                
                <p className="text-white/70 leading-relaxed italic mb-8 font-light text-sm sm:text-base relative z-10">
                  "{test.quote}"
                </p>
                
                <div className="flex items-center gap-4 border-t border-pcd-purple-light/20 pt-6">
                  {test.avatarUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img 
                      src={test.avatarUrl} 
                      alt={test.name} 
                      className="w-12 h-12 rounded-none object-cover border border-pcd-yellow/40"
                    />
                  ) : (
                    <div className="w-12 h-12 rounded-none bg-pcd-purple-dark text-pcd-yellow border border-pcd-yellow/20 flex items-center justify-center font-bold">
                      <User size={20} />
                    </div>
                  )}
                  <div>
                    <h4 className="font-bold text-white font-space text-sm sm:text-base uppercase tracking-wide">{test.name}</h4>
                    <p className="text-[10px] font-space text-white/60 uppercase tracking-wider mt-0.5">
                      {test.role} &bull; <span className="text-pcd-yellow font-medium">{test.location}</span>
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Upcoming Events Preview */}
      <section className="relative py-24 md:py-32 px-4 bg-pcd-purple-dark border-t border-pcd-purple-light/10 transition-colors duration-300">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <h2 className="text-sm font-bold text-pcd-yellow font-space uppercase tracking-widest mb-3">Live Gatherings</h2>
              <p className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-space uppercase">
                Upcoming Seminars & Webinars
              </p>
            </div>
            <Link 
              href="/programmes" 
              className="inline-flex items-center gap-2 text-pcd-yellow font-space uppercase text-xs tracking-wider font-bold hover:text-pcd-yellow-hover transition-colors group"
            >
              View Full Schedule <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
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
                  className="bg-pcd-purple/30 rounded-none p-8 border border-pcd-purple-light/20 flex flex-col sm:flex-row gap-6 shadow-sm hover:border-pcd-yellow/30 hover:shadow-xl transition-all duration-300 card-glow"
                >
                  {/* Event calendar icon badge */}
                  <div className="flex-shrink-0 w-20 h-20 bg-pcd-purple-dark rounded-none flex flex-col items-center justify-center text-white border border-pcd-purple-light border-b-4 border-b-pcd-yellow">
                    <span className="text-[10px] font-space font-black text-pcd-yellow tracking-widest uppercase">{monthStr}</span>
                    <span className="text-3xl font-space font-black mt-0.5">{dayStr}</span>
                  </div>

                  <div className="flex flex-col justify-between flex-grow">
                    <div>
                      <span className="inline-flex items-center gap-1 text-[10px] font-space font-semibold uppercase tracking-wider text-pcd-yellow bg-pcd-yellow/10 px-2.5 py-1 rounded-none mb-3 border border-pcd-yellow/20">
                        <Calendar size={10} /> {timeStr} &bull; {ev.location}
                      </span>
                      <h3 className="text-xl font-bold text-white font-space mb-2 group-hover:text-pcd-yellow transition-colors">
                        {ev.title}
                      </h3>
                      {ev.description && (
                        <p className="text-sm text-white/70 font-light line-clamp-2 mb-4 leading-relaxed">
                          {ev.description}
                        </p>
                      )}
                    </div>

                    <a 
                      href={ev.registrationLink} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center px-6 py-2.5 bg-pcd-yellow text-pcd-purple font-space font-bold uppercase tracking-wider text-xs rounded-none hover:bg-pcd-yellow-hover active:scale-[0.98] transition-all text-center shadow-md border border-pcd-yellow/20"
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
      <section className="relative py-24 md:py-32 px-4 bg-pcd-purple-dark border-t border-pcd-purple-light/10 transition-colors duration-300">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <h2 className="text-sm font-bold text-pcd-yellow font-space uppercase tracking-widest mb-3">Resource Hub</h2>
              <p className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-space uppercase">
                Latest Purpose-Driven Articles
              </p>
            </div>
            <Link 
              href="/blog" 
              className="inline-flex items-center gap-2 text-pcd-yellow font-space uppercase text-xs tracking-wider font-bold hover:text-pcd-yellow-hover transition-colors group"
            >
              Read All Articles <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
            {posts.map((post) => (
              <article 
                key={post._id}
                className="group bg-pcd-purple/30 rounded-none overflow-hidden border border-pcd-purple-light/20 shadow-sm hover:border-pcd-yellow/30 hover:shadow-xl transition-all duration-300 flex flex-col card-glow"
              >
                {/* Article Cover Image Container */}
                <div className="relative aspect-video w-full bg-pcd-purple-dark overflow-hidden border-b border-pcd-purple-light/20">
                  {post.imageUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img 
                      src={post.imageUrl} 
                      alt={post.title} 
                      className="object-cover w-full h-full group-hover:scale-[1.02] transition-transform duration-500"
                    />
                  ) : (
                    <div className="absolute inset-0 bg-pcd-purple-dark flex items-center justify-center text-white/20">
                      <BookOpen size={48} className="stroke-[1.5]" />
                    </div>
                  )}
                  <span className="absolute top-4 left-4 bg-pcd-yellow text-pcd-purple font-space font-bold text-[9px] tracking-wider uppercase px-3 py-1.5 border border-pcd-yellow/20 shadow-sm">
                    {post.category}
                  </span>
                </div>

                <div className="p-6 lg:p-8 flex flex-col justify-between flex-grow">
                  <div>
                    <span className="text-[10px] text-white/50 uppercase tracking-wider font-space mb-3 block">
                      {new Date(post.publishedAt).toLocaleDateString('default', { month: 'long', day: 'numeric', year: 'numeric' })}
                    </span>
                    <h3 className="text-lg font-bold text-white font-space mb-3 group-hover:text-pcd-yellow transition-colors line-clamp-2 leading-snug uppercase tracking-wide">
                      {post.title}
                    </h3>
                    <p className="text-white/70 text-sm font-light leading-relaxed line-clamp-3 mb-6">
                      {post.excerpt}
                    </p>
                  </div>

                  <Link 
                    href={`/blog/${post.slug.current}`}
                    className="inline-flex items-center gap-1.5 text-pcd-yellow font-space font-bold text-xs uppercase tracking-widest hover:text-pcd-yellow-hover transition-colors group/btn"
                  >
                    Read Full Article <ArrowRight size={12} className="group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* [NEW ADDITION] 7b. Partners Logotype Grid (Inspired by afrotalks.com Our Partners) */}
      <section className="relative py-20 px-4 bg-pcd-purple-dark border-t border-pcd-purple-light/10 transition-colors duration-300">
        <div className="max-w-7xl mx-auto text-center">
          <div className="mb-12">
            <span className="text-xs font-bold text-pcd-yellow font-space uppercase tracking-widest mb-3 block">Strategic Alliances</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-space uppercase tracking-tight">
              Our Partners & Collaborators
            </h2>
            <div className="w-12 h-0.5 bg-gradient-gold mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
            
            {/* Partner 1 */}
            <div className="group w-full h-24 border border-pcd-purple-light/20 bg-pcd-purple/10 flex items-center justify-center p-6 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 hover:border-pcd-yellow/30 hover:bg-pcd-purple/20 transition-all duration-300 rounded-none cursor-pointer">
              <span className="font-space font-bold text-sm tracking-widest text-white/50 group-hover:text-white uppercase">UG Law School</span>
            </div>

            {/* Partner 2 */}
            <div className="group w-full h-24 border border-pcd-purple-light/20 bg-pcd-purple/10 flex items-center justify-center p-6 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 hover:border-pcd-yellow/30 hover:bg-pcd-purple/20 transition-all duration-300 rounded-none cursor-pointer">
              <span className="font-space font-bold text-sm tracking-widest text-white/50 group-hover:text-white uppercase">Kingdom Alliance</span>
            </div>

            {/* Partner 3 */}
            <div className="group w-full h-24 border border-pcd-purple-light/20 bg-pcd-purple/10 flex items-center justify-center p-6 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 hover:border-pcd-yellow/30 hover:bg-pcd-purple/20 transition-all duration-300 rounded-none cursor-pointer">
              <span className="font-space font-bold text-sm tracking-widest text-white/50 group-hover:text-white uppercase">Mentors Network</span>
            </div>

            {/* Partner 4 */}
            <div className="group w-full h-24 border border-pcd-purple-light/20 bg-pcd-purple/10 flex items-center justify-center p-6 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 hover:border-pcd-yellow/30 hover:bg-pcd-purple/20 transition-all duration-300 rounded-none cursor-pointer">
              <span className="font-space font-bold text-sm tracking-widest text-white/50 group-hover:text-white uppercase">SGI Foundation</span>
            </div>

            {/* Partner 5 */}
            <div className="group w-full h-24 border border-pcd-purple-light/20 bg-pcd-purple/10 flex items-center justify-center p-6 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 hover:border-pcd-yellow/30 hover:bg-pcd-purple/20 transition-all duration-300 rounded-none cursor-pointer">
              <span className="font-space font-bold text-sm tracking-widest text-white/50 group-hover:text-white uppercase">Adinkra Group</span>
            </div>

            {/* Partner 6 */}
            <div className="group w-full h-24 border border-pcd-purple-light/20 bg-pcd-purple/10 flex items-center justify-center p-6 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 hover:border-pcd-yellow/30 hover:bg-pcd-purple/20 transition-all duration-300 rounded-none cursor-pointer">
              <span className="font-space font-bold text-sm tracking-widest text-white/50 group-hover:text-white uppercase">Hyperlink Media</span>
            </div>

          </div>
        </div>
      </section>

      {/* 8. Newsletter CTA Banner */}
      <section className="relative py-20 px-4 bg-pcd-purple-dark border-t border-pcd-purple-light/10 transition-colors duration-300">
        <div className="max-w-5xl mx-auto">
          <div className="relative rounded-none overflow-hidden bg-pcd-purple/30 border border-pcd-purple-light/30 text-white px-8 py-12 md:p-16 shadow-2xl card-glow">
            {/* Grid background layer */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

            <div className="relative z-10 max-w-2xl mx-auto text-center">
              <div className="w-12 h-12 border border-pcd-purple-light bg-pcd-purple-dark text-pcd-yellow flex items-center justify-center mx-auto mb-6 rounded-none">
                <Mail size={22} />
              </div>
              
              <h2 className="text-3xl font-extrabold tracking-tight mb-4 font-space uppercase">
                Get purpose-driven content in your inbox
              </h2>
              
              <p className="text-white/70 font-light mb-8 max-w-lg mx-auto text-sm sm:text-base">
                Join our newsletter list to receive strategic career advice, theological insights on work, and spiritual updates directly from PCD guides.
              </p>

              <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <input 
                  type="email" 
                  placeholder="Enter your professional email" 
                  required
                  className="px-5 py-3.5 text-white w-full focus:outline-none focus:border-pcd-yellow bg-pcd-purple-dark border border-pcd-purple-light rounded-none text-sm"
                />
                <button 
                  type="submit" 
                  className="w-full sm:w-auto px-6 py-3.5 bg-pcd-yellow text-pcd-purple font-space font-bold uppercase tracking-wider text-xs rounded-none hover:bg-pcd-yellow-hover active:scale-[0.98] transition-all shadow-md shrink-0 whitespace-nowrap border border-pcd-yellow/20"
                >
                  Subscribe
                </button>
              </form>
              
              <span className="inline-block mt-4 text-[9px] font-space text-white/50 tracking-widest uppercase">
                No spam &bull; Safe and secure &bull; Unsubscribe at any time
              </span>
            </div>
          </div>
        </div>
      </section>

    </div>
  )
}
