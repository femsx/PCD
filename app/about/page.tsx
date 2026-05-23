import { 
  Target, 
  CheckSquare, 
  Sparkles, 
  ShieldAlert, 
  Compass, 
  Users, 
  Award, 
  Calendar, 
  ArrowRight,
  UserCheck,
  User,
  Heart
} from 'lucide-react'
import { getMilestones, getTeamMembers } from '@/sanity/lib/client'

export const revalidate = 60 // Revalidate page every 60 seconds

export default async function About() {
  // Fetch milestones and team members dynamically from Sanity (or fallback mock)
  const milestones = await getMilestones()
  const teamMembers = await getTeamMembers()

  return (
    <div className="bg-white dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 overflow-hidden transition-colors duration-300">
      
      {/* 1. Page Hero */}
      <section className="relative bg-pcd-cream dark:bg-neutral-900/30 py-20 md:py-28 px-4 transition-colors duration-300">
        {/* Subtle grid backdrop */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#47006704_1px,transparent_1px),linear-gradient(to_bottom,#47006704_1px,transparent_1px)] bg-[size:30px_30px]" />
        
        {/* Glowing top-left blur */}
        <div className="absolute top-0 left-0 w-80 h-80 rounded-full bg-pcd-purple/5 blur-[100px] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-bold uppercase tracking-wider bg-pcd-purple/10 dark:bg-pcd-yellow/10 text-pcd-purple dark:text-pcd-yellow mb-6">
                <Sparkles size={12} /> Who We Are
              </span>
              <h1 className="text-4xl sm:text-5xl font-extrabold text-pcd-purple-dark dark:text-neutral-100 mb-6 tracking-tight leading-tight">
                About <span className="text-pcd-purple dark:text-pcd-yellow">PCD</span>
              </h1>
              <div className="w-12 h-1.5 bg-pcd-yellow mb-8 rounded-full" />
              
              <p className="text-lg text-gray-700 dark:text-neutral-250 leading-relaxed font-normal mb-6">
                The Purpose and Career Definition (PCD) Project is dedicated to helping young people understand purpose from its foundation — as designed by God — and how it shapes the course of their lives and careers.
              </p>
              <p className="text-base text-gray-600 dark:text-neutral-300 leading-relaxed font-light mb-6">
                At PCD, we explore how purpose gives direction to everything we do, including the paths we choose and the work we pursue. We believe a career finds its truest meaning when it flows from purpose, becoming a channel through which God's intent is expressed in the world.
              </p>
              <p className="text-base text-gray-600 dark:text-neutral-300 leading-relaxed font-light font-light">
                Through teachings, discussions, and mentorship, participants gain deep clarity about who they are, why they're here, and how to align their choices with God's vision for their lives. We are awakening a generation to live intentionally, recognizing that now is the time to rise, build, and walk with urgency and grace.
              </p>
            </div>

            <div className="lg:col-span-5 bg-white dark:bg-neutral-900 rounded-3xl p-8 shadow-xl border border-gray-100 dark:border-neutral-800 relative">
              {/* Highlight ribbon */}
              <div className="absolute top-0 right-8 transform -translate-y-1/2 bg-pcd-yellow text-pcd-purple text-xs font-black px-4 py-1.5 rounded-full tracking-wider uppercase shadow-sm">
                Project Takeaways
              </div>

              <h3 className="text-xl font-bold text-pcd-purple-dark dark:text-neutral-100 mb-6 pt-2">Anchored in Excellence</h3>
              
              <ul className="space-y-6">
                <li className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-pcd-purple/10 dark:bg-pcd-yellow/10 text-pcd-purple dark:text-pcd-yellow flex items-center justify-center font-bold text-sm">
                    1
                  </div>
                  <div>
                    <h4 className="font-bold text-pcd-purple-dark dark:text-neutral-100 text-base mb-1">Defining Purpose</h4>
                    <p className="text-sm text-gray-500 dark:text-neutral-400 font-light leading-relaxed">
                      Discovering your true spiritual identity in Christ and understanding why you exist in this season.
                    </p>
                  </div>
                </li>
                
                <li className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-pcd-purple/10 dark:bg-pcd-yellow/10 text-pcd-purple dark:text-pcd-yellow flex items-center justify-center font-bold text-sm">
                    2
                  </div>
                  <div>
                    <h4 className="font-bold text-pcd-purple-dark dark:text-neutral-100 text-base mb-1">Shaping Careers</h4>
                    <p className="text-sm text-gray-500 dark:text-neutral-400 font-light leading-relaxed">
                      Designing a professional trajectory that is an active channel of divine grace and kingdom influence.
                    </p>
                  </div>
                </li>

                <li className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-pcd-purple/10 dark:bg-pcd-yellow/10 text-pcd-purple dark:text-pcd-yellow flex items-center justify-center font-bold text-sm">
                    3
                  </div>
                  <div>
                    <h4 className="font-bold text-pcd-purple-dark dark:text-neutral-100 text-base mb-1">Anchored in God's Design</h4>
                    <p className="text-sm text-gray-500 dark:text-neutral-400 font-light leading-relaxed">
                      Ensuring every career decision, project plan, and strategic goal is deeply rooted in divine wisdom.
                    </p>
                  </div>
                </li>
              </ul>
            </div>

          </div>
        </div>
      </section>

      {/* 2. Vision & Mission Section */}
      <section className="py-24 px-4 bg-white dark:bg-neutral-950 relative transition-colors duration-300">
        <div className="max-w-7xl mx-auto">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            
            {/* Vision Statement Block */}
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-pcd-purple-dark to-pcd-purple text-white p-8 lg:p-12 shadow-xl shadow-pcd-purple-dark/20 flex flex-col justify-between group">
              {/* Subtle design assets */}
              <div className="absolute inset-0 bg-[radial-gradient(#ffffff04_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />
              <div className="absolute top-6 right-6 w-32 h-32 rounded-full bg-white/5 blur-2xl pointer-events-none" />

              <div>
                <div className="w-12 h-12 rounded-xl bg-pcd-yellow/15 text-pcd-yellow flex items-center justify-center mb-8 border border-pcd-yellow/20">
                  <Target size={24} className="group-hover:rotate-45 transition-transform duration-500" />
                </div>
                
                <h2 className="text-3xl font-black mb-6 tracking-tight">Vision</h2>
                
                <p className="text-pcd-white/95 leading-relaxed text-lg sm:text-xl font-light mb-8">
                  "Equip young people with a transformative understanding of life's purpose by integrating faith with practical career and life planning, emphasizing that true purpose is defined and discovered first through knowing God, and then understanding how He has uniquely designed them."
                </p>
              </div>

              <div className="text-xs font-semibold uppercase tracking-widest text-pcd-yellow/80 border-t border-white/10 pt-6">
                Kingdom Alignment &bull; Global Equipping
              </div>
            </div>

            {/* Mission Statement Block */}
            <div className="relative rounded-3xl bg-pcd-cream dark:bg-neutral-900/50 p-8 lg:p-12 shadow-md border border-gray-100 dark:border-neutral-800 flex flex-col justify-between group">
              <div>
                <div className="w-12 h-12 rounded-xl bg-pcd-purple/10 dark:bg-pcd-yellow/10 text-pcd-purple dark:text-pcd-yellow flex items-center justify-center mb-8 border border-pcd-purple/20 dark:border-neutral-700">
                  <CheckSquare size={24} />
                </div>
                
                <h2 className="text-3xl font-black text-pcd-purple-dark dark:text-neutral-100 mb-6 tracking-tight">Mission</h2>
                
                <p className="text-gray-700 dark:text-neutral-250 leading-relaxed mb-8 font-medium">
                  Provide a strategic roadmap for a purposeful life through the following pillars:
                </p>

                <ul className="space-y-4 mb-8">
                  <li className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-pcd-purple text-pcd-yellow flex items-center justify-center font-bold text-xs">1</span>
                    <span className="text-gray-600 dark:text-neutral-350 font-light"><strong className="font-bold text-pcd-purple-dark dark:text-neutral-200">Discovering & Living:</strong> Discovering and living a life of true purpose.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-pcd-purple text-pcd-yellow flex items-center justify-center font-bold text-xs">2</span>
                    <span className="text-gray-600 dark:text-neutral-350 font-light"><strong className="font-bold text-pcd-purple-dark dark:text-neutral-200">Career Development:</strong> Aligning professional choices with a God-given vision.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-pcd-purple text-pcd-yellow flex items-center justify-center font-bold text-xs">3</span>
                    <span className="text-gray-600 dark:text-neutral-350 font-light"><strong className="font-bold text-pcd-purple-dark dark:text-neutral-200">Urgent Action:</strong> Exercising wise stewardship and walking in grace with urgency.</span>
                  </li>
                </ul>
              </div>

              <div className="text-xs font-semibold uppercase tracking-widest text-pcd-purple/60 dark:text-pcd-yellow/60 border-t border-pcd-purple/10 dark:border-neutral-700 pt-6">
                Active Execution &bull; Generation Awakening
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 3. Our Story (Timeline) */}
      <section className="py-24 md:py-32 px-4 bg-pcd-cream dark:bg-neutral-900/30 transition-colors duration-300">
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <h2 className="text-base font-bold text-pcd-purple dark:text-pcd-yellow uppercase tracking-wider mb-3">Our History</h2>
            <p className="text-3xl sm:text-4xl font-extrabold text-pcd-purple-dark dark:text-neutral-100 tracking-tight mb-4">
              PCD's Growth Journey
            </p>
            <div className="w-12 h-1 bg-pcd-yellow mx-auto mb-6" />
            <p className="text-gray-500 dark:text-neutral-400 font-light leading-relaxed">
              How a simple faith-inspired vision grew to equip a global generation of purpose-led professionals.
            </p>
          </div>

          {/* Timeline component */}
          <div className="relative border-l-2 border-pcd-purple/20 ml-4 sm:mx-auto sm:border-l-0 sm:after:absolute sm:after:top-0 sm:after:bottom-0 sm:after:left-1/2 sm:after:w-0.5 sm:after:bg-pcd-purple/20 space-y-16">
            {milestones.map((mile, index) => {
              const isEven = index % 2 === 0
              return (
                <div 
                  key={mile._id}
                  className={`relative flex flex-col sm:flex-row items-start ${isEven ? 'sm:justify-start' : 'sm:justify-end'} w-full group`}
                >
                  {/* Bullet center indicator */}
                  <div className="absolute left-[-16px] sm:left-1/2 sm:ml-[-10px] top-1.5 w-5 h-5 rounded-full bg-pcd-yellow border-4 border-pcd-purple z-10 transition-transform duration-300 group-hover:scale-125 shadow-sm" />
                  
                  <div className={`w-full sm:w-[45%] pl-6 sm:pl-0 ${isEven ? 'sm:pr-8 sm:text-right' : 'sm:pl-8 sm:text-left'}`}>
                    <div className="bg-white dark:bg-neutral-900 rounded-2xl p-6 shadow-md border border-gray-100 dark:border-neutral-800 hover:shadow-lg transition-shadow duration-300">
                      <span className="inline-block px-3 py-1 bg-pcd-purple text-pcd-yellow font-black text-xs rounded-full mb-3 shadow-sm">
                        {mile.year}
                      </span>
                      <h3 className="text-lg font-bold text-pcd-purple-dark dark:text-neutral-100 mb-2">
                        {mile.title}
                      </h3>
                      <p className="text-sm text-gray-500 dark:text-neutral-400 font-light leading-relaxed">
                        {mile.description}
                      </p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* 4. Core Values Section */}
      <section className="py-24 md:py-32 px-4 bg-white dark:bg-neutral-950 transition-colors duration-300">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <h2 className="text-base font-bold text-pcd-purple dark:text-pcd-yellow uppercase tracking-wider mb-3">PCD DNA</h2>
            <p className="text-3xl sm:text-4xl font-extrabold text-pcd-purple-dark dark:text-neutral-100 tracking-tight mb-4">
              Our Core Values
            </p>
            <div className="w-12 h-1 bg-pcd-yellow mx-auto mb-6" />
            <p className="text-gray-500 dark:text-neutral-400 font-light leading-relaxed">
              We operate under core principles designed to safeguard our mission and elevate our participants' paths.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            
            {/* Value 1 */}
            <div className="bg-pcd-cream/35 dark:bg-neutral-900/30 border border-gray-100 dark:border-neutral-800 rounded-3xl p-8 hover:bg-white dark:hover:bg-neutral-900 hover:shadow-xl hover:border-pcd-purple/5 dark:hover:border-pcd-yellow/5 transition-all duration-300 flex flex-col justify-between group">
              <div>
                <div className="w-12 h-12 rounded-xl bg-pcd-purple/10 dark:bg-pcd-yellow/10 text-pcd-purple dark:text-pcd-yellow flex items-center justify-center mb-6 group-hover:bg-pcd-purple dark:group-hover:bg-pcd-yellow group-hover:text-white dark:group-hover:text-pcd-purple transition-colors duration-300">
                  <Heart size={22} />
                </div>
                <h3 className="text-xl font-bold text-pcd-purple-dark dark:text-neutral-100 mb-3">Faith First</h3>
                <p className="text-sm text-gray-500 dark:text-neutral-400 font-light leading-relaxed">
                  We believe that true purpose is found first through knowing God. We anchor every career and life decision in scripture and spiritual alignment.
                </p>
              </div>
            </div>

            {/* Value 2 */}
            <div className="bg-pcd-cream/35 dark:bg-neutral-900/30 border border-gray-100 dark:border-neutral-800 rounded-3xl p-8 hover:bg-white dark:hover:bg-neutral-900 hover:shadow-xl hover:border-pcd-purple/5 dark:hover:border-pcd-yellow/5 transition-all duration-300 flex flex-col justify-between group">
              <div>
                <div className="w-12 h-12 rounded-xl bg-pcd-purple/10 dark:bg-pcd-yellow/10 text-pcd-purple dark:text-pcd-yellow flex items-center justify-center mb-6 group-hover:bg-pcd-purple dark:group-hover:bg-pcd-yellow group-hover:text-white dark:group-hover:text-pcd-purple transition-colors duration-300">
                  <UserCheck size={22} />
                </div>
                <h3 className="text-xl font-bold text-pcd-purple-dark dark:text-neutral-100 mb-3">Purpose over Pressure</h3>
                <p className="text-sm text-gray-500 dark:text-neutral-400 font-light leading-relaxed">
                  Breaking free from societal expectations and peer pressures. We equip you to recognize and walk patiently in God's unique timeline for your life.
                </p>
              </div>
            </div>

            {/* Value 3 */}
            <div className="bg-pcd-cream/35 dark:bg-neutral-900/30 border border-gray-100 dark:border-neutral-800 rounded-3xl p-8 hover:bg-white dark:hover:bg-neutral-900 hover:shadow-xl hover:border-pcd-purple/5 dark:hover:border-pcd-yellow/5 transition-all duration-300 flex flex-col justify-between group">
              <div>
                <div className="w-12 h-12 rounded-xl bg-pcd-purple/10 dark:bg-pcd-yellow/10 text-pcd-purple dark:text-pcd-yellow flex items-center justify-center mb-6 group-hover:bg-pcd-purple dark:group-hover:bg-pcd-yellow group-hover:text-white dark:group-hover:text-pcd-purple transition-colors duration-300">
                  <Compass size={22} />
                </div>
                <h3 className="text-xl font-bold text-pcd-purple-dark dark:text-neutral-100 mb-3">Intentional Living</h3>
                <p className="text-sm text-gray-500 dark:text-neutral-400 font-light leading-relaxed">
                  Awakening a generation to rise, build, and walk in purpose. We treat our time, talents, and resources as sacred trusts to be actively developed.
                </p>
              </div>
            </div>

            {/* Value 4 */}
            <div className="bg-pcd-cream/35 dark:bg-neutral-900/30 border border-gray-100 dark:border-neutral-800 rounded-3xl p-8 hover:bg-white dark:hover:bg-neutral-900 hover:shadow-xl hover:border-pcd-purple/5 dark:hover:border-pcd-yellow/5 transition-all duration-300 flex flex-col justify-between group">
              <div>
                <div className="w-12 h-12 rounded-xl bg-pcd-purple/10 dark:bg-pcd-yellow/10 text-pcd-purple dark:text-pcd-yellow flex items-center justify-center mb-6 group-hover:bg-pcd-purple dark:group-hover:bg-pcd-yellow group-hover:text-white dark:group-hover:text-pcd-purple transition-colors duration-300">
                  <Users size={22} />
                </div>
                <h3 className="text-xl font-bold text-pcd-purple-dark dark:text-neutral-100 mb-3">Community & Mentorship</h3>
                <p className="text-sm text-gray-500 dark:text-neutral-400 font-light leading-relaxed">
                  Growing alongside experienced guides and kingdom professionals. Purpose is protected and nurtured through accountability and active guidance.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 5. Meet the Team Section */}
      <section className="py-24 md:py-32 px-4 bg-pcd-cream dark:bg-neutral-900/30 transition-colors duration-300">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <h2 className="text-base font-bold text-pcd-purple dark:text-pcd-yellow uppercase tracking-wider mb-3">Our Leadership</h2>
            <p className="text-3xl sm:text-4xl font-extrabold text-pcd-purple-dark dark:text-neutral-100 tracking-tight mb-4">
              Meet the Team
            </p>
            <div className="w-12 h-1 bg-pcd-yellow mx-auto mb-6" />
            <p className="text-gray-500 dark:text-neutral-400 font-light leading-relaxed">
              Meet the guides and specialists committed to facilitating your spiritual and professional development roadmap.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {teamMembers.map((member) => (
              <div 
                key={member._id}
                className="bg-white dark:bg-neutral-900 rounded-3xl p-6 border border-gray-100 dark:border-neutral-800 hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center group"
              >
                {/* [REPLACE WITH REAL PHOTO] */}
                {/* Team member avatar placeholder */}
                <div className="w-32 h-32 rounded-full overflow-hidden mb-6 bg-pcd-purple/10 border-4 border-pcd-purple/5 relative flex items-center justify-center text-pcd-purple dark:text-pcd-yellow group-hover:border-pcd-yellow transition-colors duration-300">
                  {member.imageUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img 
                      src={member.imageUrl} 
                      alt={member.name} 
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <User size={48} className="stroke-[1.5] text-pcd-purple dark:text-pcd-yellow" />
                  )}
                </div>

                <h3 className="text-xl font-bold text-pcd-purple-dark dark:text-neutral-100 mb-1 group-hover:text-pcd-purple dark:group-hover:text-pcd-yellow transition-colors">
                  {member.name}
                </h3>
                <span className="inline-block text-xs font-bold text-pcd-yellow bg-pcd-purple px-3 py-1 rounded-full mb-4 shadow-sm uppercase tracking-wide">
                  {member.role}
                </span>
                
                <p className="text-sm text-gray-500 dark:text-neutral-400 leading-relaxed font-light">
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  )
}
