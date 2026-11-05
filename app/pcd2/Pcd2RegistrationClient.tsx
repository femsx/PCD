"use client";

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { 
  Sparkles, 
  Calendar, 
  GraduationCap, 
  Lock, 
  Send, 
  CheckCircle, 
  Clock, 
  Users, 
  ArrowDown,
  ArrowRight,
  Image as ImageIcon,
  AlertTriangle
} from 'lucide-react';
import { PcdEventConfig } from '@/sanity/lib/client';

interface Pcd2RegistrationClientProps {
  config: PcdEventConfig;
}

export default function Pcd2RegistrationClient({ config }: Pcd2RegistrationClientProps) {
  const formRef = useRef<HTMLDivElement>(null);

  // Phase 1 Registration Form State
  const [schoolName, setSchoolName] = useState('');
  const [schoolAddress, setSchoolAddress] = useState('');
  const [coordinatorName, setCoordinatorName] = useState('');
  const [coordinatorEmail, setCoordinatorEmail] = useState('');
  const [coordinatorPhone, setCoordinatorPhone] = useState('');
  const [numberOfStudents, setNumberOfStudents] = useState('');
  const [supervisorOption, setSupervisorOption] = useState('school_supervisor');
  const [specialRequirements, setSpecialRequirements] = useState('');

  // Form submission status states
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  // Client-side deadline calculation to avoid hydration mismatch
  const [isDeadlinePassed, setIsDeadlinePassed] = useState(false);

  useEffect(() => {
    if (config.registrationDeadline) {
      const deadlineDate = new Date(config.registrationDeadline);
      setIsDeadlinePassed(new Date() > deadlineDate);
    }
  }, [config.registrationDeadline]);

  const scrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  // Human-readable deadline derived from Sanity (fixed timezone avoids hydration mismatches)
  const deadlineLabel = config.registrationDeadline
    ? new Intl.DateTimeFormat('en-GB', {
        dateStyle: 'full',
        timeStyle: 'short',
        timeZone: 'Africa/Lagos',
      }).format(new Date(config.registrationDeadline))
    : null;

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isDeadlinePassed || config.phase1Status === 'locked') return;
    
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          schoolName,
          schoolAddress,
          coordinatorName,
          coordinatorEmail,
          coordinatorPhone,
          numberOfStudents: parseInt(numberOfStudents, 10),
          supervisorOption,
          specialRequirements,
          cohort: 'Phase 1: Secondary Students',
        }),
      });

      if (response.ok) {
        setSubmitStatus('success');
        // Reset fields
        setSchoolName('');
        setSchoolAddress('');
        setCoordinatorName('');
        setCoordinatorEmail('');
        setCoordinatorPhone('');
        setNumberOfStudents('');
        setSupervisorOption('school_supervisor');
        setSpecialRequirements('');
      } else {
        setSubmitStatus('error');
      }
    } catch (err) {
      console.error('Registration failed:', err);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Determine flashback recap items (fall back to defaults if empty)
  const moments = config.flashbackImages && config.flashbackImages.length > 0 
    ? config.flashbackImages 
    : [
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
      ];

  return (
    <div className="bg-pcd-purple-dark min-h-screen text-white transition-colors duration-300 pb-16 md:pb-24">
      {/* 1. Hero Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center bg-gradient-to-br from-pcd-purple-dark via-pcd-purple to-pcd-purple-light text-white px-4 py-20 bg-section-glow border-b border-pcd-purple-light/25">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:30px_30px]" />
        
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-pcd-yellow/5 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-pcd-purple-light/10 blur-[120px] pointer-events-none" />

        <div className="relative max-w-4xl mx-auto text-center z-10">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-none text-[10px] font-space font-semibold tracking-widest uppercase bg-pcd-yellow/10 text-pcd-yellow border border-pcd-yellow/20 mb-8 animate-pulse">
            <Sparkles size={12} /> Next Level Equipped
          </span>
          
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mb-6 leading-[1.15] font-space uppercase">
            {config.title || 'PCD 2.0: Built On Purpose'}
          </h1>
          
          <p className="text-lg sm:text-xl text-white/80 max-w-2xl mx-auto mb-10 leading-relaxed font-light">
            An intentionally designed, faith-first equipping experience launching soon in two dynamic phases. Align your life and walk firmly in your God-given assignment.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
            <button 
              onClick={scrollToForm}
              disabled={config.phase1Status === 'locked' || isDeadlinePassed}
              className="w-full sm:w-auto px-8 py-4 bg-pcd-yellow text-pcd-purple font-space font-bold uppercase tracking-wider text-xs rounded-none shadow-lg hover:bg-pcd-yellow-hover hover:scale-[1.02] active:scale-[0.98] transition-all text-center border border-pcd-yellow/20 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
            >
              {isDeadlinePassed ? (
                <>Registration Closed <Lock size={14} /></>
              ) : config.phase1Status === 'locked' ? (
                <>Registration Locked <Lock size={14} /></>
              ) : (
                <>Register for Phase 1 <ArrowDown size={14} /></>
              )}
            </button>
            <a 
              href="#phases" 
              className="w-full sm:w-auto px-8 py-4 bg-transparent text-white font-space font-bold uppercase tracking-wider text-xs rounded-none border border-white/20 hover:bg-white/10 hover:scale-[1.02] active:scale-[0.98] transition-all text-center"
            >
              Explore Phases
            </a>
          </div>
        </div>
      </section>

      {/* Target Stats Section */}
      <section className="relative -mt-12 max-w-5xl mx-auto px-4 z-20">
        <div className="grid grid-cols-1 md:grid-cols-3 bg-pcd-purple/90 backdrop-blur-md border border-pcd-purple-light/25 shadow-2xl divide-y md:divide-y-0 md:divide-x divide-pcd-purple-light/20 py-8 text-center card-glow">
          <div className="p-6">
            <p className="text-4xl sm:text-5xl font-extrabold text-pcd-yellow font-space uppercase tracking-tight mb-2">
              2,000+
            </p>
            <p className="text-xs font-space font-bold uppercase tracking-widest text-white/80">
              Students Expected
            </p>
            <p className="text-[10px] text-white/40 mt-1 font-light">Secondary School Cohort</p>
          </div>

          <div className="p-6">
            <p className="text-4xl sm:text-5xl font-extrabold text-pcd-yellow font-space uppercase tracking-tight mb-2">
              1
            </p>
            <p className="text-xs font-space font-bold uppercase tracking-widest text-white/80">
              Central Location
            </p>
            <p className="text-[10px] text-white/40 mt-1 font-light">Global Gathering</p>
          </div>

          <div className="p-6">
            <p className="text-4xl sm:text-5xl font-extrabold text-pcd-yellow font-space uppercase tracking-tight mb-2">
              1
            </p>
            <p className="text-xs font-space font-bold uppercase tracking-widest text-white/80">
              Unified Message
            </p>
            <p className="text-[10px] text-pcd-yellow/60 mt-1 font-space font-bold uppercase tracking-widest">Purpose</p>
          </div>
        </div>
      </section>

      {/* 2. Dual Phases Section */}
      <section id="phases" className="py-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold text-pcd-yellow font-space uppercase tracking-widest mb-3">Our Roadmap</h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4 font-space uppercase">
            Two Strategic Phases
          </p>
          <div className="w-16 h-0.5 bg-gradient-gold mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          
          {/* Phase 1 Card */}
          <div className={`bg-pcd-purple/35 border-2 p-8 sm:p-10 flex flex-col justify-between transition-all duration-300 card-glow relative ${
            config.phase1Status === 'active' && !isDeadlinePassed ? 'border-pcd-yellow/45 hover:border-pcd-yellow/80' : 'border-pcd-purple-light/20 opacity-75'
          }`}>
            <div className={`absolute top-4 right-4 text-[9px] font-space font-bold uppercase tracking-widest px-3 py-1 border ${
              isDeadlinePassed 
                ? 'bg-red-500/15 text-red-400 border-red-500/30'
                : config.phase1Status === 'active' 
                  ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30' 
                  : 'bg-white/10 text-white/50 border-white/10'
            }`}>
              {isDeadlinePassed ? 'Registration Closed' : config.phase1Status === 'active' ? 'Registration Open' : 'Coming Soon'}
            </div>

            <div>
              {/* Flyer Container */}
              <div className="w-full aspect-[16/10] mb-6 bg-pcd-purple-dark/80 border border-dashed border-pcd-purple-light/40 flex flex-col items-center justify-center text-center relative group overflow-hidden">
                {config.eventFlyerUrl ? (
                  <Image 
                    src={config.eventFlyerUrl} 
                    alt="Phase 1 Event Flyer" 
                    fill
                    unoptimized
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover group-hover:scale-[1.02] transition-transform duration-500"
                  />
                ) : (
                  <>
                    <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff01_1px,transparent_1px),linear-gradient(to_bottom,#ffffff01_1px,transparent_1px)] bg-[size:16px_16px]" />
                    <span className="text-[10px] font-space font-bold uppercase tracking-wider text-white/50">Phase 1 Flyer Placeholder</span>
                    <span className="text-[9px] text-white/30 mt-1 font-light">Upload via Sanity / local image</span>
                  </>
                )}
              </div>

              <div className={`w-14 h-14 bg-pcd-purple-dark border text-pcd-yellow flex items-center justify-center mb-6 rounded-none ${
                config.phase1Status === 'active' && !isDeadlinePassed ? 'border-pcd-purple-light' : 'border-pcd-purple-light/20 text-pcd-yellow/40'
              }`}>
                <GraduationCap size={28} />
              </div>

              <h3 className={`text-2xl font-bold font-space uppercase tracking-wide mb-2 ${
                config.phase1Status === 'active' && !isDeadlinePassed ? 'text-white' : 'text-white/60'
              }`}>
                Phase 1: Secondary Students
              </h3>
              
              <p className="text-pcd-yellow font-space text-xs tracking-wider uppercase mb-6 flex items-center gap-1.5 font-bold">
                <Calendar size={13} /> September 2027
              </p>
              
              <p className={`text-sm sm:text-base leading-relaxed mb-8 font-light ${
                config.phase1Status === 'active' && !isDeadlinePassed ? 'text-white/75' : 'text-white/50'
              }`}>
                Tailored specifically for teenagers and secondary school students. Designed to ground early minds in scriptural identity, personal integrity, and structured focus before the pressures of university and early career choices emerge.
              </p>
            </div>

            <button 
              onClick={scrollToForm}
              disabled={config.phase1Status === 'locked' || isDeadlinePassed}
              className={`w-full py-4 font-space font-bold uppercase tracking-wider text-xs rounded-none transition-all flex items-center justify-center gap-2 ${
                config.phase1Status === 'active' && !isDeadlinePassed
                  ? 'bg-pcd-yellow text-pcd-purple hover:bg-pcd-yellow-hover'
                  : 'bg-pcd-purple-dark border border-pcd-purple-light/30 text-white/40 cursor-not-allowed'
              }`}
            >
              {isDeadlinePassed ? (
                <>Closed <Lock size={12} /></>
              ) : config.phase1Status === 'active' ? (
                <>Apply / Register Now <ArrowRight size={14} /></>
              ) : (
                <>Locked <Lock size={12} /></>
              )}
            </button>
          </div>

          {/* Phase 2 Card */}
          <div className={`bg-pcd-purple/20 border p-8 sm:p-10 flex flex-col justify-between transition-all duration-300 relative ${
            config.phase2Status === 'active' ? 'border-pcd-yellow/30 opacity-100 card-glow' : 'border-pcd-purple-light/25 opacity-75'
          }`}>
            <div className={`absolute top-4 right-4 text-[9px] font-space font-bold uppercase tracking-widest px-3 py-1 border ${
              config.phase2Status === 'active' 
                ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30' 
                : 'bg-white/10 text-white/60 border border-white/10'
            }`}>
              {config.phase2Status === 'active' ? 'Registration Open' : 'Coming Soon'}
            </div>

            <div>
              {/* Flyer Container */}
              <div className="w-full aspect-[16/10] mb-6 bg-pcd-purple-dark/40 border border-dashed border-pcd-purple-light/25 flex flex-col items-center justify-center text-center relative group overflow-hidden">
                {config.phase2FlyerUrl ? (
                  <Image
                    src={config.phase2FlyerUrl}
                    alt="Phase 2 Event Flyer"
                    fill
                    unoptimized
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover group-hover:scale-[1.02] transition-transform duration-500"
                  />
                ) : (
                  <>
                    <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff01_1px,transparent_1px),linear-gradient(to_bottom,#ffffff01_1px,transparent_1px)] bg-[size:16px_16px]" />
                    <span className="text-[10px] font-space font-bold uppercase tracking-wider text-white/40">Phase 2 Flyer Coming Soon</span>
                  </>
                )}
              </div>

              <div className={`w-14 h-14 bg-pcd-purple-dark border flex items-center justify-center mb-6 rounded-none ${
                config.phase2Status === 'active' ? 'border-pcd-purple-light text-pcd-yellow' : 'border-pcd-purple-light/35 text-white/50'
              }`}>
                <Users size={28} />
              </div>
              
              <h3 className={`text-2xl font-bold font-space uppercase tracking-wide mb-2 ${
                config.phase2Status === 'active' ? 'text-white' : 'text-white/60'
              }`}>
                Phase 2: Youth & Young Adults
              </h3>
              
              <p className="text-white/40 font-space text-xs tracking-wider uppercase mb-6 flex items-center gap-1.5">
                {config.phase2Status === 'active' ? <Calendar size={13} /> : <Lock size={13} />}
                {config.phase2Status === 'active' ? 'Registration Live' : 'Release Details Soon'}
              </p>
              
              <p className={`text-sm sm:text-base leading-relaxed mb-8 font-light ${
                config.phase2Status === 'active' ? 'text-white/75' : 'text-white/50'
              }`}>
                Our flagship program tailored for university undergraduates, job seekers, and early career professionals. Focuses heavily on marketplace placement, deep technical competency, high-level mentorship, and global network alignment.
              </p>
            </div>

            {config.phase2Status === 'active' ? (
              <Link
                href="/contact"
                className="w-full py-4 font-space font-bold uppercase tracking-wider text-xs rounded-none transition-all flex items-center justify-center gap-2 bg-pcd-yellow text-pcd-purple hover:bg-pcd-yellow-hover"
              >
                Register Interest <ArrowRight size={14} />
              </Link>
            ) : (
              <button
                disabled
                className="w-full py-4 font-space font-bold uppercase tracking-wider text-xs rounded-none transition-all flex items-center justify-center gap-2 bg-pcd-purple-dark border border-pcd-purple-light/30 text-white/40 cursor-not-allowed"
              >
                Locked <Lock size={12} />
              </button>
            )}
          </div>

        </div>
      </section>

      {/* 2.5 PCD 1.0 Highlights Preview Section */}
      <section className="py-20 bg-pcd-purple/10 border-t border-pcd-purple-light/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <span className="text-xs font-bold text-pcd-yellow font-space uppercase tracking-widest mb-3 block">Flashback</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-space uppercase">
                Moments from PCD 1.0
              </h2>
              <p className="text-white/60 text-sm mt-2 font-light max-w-xl">
                Take a look at how we equipped young people during our first edition. Explore our full gallery to see more shared memories.
              </p>
            </div>
            <Link 
              href="/gallery" 
              className="inline-flex items-center gap-2 text-pcd-yellow font-space uppercase text-xs tracking-wider font-bold hover:text-pcd-yellow-hover transition-colors group shrink-0"
            >
              View Full Gallery <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {moments.map((moment) => (
              <div 
                key={moment._id}
                className="group bg-pcd-purple/30 rounded-none overflow-hidden border border-pcd-purple-light/20 shadow-sm hover:border-pcd-yellow/30 hover:shadow-xl transition-all duration-300 flex flex-col card-glow"
              >
                {/* Image Frame */}
                <div className="relative aspect-[4/3] w-full bg-pcd-purple-dark overflow-hidden border-b border-pcd-purple-light/20">
                  {moment.imageUrl ? (
                    <Image 
                      src={moment.imageUrl} 
                      alt={moment.title} 
                      fill
                      unoptimized
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover group-hover:scale-[1.02] transition-transform duration-500"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center text-white/20">
                      <ImageIcon size={40} className="stroke-[1.5]" />
                    </div>
                  )}
                  <span className="absolute top-4 left-4 bg-pcd-purple-dark/80 text-pcd-yellow font-space font-bold text-[9px] tracking-wider uppercase px-2.5 py-1 border border-pcd-yellow/20 z-10">
                    PCD 1.0 Recap
                  </span>
                </div>

                {/* Content */}
                <div className="p-6 flex-grow flex flex-col justify-between">
                  <div>
                    <h4 className="font-bold font-space text-base text-white uppercase mb-2 group-hover:text-pcd-yellow transition-colors">
                      {moment.title}
                    </h4>
                    <p className="text-white/60 text-xs font-light leading-relaxed">
                      {moment.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Registration Form Section */}
      <section ref={formRef} className="py-16 bg-pcd-purple/15 border-t border-pcd-purple-light/10">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="bg-pcd-purple/40 rounded-none p-8 sm:p-12 border border-pcd-purple-light/30 shadow-2xl card-glow">
            
            {isDeadlinePassed ? (
              /* Deadline Passed State */
              <div className="text-center py-10 animate-fadeIn">
                <div className="w-16 h-16 bg-red-500/10 text-red-400 border border-red-500/20 flex items-center justify-center mx-auto mb-6 rounded-none">
                  <AlertTriangle size={32} />
                </div>
                <h3 className="text-2xl font-bold font-space uppercase tracking-wide text-white mb-3">Registration Closed</h3>
                <p className="text-sm text-white/70 leading-relaxed max-w-md mx-auto font-light mb-6">
                  The deadline for the Phase 1 Secondary School cohort has passed. Keep an eye on our announcements and upcoming phases for future opportunities.
                </p>
                <Link 
                  href="/"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-transparent text-white font-space font-bold uppercase tracking-wider text-xs border border-white/20 hover:bg-white/10 transition-colors"
                >
                  Return Home
                </Link>
              </div>
            ) : config.phase1Status === 'locked' ? (
              /* Phase 1 Locked State */
              <div className="text-center py-10 animate-fadeIn">
                <div className="w-16 h-16 bg-pcd-purple-dark border border-pcd-purple-light/35 text-white/40 flex items-center justify-center mx-auto mb-6 rounded-none">
                  <Lock size={32} />
                </div>
                <h3 className="text-2xl font-bold font-space uppercase tracking-wide text-white/60 mb-3">Registration Closed</h3>
                <p className="text-sm text-white/50 leading-relaxed max-w-md mx-auto font-light mb-6">
                  Registration for the Secondary School cohort is not open yet. Check back soon for launch details.
                </p>
              </div>
            ) : (
              /* Form input fields */
              <>
                <div className="text-center mb-10">
                  <span className="text-xs font-bold text-pcd-yellow font-space uppercase tracking-widest mb-2 block">Registration Form</span>
                  <h2 className="text-3xl font-extrabold text-white font-space uppercase tracking-tight">Phase 1 Application</h2>
                  <p className="text-white/60 text-xs sm:text-sm mt-2 font-light">
                    Please complete the details below to reserve your space for the September 2027 secondary school cohort.{deadlineLabel ? ` Registrations close on ${deadlineLabel}.` : ''}
                  </p>
                </div>

                {submitStatus === 'success' ? (
                  <div className="bg-emerald-950/80 border border-emerald-500/35 text-white rounded-none p-6 sm:p-8 text-center animate-fadeIn">
                    <div className="w-16 h-16 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center mx-auto mb-6 rounded-none">
                      <CheckCircle size={32} />
                    </div>
                    <h3 className="text-xl font-bold font-space uppercase tracking-wide text-white mb-3">Registration Submitted!</h3>
                    <p className="text-sm text-white/85 leading-relaxed max-w-md mx-auto font-light">
                      Thank you for submitting your school's reservation for PCD 2.0: Built On Purpose. Our admissions team will review your details and contact you at the coordinator email or phone number provided.
                    </p>
                    <button 
                      onClick={() => setSubmitStatus('idle')}
                      className="mt-8 px-6 py-2.5 bg-pcd-yellow text-pcd-purple font-space font-bold uppercase tracking-wider text-[11px] rounded-none hover:bg-pcd-yellow-hover transition-colors"
                    >
                      Register Another School
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleRegister} className="space-y-6">
                    
                    {submitStatus === 'error' && (
                      <div className="bg-red-950/60 border border-red-500/30 text-red-200 text-xs p-4 rounded-none mb-6">
                        An error occurred while submitting your application. Please try again or contact support.
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="schoolName" className="block text-[11px] font-bold text-white/80 mb-2 font-space uppercase tracking-wider">
                          School Name *
                        </label>
                        <input
                          type="text"
                          id="schoolName"
                          required
                          value={schoolName}
                          onChange={(e) => setSchoolName(e.target.value)}
                          placeholder="e.g. Kings College, Lagos"
                          className="w-full px-4 py-3 rounded-none border border-pcd-purple-light/30 bg-pcd-purple-dark text-white focus:outline-none focus:border-pcd-yellow focus:ring-1 focus:ring-pcd-yellow transition-all text-sm font-light"
                        />
                      </div>

                      <div>
                        <label htmlFor="schoolAddress" className="block text-[11px] font-bold text-white/80 mb-2 font-space uppercase tracking-wider">
                          School Address / Location *
                        </label>
                        <input
                          type="text"
                          id="schoolAddress"
                          required
                          value={schoolAddress}
                          onChange={(e) => setSchoolAddress(e.target.value)}
                          placeholder="e.g. 3 Adeola Odeku St, Victoria Island"
                          className="w-full px-4 py-3 rounded-none border border-pcd-purple-light/30 bg-pcd-purple-dark text-white focus:outline-none focus:border-pcd-yellow focus:ring-1 focus:ring-pcd-yellow transition-all text-sm font-light"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="coordinatorName" className="block text-[11px] font-bold text-white/80 mb-2 font-space uppercase tracking-wider">
                          Coordinator / Contact Name *
                        </label>
                        <input
                          type="text"
                          id="coordinatorName"
                          required
                          value={coordinatorName}
                          onChange={(e) => setCoordinatorName(e.target.value)}
                          placeholder="e.g. Mr. Samuel Adebayo"
                          className="w-full px-4 py-3 rounded-none border border-pcd-purple-light/30 bg-pcd-purple-dark text-white focus:outline-none focus:border-pcd-yellow focus:ring-1 focus:ring-pcd-yellow transition-all text-sm font-light"
                        />
                      </div>

                      <div>
                        <label htmlFor="coordinatorEmail" className="block text-[11px] font-bold text-white/80 mb-2 font-space uppercase tracking-wider">
                          Coordinator Email Address *
                        </label>
                        <input
                          type="email"
                          id="coordinatorEmail"
                          required
                          value={coordinatorEmail}
                          onChange={(e) => setCoordinatorEmail(e.target.value)}
                          placeholder="coordinator@example.com"
                          className="w-full px-4 py-3 rounded-none border border-pcd-purple-light/30 bg-pcd-purple-dark text-white focus:outline-none focus:border-pcd-yellow focus:ring-1 focus:ring-pcd-yellow transition-all text-sm font-light"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="coordinatorPhone" className="block text-[11px] font-bold text-white/80 mb-2 font-space uppercase tracking-wider">
                          Coordinator Phone Number *
                        </label>
                        <input
                          type="tel"
                          id="coordinatorPhone"
                          required
                          value={coordinatorPhone}
                          onChange={(e) => setCoordinatorPhone(e.target.value)}
                          placeholder="e.g. +234 803 123 4567"
                          className="w-full px-4 py-3 rounded-none border border-pcd-purple-light/30 bg-pcd-purple-dark text-white focus:outline-none focus:border-pcd-yellow focus:ring-1 focus:ring-pcd-yellow transition-all text-sm font-light"
                        />
                      </div>

                      <div>
                        <label htmlFor="numberOfStudents" className="block text-[11px] font-bold text-white/80 mb-2 font-space uppercase tracking-wider">
                          Number of Students (Prefects) *
                        </label>
                        <input
                          type="number"
                          id="numberOfStudents"
                          required
                          min="1"
                          value={numberOfStudents}
                          onChange={(e) => setNumberOfStudents(e.target.value)}
                          placeholder="e.g. 15"
                          className="w-full px-4 py-3 rounded-none border border-pcd-purple-light/30 bg-pcd-purple-dark text-white focus:outline-none focus:border-pcd-yellow focus:ring-1 focus:ring-pcd-yellow transition-all text-sm font-light"
                        />
                      </div>
                    </div>

                    <div>
                      <span className="block text-[11px] font-bold text-white/80 mb-3 font-space uppercase tracking-wider">
                        Supervisor Arrangement *
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <label className={`flex items-start gap-3 p-4 border cursor-pointer transition-all ${
                          supervisorOption === 'school_supervisor' 
                            ? 'border-pcd-yellow bg-pcd-purple-dark/80 text-white' 
                            : 'border-pcd-purple-light/20 bg-pcd-purple-dark/40 text-white/60 hover:border-pcd-purple-light/40'
                        }`}>
                          <input
                            type="radio"
                            name="supervisorOption"
                            value="school_supervisor"
                            checked={supervisorOption === 'school_supervisor'}
                            onChange={(e) => setSupervisorOption(e.target.value)}
                            className="mt-1 accent-pcd-yellow"
                          />
                          <div>
                            <span className="block text-xs font-bold font-space uppercase tracking-wider">School Supervisor</span>
                            <span className="block text-[10px] text-white/40 mt-1 font-light leading-normal">
                              We will bring our own supervisor/chaperone from the school staff.
                            </span>
                          </div>
                        </label>

                        <label className={`flex items-start gap-3 p-4 border cursor-pointer transition-all ${
                          supervisorOption === 'team_delegate' 
                            ? 'border-pcd-yellow bg-pcd-purple-dark/80 text-white' 
                            : 'border-pcd-purple-light/20 bg-pcd-purple-dark/40 text-white/60 hover:border-pcd-purple-light/40'
                        }`}>
                          <input
                            type="radio"
                            name="supervisorOption"
                            value="team_delegate"
                            checked={supervisorOption === 'team_delegate'}
                            onChange={(e) => setSupervisorOption(e.target.value)}
                            className="mt-1 accent-pcd-yellow"
                          />
                          <div>
                            <span className="block text-xs font-bold font-space uppercase tracking-wider">Trusted Team Delegate</span>
                            <span className="block text-[10px] text-white/40 mt-1 font-light leading-normal">
                              We request a trusted delegate from the PCD team to supervise our students.
                            </span>
                          </div>
                        </label>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="specialRequirements" className="block text-[11px] font-bold text-white/80 mb-2 font-space uppercase tracking-wider">
                        Special Requirements / Notes (Accessibility, Dietary, Medical, etc.)
                      </label>
                      <textarea
                        id="specialRequirements"
                        rows={3}
                        value={specialRequirements}
                        onChange={(e) => setSpecialRequirements(e.target.value)}
                        placeholder="e.g. Dietary allergies, wheelchair accessibility requests, or other special logistics notes..."
                        className="w-full px-4 py-3 rounded-none border border-pcd-purple-light/30 bg-pcd-purple-dark text-white focus:outline-none focus:border-pcd-yellow focus:ring-1 focus:ring-pcd-yellow transition-all text-sm font-light resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full mt-4 bg-pcd-yellow text-pcd-purple font-space font-bold uppercase tracking-wider text-xs py-4 px-6 rounded-none hover:bg-pcd-yellow-hover hover:scale-[1.01] active:scale-[0.99] transition-all shadow-lg flex items-center justify-center space-x-2 disabled:opacity-75 disabled:cursor-not-allowed group border border-pcd-yellow/20"
                    >
                      {isSubmitting ? (
                        <>
                          <Clock className="w-4 h-4 animate-spin" />
                          <span>Processing Application...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform" />
                          <span>Submit Application</span>
                        </>
                      )}
                    </button>
                  </form>
                )}
              </>
            )}
          </div>

        </div>
      </section>
    </div>
  );
}
