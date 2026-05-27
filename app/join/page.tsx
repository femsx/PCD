"use client";

import React, { useState } from 'react';
import { Calendar, Users, Award, CheckCircle, ArrowRight, Clock, Send, AlertCircle, BookOpen } from 'lucide-react';
import Link from 'next/link';

export default function JoinProgramme() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [status, setStatus] = useState('Early Career Professional');
  const [field, setField] = useState('Technology & Engineering');
  const [location, setLocation] = useState('');
  const [motivation, setMotivation] = useState('');
  const [referral, setReferral] = useState('Social Media');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const cohortPerks = [
    {
      icon: <Users className="w-5 h-5 text-pcd-yellow" />,
      title: "Paired Industry Mentorship",
      desc: "Direct 1-on-1 access to mature Christian executives matching your field."
    },
    {
      icon: <Calendar className="w-5 h-5 text-pcd-yellow" />,
      title: "10-Week Masterclass Curriculum",
      desc: "Comprehensive modules spanning Biblical Theology, CV Styling, & Marketplace Strategy."
    },
    {
      icon: <Award className="w-5 h-5 text-pcd-yellow" />,
      title: "Active Cohort Circle",
      desc: "Life-long community accountability, peer group case studies, and retreats."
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
      status,
      field,
      location,
      motivation,
      referral,
      subject: "PCD Cohort Application",
      from_name: "PCD Cohort Application Portal",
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
        // Reset form
        setName('');
        setEmail('');
        setPhone('');
        setStatus('Early Career Professional');
        setField('Technology & Engineering');
        setLocation('');
        setMotivation('');
        setReferral('Social Media');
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
    <div className="bg-pcd-purple-dark min-h-screen text-white transition-colors duration-300 pb-20 md:pb-0">
      
      {/* 1. Page Header Hero */}
      <section className="bg-pcd-purple/30 text-white py-16 relative overflow-hidden border-b border-pcd-purple-light/20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(253,215,0,0.1),transparent_50%)]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <span className="inline-block bg-pcd-yellow/10 border border-pcd-yellow/20 text-pcd-yellow px-4 py-1.5 rounded-none text-xs font-bold uppercase tracking-wider mb-4 font-space">
            Cohort Admissions Active
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4 font-space uppercase">
            Join the <span className="text-gradient-gold">Programme</span>
          </h1>
          <p className="max-w-2xl mx-auto text-white/80 text-base sm:text-lg font-light leading-relaxed">
            Ready to embark on a guided 10-week journey to align your faith and career? Complete the application below to secure your place in our next cohort.
          </p>
        </div>
      </section>

      {/* 2. Main Portal Form and Details Panel */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Column 1: Core Instructions */}
          <div className="lg:col-span-4 space-y-8">
            <div className="bg-pcd-purple/30 rounded-none p-8 border border-pcd-purple-light/20 shadow-xl card-glow">
              <h2 className="text-2xl font-bold text-white mb-6 font-space uppercase">Cohort Blueprint</h2>
              
              <div className="space-y-6">
                {cohortPerks.map((perk, idx) => (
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
              <h3 className="text-xl font-bold mb-3 font-space uppercase">Admissions Notice</h3>
              <p className="text-sm text-white/80 leading-relaxed font-light mb-4">
                To maintain high-quality mentorship pairings and interactive group discussions, slots are strictly limited for each sector cohort.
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
              <h2 className="text-2xl font-bold text-white mb-6 font-space uppercase">Cohort Application Form</h2>
              
              {/* Alert Feedback Messages */}
              {submitStatus === 'success' && (
                <div className="mb-6 bg-emerald-950/80 border border-emerald-500/30 text-white rounded-none p-4 flex items-start space-x-3 animate-in fade-in slide-in-from-top-4 duration-200">
                  <CheckCircle className="w-5 h-5 text-emerald-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-bold text-sm font-space uppercase">Application Submitted Successfully!</h4>
                    <p className="text-xs text-white/80 mt-1">
                      We have received your cohort details. Our admissions board will evaluate your submission and contact you via email regarding the schedule.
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
                      <option value="Technology & Engineering">Technology & Software Engineering</option>
                      <option value="Finance & Investment Banking">Finance & Corporate Banking</option>
                      <option value="Corporate Law & Policy">Corporate Law & Public Policy</option>
                      <option value="Healthcare & Medicine">Healthcare, BioTech & Medicine</option>
                      <option value="Creative Arts & Media">Creative Media & Brand Design</option>
                      <option value="Entrepreneurship & Commerce">Entrepreneurship & E-Commerce</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="motivation" className="block text-sm font-semibold text-white/85 mb-2 font-space uppercase tracking-wider">
                    Spiritual and Professional Expectations *
                  </label>
                  <textarea
                    id="motivation"
                    required
                    rows={6}
                    value={motivation}
                    onChange={(e) => setMotivation(e.target.value)}
                    placeholder="Describe your current spiritual journey, and explain what you expect to achieve by combining biblical values with professional trajectory modeling in our cohort..."
                    className="w-full px-4 py-3 rounded-none border border-pcd-purple-light/30 bg-pcd-purple-dark text-white focus:outline-none focus:border-pcd-yellow focus:ring-1 focus:ring-pcd-yellow transition-all text-sm resize-none font-light"
                  />
                </div>

                <div>
                  <label htmlFor="referral" className="block text-sm font-semibold text-white/85 mb-2 font-space uppercase tracking-wider">
                    How did you hear about the PCD Programme? *
                  </label>
                  <select
                    id="referral"
                    required
                    value={referral}
                    onChange={(e) => setReferral(e.target.value)}
                    className="w-full px-4 py-3 rounded-none border border-pcd-purple-light/30 bg-pcd-purple-dark text-white focus:outline-none focus:border-pcd-yellow focus:ring-1 focus:ring-pcd-yellow transition-all text-sm font-light"
                  >
                    <option value="Social Media">Social Media Channels</option>
                    <option value="Word of Mouth / Alumni">Word of Mouth / Alumni Recommendation</option>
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
                      <span>Submitting Cohort Application...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform" />
                      <span>Submit Application</span>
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
