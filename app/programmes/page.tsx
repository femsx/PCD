import React from 'react';
import Link from 'next/link';
import { BookOpen, Users, Compass, Award, Calendar, CheckCircle, ArrowRight, UserCheck, Milestone, GraduationCap } from 'lucide-react';
import { getCurriculumModules } from '@/sanity/lib/client';

export const revalidate = 60; // Revalidate every minute

export default async function Programmes() {
  const modules = await getCurriculumModules();

  const overviewCards = [
    {
      icon: <Users className="w-8 h-8 text-pcd-yellow" />,
      title: "Who It's For",
      description: "Young adults (ages 16–30), graduating students, and early-career professionals who want to build high-impact careers without compromising their Christian values."
    },
    {
      icon: <Calendar className="w-8 h-8 text-pcd-yellow" />,
      title: "Duration & Format",
      description: "An intensive study program covering \"The Blueprint Series\", held virtually with interactive weekend sessions, designed to fit into busy study or work schedules."
    },
  ];

  const formats = [
    {
      title: "1. Teachings",
      description: "Live interactive lectures combining core biblical theology with practical marketplace strategy, CV styling, interview preparation, and leadership development."
    },
    {
      title: "2. Group Discussions",
      description: "Breakout discussion circles led by facilitators to study \"The Blueprint Series\", discuss practical application, debate case studies, and cultivate lifelong friendships."
    },
    {
      title: "3. Mentorship Tracks",
      description: "1-on-1 direct coaching pairing you with seasoned Christian professionals in your chosen sector to model career trajectory and spiritual integrity."
    }
  ];

  const steps = [
    {
      number: "01",
      icon: <BookOpen className="w-6 h-6 text-pcd-yellow" />,
      title: "Submit Application",
      description: "Fill out the contact application form detailing your background, current career path, and spiritual journey."
    },
    {
      number: "02",
      icon: <UserCheck className="w-6 h-6 text-pcd-yellow" />,
      title: "Get Interviewed & Accepted",
      description: "Undergo a brief interview with our coordinators to assess alignment and expectations for The Blueprint Series."
    },
    {
      number: "03",
      icon: <GraduationCap className="w-6 h-6 text-pcd-yellow" />,
      title: "Begin Your Journey",
      description: "Join the program, meet your dedicated mentor, and begin the transformation of a lifetime."
    }
  ];

  return (
    <div className="bg-pcd-purple-dark min-h-screen text-white transition-colors duration-300 pb-16 md:pb-0">
      
      {/* 1. Page Hero */}
      <section className="relative bg-pcd-purple/30 text-white overflow-hidden py-24 lg:py-32 border-b border-pcd-purple-light/20">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:30px_30px]" />
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-pcd-yellow/5 rounded-full blur-3xl pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="inline-block bg-pcd-yellow/10 border border-pcd-yellow/20 text-pcd-yellow px-4 py-1.5 rounded-none text-xs font-bold tracking-widest uppercase mb-6">
            Equipping Next-Gen Leaders
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white mb-6 font-space uppercase">
            The PCD <span className="text-gradient-gold">Programme</span>
          </h1>
          <p className="max-w-3xl mx-auto text-lg sm:text-xl text-white/80 leading-relaxed font-light">
            An immersive, faith-driven experience designed to integrate your spiritual identity with world-class, strategic career definition. We walk with you to uncover why you exist, map out your career path, and release you as a stellar steward in your field.
          </p>
        </div>
      </section>

      {/* 2. Programme Overview */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4 font-space uppercase">
            Programme Overview
          </h2>
          <div className="w-16 h-1 bg-gradient-gold mx-auto" />
          <p className="mt-4 text-lg text-white/80 max-w-2xl mx-auto font-light">
            A comprehensive overview of how the programme is structured, who it serves, and what you will experience.
          </p>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {overviewCards.map((card, idx) => (
            <div 
              key={idx} 
              className="bg-pcd-purple/30 rounded-none p-8 border border-pcd-purple-light/20 shadow-xl hover:border-pcd-yellow/30 transition-all duration-300 flex flex-col md:flex-row items-start gap-6 card-glow"
            >
              <div className="p-4 rounded-none bg-pcd-purple-dark border border-pcd-purple-light flex-shrink-0">
                {card.icon}
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white mb-3 font-space uppercase">{card.title}</h3>
                <p className="text-white/70 leading-relaxed font-light">{card.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Three Formats Header */}
        <div className="bg-pcd-purple/40 rounded-none p-8 lg:p-12 shadow-2xl border border-pcd-purple-light/25 relative overflow-hidden card-glow">
          <div className="absolute top-0 right-0 w-32 h-32 bg-pcd-yellow/10 rounded-full blur-2xl pointer-events-none" />
          
          <h3 className="text-2xl lg:text-3xl font-extrabold text-white text-center mb-10 font-space uppercase">
            Three Powerful Formats of Engagement
          </h3>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 relative z-10">
            {formats.map((format, idx) => (
              <div 
                key={idx} 
                className="bg-pcd-purple-dark/50 rounded-none p-6 border border-pcd-purple-light/20 hover:border-pcd-yellow/25 transition-all duration-300"
              >
                <h4 className="text-xl font-bold text-pcd-yellow mb-3 border-b-2 border-pcd-yellow pb-2 inline-block font-space uppercase">
                  {format.title}
                </h4>
                <p className="text-white/70 text-sm leading-relaxed mt-2 font-light">
                  {format.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Curriculum Modules */}
      <section className="bg-pcd-purple-dark text-white py-20 relative border-t border-b border-pcd-purple-light/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(253,215,0,0.05),transparent_40%)]" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <span className="text-pcd-yellow font-bold uppercase tracking-widest text-sm font-space">Rigorous & Spiritually Rich</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold mt-2 text-white font-space uppercase">Curriculum Modules</h2>
            <div className="w-16 h-1 bg-gradient-gold mx-auto mt-4" />
            <p className="text-white/75 mt-4 max-w-2xl mx-auto font-light">
              Our key structural themes are designed to build a solid theological foundation and practical framework for marketplace excellence.
            </p>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {modules.map((mod) => (
              <div 
                key={mod._id} 
                className="bg-pcd-purple/30 backdrop-blur-md rounded-none p-8 border border-pcd-purple-light/20 hover:border-pcd-yellow/40 transition-all duration-300 flex flex-col justify-between card-glow"
              >
                <div>
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-10 h-10 rounded-none bg-pcd-purple-dark border border-pcd-purple-light flex items-center justify-center text-pcd-yellow font-bold">
                      <Compass className="w-5 h-5" />
                    </div>
                    <h3 className="text-2xl font-bold text-white font-space uppercase">{mod.title}</h3>
                  </div>
                  
                  <p className="text-white/70 leading-relaxed text-sm mb-6 font-light">
                    {mod.description}
                  </p>

                  <div className="border-t border-pcd-purple-light/25 pt-6">
                    <h4 className="text-pcd-yellow font-semibold text-xs tracking-wider uppercase mb-3 font-space">
                      What you will gain:
                    </h4>
                    <ul className="space-y-2.5">
                      {mod.outcomes.map((outcome, idx) => (
                        <li key={idx} className="flex items-start text-sm text-white/80 font-light">
                          <CheckCircle className="w-4 h-4 text-pcd-yellow mr-2 mt-1 flex-shrink-0" />
                          <span>{outcome}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Mentorship Section */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-pcd-purple/30 rounded-none overflow-hidden shadow-2xl border border-pcd-purple-light/20 flex flex-col lg:flex-row card-glow">
          <div className="p-8 lg:p-16 flex-1 flex flex-col justify-center">
            <span className="text-pcd-yellow font-bold uppercase tracking-widest text-xs mb-2 block font-space">
              1-on-1 Spiritual & Career Modeling
            </span>
            <h2 className="text-3xl font-extrabold text-white mb-6 font-space uppercase">
              Our Mentorship Framework
            </h2>
            <p className="text-white/75 leading-relaxed mb-6 font-light">
              Mentorship is not an afterthought at PCD; it is the vital bridge where dynamic teachings translate into real-world application. Every participant is paired directly with a mentor who aligns with their sector or professional goals.
            </p>
            <p className="text-white leading-relaxed mb-4 font-bold font-space uppercase tracking-wide">
              Who are our Mentors?
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-white/80 font-light">
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5 text-pcd-yellow" />
                <span>Global Corporate Executives</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5 text-pcd-yellow" />
                <span>Mature Theological Scholars</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5 text-pcd-yellow" />
                <span>Experienced Tech Pioneers</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5 text-pcd-yellow" />
                <span>Impact-Driven Entrepreneurs</span>
              </div>
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-pcd-purple-dark to-pcd-purple text-white p-8 lg:p-16 flex-1 flex flex-col justify-center relative overflow-hidden border-l border-pcd-purple-light/20">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(253,215,0,0.1),transparent_50%)]" />
            <h3 className="text-2xl font-bold mb-4 relative z-10 font-space uppercase">Why Mentorship Matters</h3>
            <blockquote className="border-l-4 border-pcd-yellow pl-4 italic text-white/85 text-base leading-relaxed relative z-10">
              "Having a guide who has already walked the corporate line, maintaining their spiritual devotion and ethical anchors, gave me the courage to make tough strategic alignments. My mentor was my greatest anchor."
            </blockquote>
            <p className="mt-4 font-bold text-pcd-yellow text-sm relative z-10 font-space uppercase tracking-widest">— PCD Participant (Investment Analyst, London)</p>
          </div>
        </div>
      </section>

      {/* 5. How to Apply */}
      <section className="py-20 bg-pcd-purple-dark border-t border-pcd-purple-light/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-space uppercase">
              How to Apply
            </h2>
            <div className="w-16 h-1 bg-gradient-gold mx-auto mt-4" />
            <p className="text-white/70 mt-4 max-w-md mx-auto font-light">
              Ready to embark on a guided journey to align your faith and career? Join "The Blueprint Series" in three simple steps.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step, idx) => (
              <div 
                key={idx} 
                className="bg-pcd-purple/30 rounded-none p-8 border border-pcd-purple-light/20 shadow-lg relative overflow-hidden group hover:border-pcd-yellow/30 hover:shadow-xl transition-all duration-300 card-glow"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-pcd-purple/[0.02] rounded-bl-full flex items-center justify-center font-bold text-pcd-yellow/5 text-4xl group-hover:text-pcd-yellow/10 transition-colors font-space">
                  {step.number}
                </div>
                <div className="w-12 h-12 rounded-none bg-pcd-purple-dark border border-pcd-purple-light flex items-center justify-center mb-6 text-pcd-yellow">
                  {step.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-3 font-space uppercase group-hover:text-pcd-yellow transition-colors">
                  Step {step.number}: {step.title}
                </h3>
                <p className="text-white/60 text-sm leading-relaxed font-light">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Full-Width CTA Banner */}
      <section className="relative bg-gradient-to-br from-pcd-purple-dark to-pcd-purple text-white py-20 lg:py-24 text-center overflow-hidden border-t border-pcd-purple-light/20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(253,215,0,0.1),transparent_60%)]" />
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-6 font-space uppercase">
            Ready to Discover Your Purpose?
          </h2>
          <p className="text-lg sm:text-xl text-white/80 max-w-2xl mx-auto mb-8 font-light">
            Take the first bold step. Start "The Blueprint Series" for Purposeful Career Definition and lead with intent. Catch up on the series via our Spotify and YouTube channels.
          </p>
          <div className="flex justify-center">
            <Link 
              href="/contact" 
              className="bg-pcd-yellow text-pcd-purple font-space font-bold uppercase tracking-wider text-xs py-4 px-10 rounded-none hover:bg-pcd-yellow-hover hover:scale-[1.02] active:scale-[0.98] transition-all shadow-xl flex items-center space-x-2 border border-pcd-yellow/20"
            >
              <span>Apply Now</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
