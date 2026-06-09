"use client";

import React, { useState } from 'react';
import { Calendar, Users, Award, CheckCircle, ArrowRight, Clock, Send, AlertCircle, BookOpen, Heart, Globe } from 'lucide-react';
import Link from 'next/link';

export default function JoinMovement() {
  const [joinType, setJoinType] = useState<'blueprint' | 'representative' | 'pcd2'>('blueprint');
  
  // Common Fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [referral, setReferral] = useState('Social Media');
  const [motivation, setMotivation] = useState('');

  // Blueprint Specific
  const [status, setStatus] = useState('Early Career Professional');
  const [field, setField] = useState('Technology & Engineering');

  // Representative Specific
  const [institution, setInstitution] = useState('');

  // PCD 2.0 Specific
  const [portfolio, setPortfolio] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const blueprintPerks = [
    {
      icon: <Users className="w-5 h-5 text-pcd-yellow" />,
      title: "Paired Industry Mentorship",
      desc: "Direct 1-on-1 access to mature Christian executives matching your field."
    },
    {
      icon: <Calendar className="w-5 h-5 text-pcd-yellow" />,
      title: "Masterclass Curriculum",
      desc: "Comprehensive modules spanning Biblical Theology, CV Styling, & Marketplace Strategy."
    },
    {
      icon: <Award className="w-5 h-5 text-pcd-yellow" />,
      title: "Active Study Circles",
      desc: "Life-long community accountability and peer study groups."
    }
  ];

  const representativePerks = [
    {
      icon: <Globe className="w-5 h-5 text-pcd-yellow" />,
      title: "Global Representation",
      desc: "Represent PCD in your local university campus, church, or fellowship."
    },
    {
      icon: <Users className="w-5 h-5 text-pcd-yellow" />,
      title: "Network & Community",
      desc: "Join our cohort of regional representatives coordinating local growth."
    },
    {
      icon: <Calendar className="w-5 h-5 text-pcd-yellow" />,
      title: "Watch Party Hosting",
      desc: "Coordinate and lead small watch parties, gatherings, or study cells."
    }
  ];

  const pcd2Perks = [
    {
      icon: <Heart className="w-5 h-5 text-pcd-yellow" />,
      title: "Specialized Tracks",
      desc: "Contribute in Creative Media, Tech/Platform, Operations, or Mentorship."
    },
    {
      icon: <Award className="w-5 h-5 text-pcd-yellow" />,
      title: "Skill Application",
      desc: "Apply your professional talents directly to global kingdom assignment tasks."
    },
    {
      icon: <Users className="w-5 h-5 text-pcd-yellow" />,
      title: "Core Operations Team",
      desc: "Work closely with our executive leadership team to drive key initiatives."
    }
  ];

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');
    setErrorMessage('');

    const accessKey = "YOUR_ACCESS_KEY_HERE"; // User can swap this with their Web3Forms Access Key

    const formData = {
      access_key: accessKey,
      name,
      email,
      phone,
      location,
      referral,
      motivation,
      subject: joinType === 'blueprint' 
        ? "PCD Blueprint Series Application" 
        : joinType === 'representative' 
          ? "PCD Representative Volunteer Application" 
          : "PCD 2.0 Volunteer Application",
      join_type: joinType,
      ...(joinType === 'blueprint' && {
        status,
        field,
      }),
      ...(joinType === 'representative' && {
        institution,
      }),
      ...(joinType === 'pcd2' && {
        volunteer_role: field,
        portfolio_url: portfolio,
      }),
      from_name: `PCD Join Movement - ${joinType === 'blueprint' ? 'Blueprint' : joinType === 'representative' ? 'Representative' : 'PCD 2.0'}`,
    };

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.status === 200 || data.success) {
        setSubmitStatus('success');
        // Reset form fields
        setName('');
        setEmail('');
        setPhone('');
        setLocation('');
        setMotivation('');
        setReferral('Social Media');
        setStatus('Early Career Professional');
        setField('Technology & Engineering');
        setInstitution('');
        setPortfolio('');
      } else {
        setSubmitStatus('error');
        setErrorMessage(data.message || "Failed to submit application. Please verify parameters.");
      }
    } catch (error) {
      setSubmitStatus('error');
      setErrorMessage("An unexpected network error occurred. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-pcd-purple-dark min-h-screen text-white transition-colors duration-300 pb-20">
      
      {/* 1. Page Header Hero */}
      <section className="bg-pcd-purple/30 text-white py-16 relative overflow-hidden border-b border-pcd-purple-light/20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(253,215,0,0.1),transparent_50%)]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <span className="inline-block bg-pcd-yellow/10 border border-pcd-yellow/20 text-pcd-yellow px-4 py-1.5 rounded-none text-xs font-bold uppercase tracking-wider mb-4 font-space">
            Join the Movement
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4 font-space uppercase">
            Join the <span className="text-gradient-gold">Movement</span>
          </h1>
          <p className="max-w-2xl mx-auto text-white/80 text-base sm:text-lg font-light leading-relaxed">
            Choose how you would like to participate in Purpose and Career Definition. Fill out the corresponding track details to get involved.
          </p>
        </div>
      </section>

      {/* 2. Track Selector Cards */}
      <section className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Card 1: Blueprint Series */}
          <button 
            type="button"
            onClick={() => {
              setJoinType('blueprint');
              setSubmitStatus('idle');
            }}
            className={`text-left p-6 border transition-all duration-300 rounded-none relative flex flex-col justify-between group ${
              joinType === 'blueprint' 
                ? 'bg-pcd-purple/50 border-pcd-yellow card-glow' 
                : 'bg-pcd-purple/20 border-pcd-purple-light/25 hover:border-pcd-yellow/50'
            }`}
          >
            <div className="absolute top-0 inset-x-0 h-1 transition-colors duration-300 bg-pcd-purple-light group-hover:bg-pcd-yellow" />
            <div>
              <div className="w-10 h-10 bg-pcd-purple-dark border border-pcd-purple-light flex items-center justify-center text-pcd-yellow mb-4">
                <BookOpen className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-lg font-space uppercase text-white mb-2 group-hover:text-pcd-yellow transition-colors">
                Follow The Blueprint Series
              </h3>
              <p className="text-white/60 text-xs leading-relaxed font-light">
                Go through the foundation curriculum covering calling, vocational mapping, and marketplace excellence.
              </p>
            </div>
            <span className={`text-[10px] font-space font-bold uppercase tracking-wider mt-4 block ${
              joinType === 'blueprint' ? 'text-pcd-yellow' : 'text-white/40'
            }`}>
              {joinType === 'blueprint' ? 'Selected' : 'Select Track'}
            </span>
          </button>

          {/* Card 2: Representative */}
          <button 
            type="button"
            onClick={() => {
              setJoinType('representative');
              setSubmitStatus('idle');
            }}
            className={`text-left p-6 border transition-all duration-300 rounded-none relative flex flex-col justify-between group ${
              joinType === 'representative' 
                ? 'bg-pcd-purple/50 border-pcd-yellow card-glow' 
                : 'bg-pcd-purple/20 border-pcd-purple-light/25 hover:border-pcd-yellow/50'
            }`}
          >
            <div className="absolute top-0 inset-x-0 h-1 transition-colors duration-300 bg-pcd-purple-light group-hover:bg-pcd-yellow" />
            <div>
              <div className="w-10 h-10 bg-pcd-purple-dark border border-pcd-purple-light flex items-center justify-center text-pcd-yellow mb-4">
                <Users className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-lg font-space uppercase text-white mb-2 group-hover:text-pcd-yellow transition-colors">
                PCD Representative
              </h3>
              <p className="text-white/60 text-xs leading-relaxed font-light">
                Volunteer to represent PCD and host watch parties, seminars, or study cells in your university or local fellowship.
              </p>
            </div>
            <span className={`text-[10px] font-space font-bold uppercase tracking-wider mt-4 block ${
              joinType === 'representative' ? 'text-pcd-yellow' : 'text-white/40'
            }`}>
              {joinType === 'representative' ? 'Selected' : 'Select Track'}
            </span>
          </button>

          {/* Card 3: PCD 2.0 Team */}
          <button 
            type="button"
            onClick={() => {
              setJoinType('pcd2');
              setSubmitStatus('idle');
            }}
            className={`text-left p-6 border transition-all duration-300 rounded-none relative flex flex-col justify-between group ${
              joinType === 'pcd2' 
                ? 'bg-pcd-purple/50 border-pcd-yellow card-glow' 
                : 'bg-pcd-purple/20 border-pcd-purple-light/25 hover:border-pcd-yellow/50'
            }`}
          >
            <div className="absolute top-0 inset-x-0 h-1 transition-colors duration-300 bg-pcd-purple-light group-hover:bg-pcd-yellow" />
            <div>
              <div className="w-10 h-10 bg-pcd-purple-dark border border-pcd-purple-light flex items-center justify-center text-pcd-yellow mb-4">
                <Award className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-lg font-space uppercase text-white mb-2 group-hover:text-pcd-yellow transition-colors">
                Volunteer for PCD 2.0
              </h3>
              <p className="text-white/60 text-xs leading-relaxed font-light">
                Apply your professional skills (Media, Tech, Admin, Mentoring) to build and expand the PCD global platform.
              </p>
            </div>
            <span className={`text-[10px] font-space font-bold uppercase tracking-wider mt-4 block ${
              joinType === 'pcd2' ? 'text-pcd-yellow' : 'text-white/40'
            }`}>
              {joinType === 'pcd2' ? 'Selected' : 'Select Track'}
            </span>
          </button>

        </div>
      </section>

      {/* 3. Main Portal Form and Details Panel */}
      <section className="py-6 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Column 1: Core Instructions */}
          <div className="lg:col-span-4 space-y-8">
            <div className="bg-pcd-purple/30 rounded-none p-8 border border-pcd-purple-light/20 shadow-xl card-glow">
              <h2 className="text-2xl font-bold text-white mb-6 font-space uppercase">
                {joinType === 'blueprint' ? 'Blueprint Overview' : joinType === 'representative' ? 'Representative Info' : 'PCD 2.0 Info'}
              </h2>
              
              <div className="space-y-6">
                {(joinType === 'blueprint' ? blueprintPerks : joinType === 'representative' ? representativePerks : pcd2Perks).map((perk, idx) => (
                  <div key={idx} className="flex items-start space-x-4">
                    <div className="p-3 bg-pcd-purple-dark border border-pcd-purple-light text-pcd-yellow rounded-none flex-shrink-0">
                      {perk.icon}
                    </div>
                    <div>
                      <h3 className="font-bold text-white text-sm font-space uppercase">{perk.title}</h3>
                      <p className="text-white/70 text-xs mt-1 leading-relaxed font-light">{perk.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-pcd-purple-dark to-pcd-purple text-white rounded-none p-8 shadow-2xl relative overflow-hidden border border-pcd-purple-light/20">
              <div className="absolute bottom-0 right-0 w-32 h-32 bg-pcd-yellow/10 rounded-full blur-2xl pointer-events-none" />
              <h3 className="text-xl font-bold mb-3 font-space uppercase">Admissions & Volunteering Notice</h3>
              <p className="text-sm text-white/80 leading-relaxed font-light mb-4">
                To maintain high-quality mentorship pairings and interactive group discussions, slots are strictly limited for The Blueprint Series. You can catch up on the series via our Spotify and YouTube channels.
              </p>
              <div className="flex items-center text-xs font-semibold text-pcd-yellow space-x-2">
                <Clock className="w-4 h-4" />
                <span>Applications reviewed in order of submission</span>
              </div>
            </div>
          </div>

          {/* Column 2: Application Form */}
          <div className="lg:col-span-8">
            <div className="bg-pcd-purple/30 rounded-none p-8 sm:p-10 border border-pcd-purple-light/20 shadow-2xl card-glow">
              <h2 className="text-2xl font-bold text-white mb-6 font-space uppercase">
                {joinType === 'blueprint' 
                  ? 'Blueprint Application Form' 
                  : joinType === 'representative' 
                    ? 'Representative Application Form' 
                    : 'PCD 2.0 Team Form'}
              </h2>
              
              {/* Alert Feedback Messages */}
              {submitStatus === 'success' && (
                <div className="mb-6 bg-emerald-950/80 border border-emerald-500/30 text-white rounded-none p-4 flex items-start space-x-3 animate-in fade-in slide-in-from-top-4 duration-200">
                  <CheckCircle className="w-5 h-5 text-emerald-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-bold text-sm font-space uppercase">Application Submitted Successfully!</h4>
                    <p className="text-xs text-white/80 mt-1">
                      We have received your details. Our team will evaluate your submission and contact you via email.
                    </p>
                  </div>
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="mb-6 bg-red-950/80 border border-red-500/30 text-white rounded-none p-4 flex items-start space-x-3">
                  <AlertCircle className="w-5 h-5 text-red-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-bold text-sm font-space uppercase">Submission Error</h4>
                    <p className="text-xs text-white/80 mt-1">{errorMessage}</p>
                  </div>
                </div>
              )}

              <form onSubmit={handleFormSubmit} className="space-y-6">
                
                {/* Name and Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-white/85 mb-2 font-space uppercase tracking-wider">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Samuel Adebayo"
                      className="w-full px-4 py-3 rounded-none border border-pcd-purple-light/30 bg-pcd-purple-dark text-white focus:outline-none focus:border-pcd-yellow focus:ring-1 focus:ring-pcd-yellow transition-all text-sm font-light"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-white/85 mb-2 font-space uppercase tracking-wider">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="samuel@example.com"
                      className="w-full px-4 py-3 rounded-none border border-pcd-purple-light/30 bg-pcd-purple-dark text-white focus:outline-none focus:border-pcd-yellow focus:ring-1 focus:ring-pcd-yellow transition-all text-sm font-light"
                    />
                  </div>
                </div>

                {/* Phone and Location */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-semibold text-white/85 mb-2 font-space uppercase tracking-wider">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. +234 803 000 0000"
                      className="w-full px-4 py-3 rounded-none border border-pcd-purple-light/30 bg-pcd-purple-dark text-white focus:outline-none focus:border-pcd-yellow focus:ring-1 focus:ring-pcd-yellow transition-all text-sm font-light"
                    />
                  </div>

                  <div>
                    <label htmlFor="location" className="block text-sm font-semibold text-white/85 mb-2 font-space uppercase tracking-wider">
                      City & Country of Residence *
                    </label>
                    <input
                      type="text"
                      id="location"
                      required
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="e.g. London, United Kingdom"
                      className="w-full px-4 py-3 rounded-none border border-pcd-purple-light/30 bg-pcd-purple-dark text-white focus:outline-none focus:border-pcd-yellow focus:ring-1 focus:ring-pcd-yellow transition-all text-sm font-light"
                    />
                  </div>
                </div>

                {/* Blueprint Specific Selects */}
                {joinType === 'blueprint' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="status" className="block text-sm font-semibold text-white/85 mb-2 font-space uppercase tracking-wider">
                        Current Status *
                      </label>
                      <select
                        id="status"
                        required
                        value={status}
                        onChange={(e) => setStatus(e.target.value)}
                        className="w-full px-4 py-3 rounded-none border border-pcd-purple-light/30 bg-pcd-purple-dark text-white focus:outline-none focus:border-pcd-yellow focus:ring-1 focus:ring-pcd-yellow transition-all text-sm font-light"
                      >
                        <option value="Graduating Student">Graduating / Final Year Student</option>
                        <option value="Early Career Professional">Early Career Professional (1-3 yrs)</option>
                        <option value="Mid-Level Professional">Mid-Level Professional (4+ yrs)</option>
                        <option value="Aspiring Marketplace Leader">Aspiring Marketplace Leader</option>
                        <option value="Postgraduate Student">Postgraduate Student</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="field" className="block text-sm font-semibold text-white/85 mb-2 font-space uppercase tracking-wider">
                        Career Field / Discipline *
                      </label>
                      <select
                        id="field"
                        required
                        value={field}
                        onChange={(e) => setField(e.target.value)}
                        className="w-full px-4 py-3 rounded-none border border-pcd-purple-light/30 bg-pcd-purple-dark text-white focus:outline-none focus:border-pcd-yellow focus:ring-1 focus:ring-pcd-yellow transition-all text-sm font-light"
                      >
                        <option value="Technology & Software Engineering">Technology & Software Engineering</option>
                        <option value="Finance & Corporate Banking">Finance & Corporate Banking</option>
                        <option value="Corporate Law & Public Policy">Corporate Law & Public Policy</option>
                        <option value="Healthcare & Medicine">Healthcare, BioTech & Medicine</option>
                        <option value="Creative Media & Brand Design">Creative Media & Brand Design</option>
                        <option value="Entrepreneurship & E-Commerce">Entrepreneurship & E-Commerce</option>
                      </select>
                    </div>
                  </div>
                )}

                {/* Representative Specific Input */}
                {joinType === 'representative' && (
                  <div>
                    <label htmlFor="institution" className="block text-sm font-semibold text-white/85 mb-2 font-space uppercase tracking-wider">
                      University, Organization, or Church *
                    </label>
                    <input
                      type="text"
                      id="institution"
                      required
                      value={institution}
                      onChange={(e) => setInstitution(e.target.value)}
                      placeholder="e.g. University of Lagos / Covenant University / Local Church"
                      className="w-full px-4 py-3 rounded-none border border-pcd-purple-light/30 bg-pcd-purple-dark text-white focus:outline-none focus:border-pcd-yellow focus:ring-1 focus:ring-pcd-yellow transition-all text-sm font-light"
                    />
                  </div>
                )}

                {/* PCD 2.0 Specific Fields */}
                {joinType === 'pcd2' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="volunteer_role" className="block text-sm font-semibold text-white/85 mb-2 font-space uppercase tracking-wider">
                        Preferred Skill Area *
                      </label>
                      <select
                        id="volunteer_role"
                        required
                        value={field}
                        onChange={(e) => setField(e.target.value)}
                        className="w-full px-4 py-3 rounded-none border border-pcd-purple-light/30 bg-pcd-purple-dark text-white focus:outline-none focus:border-pcd-yellow focus:ring-1 focus:ring-pcd-yellow transition-all text-sm font-light"
                      >
                        <option value="Creative Media, Video, and Design">Creative Media, Video, & Design</option>
                        <option value="Web Platform, Software & Admin">Web Platform, Software & Admin</option>
                        <option value="Event Planning & Operations">Event Planning & Operations</option>
                        <option value="Mentorship coordination & Teaching">Mentorship & Curriculum Coordination</option>
                        <option value="Social Media & Content Strategy">Social Media & Content Strategy</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="portfolio" className="block text-sm font-semibold text-white/85 mb-2 font-space uppercase tracking-wider">
                        Portfolio or LinkedIn Link *
                      </label>
                      <input
                        type="url"
                        id="portfolio"
                        required
                        value={portfolio}
                        onChange={(e) => setPortfolio(e.target.value)}
                        placeholder="e.g. https://linkedin.com/in/username"
                        className="w-full px-4 py-3 rounded-none border border-pcd-purple-light/30 bg-pcd-purple-dark text-white focus:outline-none focus:border-pcd-yellow focus:ring-1 focus:ring-pcd-yellow transition-all text-sm font-light"
                      />
                    </div>
                  </div>
                )}

                {/* Motivation Textarea */}
                <div>
                  <label htmlFor="motivation" className="block text-sm font-semibold text-white/85 mb-2 font-space uppercase tracking-wider">
                    {joinType === 'blueprint' 
                      ? 'Spiritual and Professional Expectations *' 
                      : joinType === 'representative' 
                        ? 'Why do you want to be a PCD Representative? *' 
                        : 'How do you want to support PCD 2.0? *'}
                  </label>
                  <textarea
                    id="motivation"
                    required
                    rows={6}
                    value={motivation}
                    onChange={(e) => setMotivation(e.target.value)}
                    placeholder={
                      joinType === 'blueprint'
                        ? "Describe your current spiritual journey, and explain what you expect to achieve by combining biblical values with professional trajectory modeling in The Blueprint Series..."
                        : joinType === 'representative'
                          ? "Please detail why you want to represent PCD in your university campus, church, or community. Mention any relevant leadership experience..."
                          : "Describe your motivation and how you plan to contribute your skills to build and scale the PCD 2.0 global platform..."
                    }
                    className="w-full px-4 py-3 rounded-none border border-pcd-purple-light/30 bg-pcd-purple-dark text-white focus:outline-none focus:border-pcd-yellow focus:ring-1 focus:ring-pcd-yellow transition-all text-sm resize-none font-light"
                  />
                </div>

                {/* Referral */}
                <div>
                  <label htmlFor="referral" className="block text-sm font-semibold text-white/85 mb-2 font-space uppercase tracking-wider">
                    How did you hear about PCD? *
                  </label>
                  <select
                    id="referral"
                    required
                    value={referral}
                    onChange={(e) => setReferral(e.target.value)}
                    className="w-full px-4 py-3 rounded-none border border-pcd-purple-light/30 bg-pcd-purple-dark text-white focus:outline-none focus:border-pcd-yellow focus:ring-1 focus:ring-pcd-yellow transition-all text-sm font-light"
                  >
                    <option value="Social Media">Social Media Channels</option>
                    <option value="Word of Mouth / Participant">Word of Mouth / Participant Recommendation</option>
                    <option value="Church Bulletin">Church Fellowship / Ministry</option>
                    <option value="Web Search">Google / Web Search</option>
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-pcd-yellow text-pcd-purple font-space font-bold uppercase tracking-wider text-xs py-4 px-6 rounded-none hover:bg-pcd-yellow-hover hover:scale-[1.01] active:scale-[0.99] transition-all shadow-lg flex items-center justify-center space-x-2 disabled:opacity-70 disabled:cursor-not-allowed group border border-pcd-yellow/20"
                >
                  {isSubmitting ? (
                    <>
                      <Clock className="w-4 h-4 animate-spin" />
                      <span>Submitting...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform" />
                      <span>Submit Details</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
