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
      description: "A highly selective 10-week intensive cohort, held virtually with interactive weekend sessions, designed to fit into busy study or work schedules."
    },
  ];

  const formats = [
    {
      title: "1. Teachings",
      description: "Live interactive lectures combining core biblical theology with practical marketplace strategy, CV styling, interview preparation, and leadership development."
    },
    {
      title: "2. Group Discussions",
      description: "Breakout cohort circles led by facilitators to discuss practical application, debate case studies, and cultivate lifelong, values-driven peer friendships."
    },
    {
      title: "3. Mentorship Tracks",
      description: "1-on-1 direct coaching pairing you with seasoned Christian professionals in your chosen sector to model career trajectory and spiritual integrity."
    }
  ];

  const steps = [
    {
      number: "01",
      icon: <BookOpen className="w-6 h-6 text-pcd-purple" />,
      title: "Submit Application",
      description: "Fill out the contact application form detailing your background, current career path, and spiritual journey."
    },
    {
      number: "02",
      icon: <UserCheck className="w-6 h-6 text-pcd-purple" />,
      title: "Get Interviewed & Accepted",
      description: "Undergo a brief interview with our coordinators to assess alignment and expectations for the upcoming cohort."
    },
    {
      number: "03",
      icon: <GraduationCap className="w-6 h-6 text-pcd-purple" />,
      title: "Begin Your Journey",
      description: "Join your assigned cohort, meet your dedicated mentor, and begin the transformation of a lifetime."
    }
  ];

  return (
    <div className="bg-pcd-cream dark:bg-neutral-950 min-h-screen text-gray-800 dark:text-neutral-105 transition-colors duration-300">
      
      {/* 1. Page Hero */}
      <section className="relative bg-pcd-purple text-white overflow-hidden py-24 lg:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(106,5,148,0.4),transparent_50%)]" />
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-pcd-purple-light/20 rounded-full blur-3xl pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="inline-block bg-pcd-yellow/10 border border-pcd-yellow/30 text-pcd-yellow px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase mb-6 animate-pulse">
            Equipping Next-Gen Leaders
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white mb-6">
            The PCD <span className="text-pcd-yellow">Programme</span>
          </h1>
          <p className="max-w-3xl mx-auto text-lg sm:text-xl text-gray-200 leading-relaxed font-light">
            An immersive, faith-driven experience designed to integrate your spiritual identity with world-class, strategic career development. We walk with you to uncover why you exist, map out your career path, and release you as a stellar steward in your field.
          </p>
        </div>
      </section>

      {/* 2. Programme Overview */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-pcd-purple dark:text-pcd-yellow mb-4">
            Programme Overview
          </h2>
          <div className="w-16 h-1.5 bg-pcd-yellow mx-auto rounded-full" />
          <p className="mt-4 text-lg text-gray-600 dark:text-neutral-300 max-w-2xl mx-auto">
            A comprehensive overview of how the programme is structured, who it serves, and what you will experience.
          </p>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {overviewCards.map((card, idx) => (
            <div 
              key={idx} 
              className="bg-white dark:bg-neutral-900 rounded-2xl p-8 border border-gray-100 dark:border-neutral-800 shadow-xl hover:translate-y-[-4px] transition-all duration-300 flex flex-col md:flex-row items-start gap-6"
            >
              <div className="p-4 rounded-xl bg-pcd-purple flex-shrink-0">
                {card.icon}
              </div>
              <div>
                <h3 className="text-2xl font-bold text-pcd-purple dark:text-pcd-yellow mb-3">{card.title}</h3>
                <p className="text-gray-600 dark:text-neutral-300 leading-relaxed">{card.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Three Formats Header */}
        <div className="bg-white dark:bg-neutral-900 rounded-3xl p-8 lg:p-12 shadow-2xl border border-gray-100 dark:border-neutral-800 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-pcd-yellow/10 rounded-full blur-2xl pointer-events-none" />
          
          <h3 className="text-2xl lg:text-3xl font-extrabold text-pcd-purple dark:text-neutral-100 text-center mb-10">
            Three Powerful Formats of Engagement
          </h3>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 relative z-10">
            {formats.map((format, idx) => (
              <div 
                key={idx} 
                className="bg-pcd-cream/50 dark:bg-neutral-950/40 rounded-2xl p-6 border border-pcd-purple/5 dark:border-neutral-800 hover:bg-pcd-purple/5 dark:hover:bg-neutral-900/60 transition-all duration-300"
              >
                <h4 className="text-xl font-bold text-pcd-purple dark:text-pcd-yellow mb-3 border-b-2 border-pcd-yellow pb-2 inline-block">
                  {format.title}
                </h4>
                <p className="text-gray-600 dark:text-neutral-300 text-sm leading-relaxed mt-2">
                  {format.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Curriculum Modules */}
      <section className="bg-pcd-purple-dark text-white py-20 relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(253,215,0,0.05),transparent_40%)]" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <span className="text-pcd-yellow font-bold uppercase tracking-widest text-sm">Rigorous & Spiritually Rich</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold mt-2 text-white">Curriculum Modules</h2>
            <div className="w-16 h-1 bg-pcd-yellow mx-auto mt-4 rounded-full" />
            <p className="text-gray-300 mt-4 max-w-2xl mx-auto">
              Our 4 key structural themes are designed to build a solid theological foundation and practical framework for marketplace excellence.
            </p>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {modules.map((mod) => (
              <div 
                key={mod._id} 
                className="bg-pcd-purple/40 backdrop-blur-md rounded-2xl p-8 border border-white/10 hover:border-pcd-yellow/50 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-10 h-10 rounded-full bg-pcd-yellow flex items-center justify-center text-pcd-purple font-bold">
                      <Compass className="w-5 h-5" />
                    </div>
                    <h3 className="text-2xl font-bold text-white">{mod.title}</h3>
                  </div>
                  
                  <p className="text-gray-300 leading-relaxed text-sm mb-6">
                    {mod.description}
                  </p>

                  <div className="border-t border-white/10 pt-6">
                    <h4 className="text-pcd-yellow font-semibold text-xs tracking-wider uppercase mb-3">
                      What you will gain:
                    </h4>
                    <ul className="space-y-2.5">
                      {mod.outcomes.map((outcome, idx) => (
                        <li key={idx} className="flex items-start text-sm text-gray-200">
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
        <div className="bg-white dark:bg-neutral-900 rounded-3xl overflow-hidden shadow-2xl border border-gray-100 dark:border-neutral-800 flex flex-col lg:flex-row">
          <div className="p-8 lg:p-16 flex-1 flex flex-col justify-center">
            <span className="text-pcd-purple dark:text-pcd-yellow font-bold uppercase tracking-wider text-xs mb-2 block">
              1-on-1 Spiritual & Career Modeling
            </span>
            <h2 className="text-3xl font-extrabold text-pcd-purple dark:text-neutral-100 mb-6">
              Our Mentorship Framework
            </h2>
            <p className="text-gray-600 dark:text-neutral-300 leading-relaxed mb-6">
              Mentorship is not an afterthought at PCD; it is the vital bridge where dynamic teachings translate into real-world application. Every participant is paired directly with a mentor who aligns with their sector or professional goals.
            </p>
            <p className="text-gray-600 dark:text-neutral-200 leading-relaxed mb-6 font-semibold">
              Who are our Mentors?
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-gray-700 dark:text-neutral-300">
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5 text-pcd-purple dark:text-pcd-yellow" />
                <span>Global Corporate Executives</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5 text-pcd-purple dark:text-pcd-yellow" />
                <span>Mature Theological Scholars</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5 text-pcd-purple dark:text-pcd-yellow" />
                <span>Experienced Tech Pioneers</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5 text-pcd-purple dark:text-pcd-yellow" />
                <span>Impact-Driven Entrepreneurs</span>
              </div>
            </div>
          </div>
          
          <div className="bg-pcd-purple text-white p-8 lg:p-16 flex-1 flex flex-col justify-center relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(253,215,0,0.1),transparent_50%)]" />
            <h3 className="text-2xl font-bold mb-4 relative z-10">Why Mentorship Matters</h3>
            <blockquote className="border-l-4 border-pcd-yellow pl-4 italic text-gray-200 text-base leading-relaxed relative z-10">
              "Having a guide who has already walked the corporate line, maintaining their spiritual devotion and ethical anchors, gave me the courage to make tough strategic alignments. My mentor was my greatest anchor."
            </blockquote>
            <p className="mt-4 font-bold text-pcd-yellow text-sm relative z-10">— PCD Alumni (Investment Analyst, London)</p>
          </div>
        </div>
      </section>

      {/* 5. How to Apply */}
      <section className="py-20 bg-gray-50 dark:bg-neutral-900/10 border-t border-gray-100 dark:border-neutral-850">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-pcd-purple dark:text-pcd-yellow">
              How to Apply
            </h2>
            <div className="w-16 h-1 bg-pcd-yellow mx-auto mt-4 rounded-full" />
            <p className="text-gray-600 dark:text-neutral-300 mt-4 max-w-md mx-auto">
              Ready to embark on a guided journey to align your faith and career? Join the next cohort in three simple steps.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step, idx) => (
              <div 
                key={idx} 
                className="bg-white dark:bg-neutral-900 rounded-2xl p-8 border border-gray-100 dark:border-neutral-800 shadow-lg relative overflow-hidden group hover:shadow-xl transition-all duration-300"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-pcd-purple/[0.02] rounded-bl-full flex items-center justify-center font-bold text-pcd-purple/5 text-4xl group-hover:text-pcd-purple/10 transition-colors">
                  {step.number}
                </div>
                <div className="w-12 h-12 rounded-full bg-pcd-purple/5 dark:bg-neutral-800 flex items-center justify-center mb-6">
                  {step.icon}
                </div>
                <h3 className="text-xl font-bold text-pcd-purple dark:text-neutral-100 mb-3">
                  Step {step.number}: {step.title}
                </h3>
                <p className="text-gray-600 dark:text-neutral-300 text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Full-Width CTA Banner */}
      <section className="relative bg-pcd-purple text-white py-20 lg:py-24 text-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(253,215,0,0.1),transparent_60%)]" />
        <div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(to_right,rgba(71,0,103,0.8),rgba(45,0,65,0.9))]" />
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-6">
            Ready to Discover Your Purpose?
          </h2>
          <p className="text-lg sm:text-xl text-gray-200 max-w-2xl mx-auto mb-8 font-light">
            Take the first bold step. Apply to join our upcoming cohort of Purposeful Career Development and start leading with intent.
          </p>
          <div className="flex justify-center">
            <Link 
              href="/contact" 
              className="bg-pcd-yellow text-pcd-purple font-bold text-lg py-4 px-10 rounded-full hover:bg-pcd-yellow-hover transition-all duration-300 transform hover:scale-105 shadow-xl flex items-center space-x-2"
            >
              <span>Apply Now</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
