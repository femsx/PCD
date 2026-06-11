"use client";

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, HelpCircle, ChevronDown, ChevronUp, CheckCircle, AlertCircle, Clock } from 'lucide-react';

// TODO: Replace with live Web3Forms Access Key
const WEB3FORMS_ACCESS_KEY = "YOUR_ACCESS_KEY_HERE";

interface FAQItem {
  question: string;
  answer: string;
}

export default function Contact() {
  // Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('General Enquiry');
  const [message, setMessage] = useState('');
  
  // Submission Status States
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  // Accordion State
  const [openFAQIndex, setOpenFAQIndex] = useState<number | null>(null);

  const faqs: FAQItem[] = [
    {
      question: "Who is eligible to apply for the PCD Programme?",
      answer: "The PCD Programme is specifically designed for young adults, graduating students, and early-career professionals (typically ages 16–30) globally. If you desire to understand your God-given purpose, align your profession with a divine vision, and cultivate excellence in the marketplace, you are highly eligible."
    },
    {
      question: "Is PCD affiliated with a specific church or denomination?",
      answer: "No, PCD is an independent, non-denominational Christian organization. Our team, mentors, and participants represent a wide range of Christian fellowships and ministries. We focus entirely on core biblical truths regarding identity, work ethic, and kingdom stewardship."
    },
    {
      question: "What is the cost of attending the programme?",
      answer: "The PCD Programme is entirely free for all selected candidates. It is fully sponsored by partners who believe in investing in the next generation. However, admission is highly competitive, and accepted candidates must commit to full attendance, programme participation, and mentorship expectations."
    },
    {
      question: "Can I participate if I am living outside Nigeria?",
      answer: "Yes, absolutely! PCD is a global brand. The curriculum is delivered virtually via our online learning hub, Zoom, and group channels. We have participants and active mentors participating from London, Houston, Toronto, Lagos, and beyond. Session times are arranged to be as accommodating as possible across time zones."
    },
    {
      question: "How does the mentor matching process work?",
      answer: "Once accepted into the programme, our team reviews your career aspirations, current professional level, and spiritual goals. We then pair you directly with a seasoned Christian professional within your specific field (e.g. software engineering, corporate law, finance, entrepreneurship) for direct 1-on-1 coaching."
    }
  ];

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');
    setErrorMessage('');

    // Web3Forms endpoint integration
    const accessKey = WEB3FORMS_ACCESS_KEY;

    const formData = {
      access_key: accessKey,
      name,
      email,
      phone,
      subject,
      message,
      from_name: "PCD Website Form Submission",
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
        setSubject('General Enquiry');
        setMessage('');
      } else {
        setSubmitStatus('error');
        setErrorMessage(data.message || "Failed to submit. Please verify the form service setup.");
      }
    } catch (error) {
      setSubmitStatus('error');
      setErrorMessage("An unexpected network error occurred. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const toggleFAQ = (index: number) => {
    setOpenFAQIndex(openFAQIndex === index ? null : index);
  };

  return (
    <div className="bg-pcd-purple-dark min-h-screen text-white transition-colors duration-300 pb-16 md:pb-0">
      
      {/* 1. Header Hero */}
      <section className="bg-pcd-purple/30 text-white py-16 relative overflow-hidden border-b border-pcd-purple-light/20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(253,215,0,0.1),transparent_50%)]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4 font-space uppercase">
            Get in Touch
          </h1>
          <p className="max-w-2xl mx-auto text-white/80 text-base sm:text-lg font-light">
            Have questions about our programmes, partnerships, or mentorship tracks? Fill out the form below and our coordinators will reach out.
          </p>
        </div>
      </section>

      {/* 2. Contact Grid (Form & Info) */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Info Columns */}
          <div className="lg:col-span-4 space-y-8">
            <div className="bg-pcd-purple/30 rounded-none p-8 border border-pcd-purple-light/20 shadow-xl card-glow">
              <h2 className="text-2xl font-bold text-white mb-6 font-space uppercase">Contact Info</h2>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-pcd-purple-dark border border-pcd-purple-light text-pcd-yellow rounded-none">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-sm font-space uppercase">Email Us</h3>
                    <p className="text-white/70 text-sm mt-1">pcdglobalproject@gmail.com</p>
                    <p className="text-white/40 text-xs mt-0.5">We respond within 24–48 hours</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-pcd-purple-dark border border-pcd-purple-light text-pcd-yellow rounded-none">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-sm font-space uppercase">Call or Text</h3>
                    <p className="text-white/70 text-sm mt-1">+234 908 039 3294</p>
                    <p className="text-white/40 text-xs mt-0.5">Mon - Fri, 9am - 5pm WAT</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-pcd-purple-dark border border-pcd-purple-light text-pcd-yellow rounded-none">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-sm font-space uppercase">Global HQ</h3>
                    <p className="text-white/70 text-sm mt-1">Lagos, Nigeria</p>
                    <p className="text-white/40 text-xs mt-0.5">Serving youth across Africa, UK, & North America</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-pcd-purple-dark to-pcd-purple text-white rounded-none p-8 shadow-2xl relative overflow-hidden border border-pcd-purple-light/20">
              <div className="absolute bottom-0 right-0 w-32 h-32 bg-pcd-yellow/10 rounded-full blur-2xl pointer-events-none" />
              <h3 className="text-xl font-bold mb-3 font-space uppercase">Notice for Applicants</h3>
              <p className="text-sm text-white/80 leading-relaxed font-light">
                If you are applying specifically for the upcoming Blueprint Series, please select <span className="text-pcd-yellow font-bold font-space uppercase">"Programme Application"</span> as your subject. This ensures your request is routed instantly to our admissions panel.
              </p>
            </div>
          </div>

          {/* Form Column */}
          <div className="lg:col-span-8">
            <div className="bg-pcd-purple/30 rounded-none p-8 sm:p-10 border border-pcd-purple-light/20 shadow-2xl card-glow">
              <h2 className="text-2xl font-bold text-white mb-6 font-space uppercase">Send Us a Message</h2>
              
              {/* Alert Feedback Messages */}
              {submitStatus === 'success' && (
                <div className="mb-6 bg-emerald-950/80 border border-emerald-500/30 text-white rounded-none p-4 flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 text-emerald-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-bold text-sm font-space uppercase">Message Sent Successfully!</h4>
                    <p className="text-xs text-white/80 mt-1">
                      Thank you for contacting PCD. We have received your submission and our program coordinators will email you shortly.
                    </p>
                  </div>
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="mb-6 bg-red-950/80 border border-red-500/30 text-white rounded-none p-4 flex items-start space-x-3">
                  <AlertCircle className="w-5 h-5 text-red-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-bold text-sm font-space uppercase">Form Submission Error</h4>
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
                      placeholder="Sarah Jenkins"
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
                      placeholder="sarah@example.com"
                      className="w-full px-4 py-3 rounded-none border border-pcd-purple-light/30 bg-pcd-purple-dark text-white focus:outline-none focus:border-pcd-yellow focus:ring-1 focus:ring-pcd-yellow transition-all text-sm font-light"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-semibold text-white/85 mb-2 font-space uppercase tracking-wider">
                      Phone Number <span className="text-white/40 font-normal">(Optional)</span>
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+234 803 000 0000"
                      className="w-full px-4 py-3 rounded-none border border-pcd-purple-light/30 bg-pcd-purple-dark text-white focus:outline-none focus:border-pcd-yellow focus:ring-1 focus:ring-pcd-yellow transition-all text-sm font-light"
                    />
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-semibold text-white/85 mb-2 font-space uppercase tracking-wider">
                      Subject of Inquiry *
                    </label>
                    <select
                      id="subject"
                      required
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full px-4 py-3 rounded-none border border-pcd-purple-light/30 bg-pcd-purple-dark text-white focus:outline-none focus:border-pcd-yellow focus:ring-1 focus:ring-pcd-yellow transition-all text-sm font-light"
                    >
                      <option value="General Enquiry">General Enquiry</option>
                      <option value="Programme Application">Programme Application</option>
                      <option value="Partnership">Partnership</option>
                      <option value="Media">Media</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-white/85 mb-2 font-space uppercase tracking-wider">
                    Your Message *
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={6}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us a little bit about yourself, why you want to connect, or what you expect from the programme..."
                    className="w-full px-4 py-3 rounded-none border border-pcd-purple-light/30 bg-pcd-purple-dark text-white focus:outline-none focus:border-pcd-yellow focus:ring-1 focus:ring-pcd-yellow transition-all text-sm resize-none font-light"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-pcd-yellow text-pcd-purple font-space font-bold uppercase tracking-wider text-xs py-4 px-6 rounded-none hover:bg-pcd-yellow-hover hover:scale-[1.01] active:scale-[0.99] transition-all shadow-lg flex items-center justify-center space-x-2 disabled:opacity-70 disabled:cursor-not-allowed group border border-pcd-yellow/20"
                >
                  {isSubmitting ? (
                    <>
                      <Clock className="w-4 h-4 animate-spin" />
                      <span>Sending Message...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform" />
                      <span>Submit Inquiry</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

        </div>
      </section>

      {/* 3. Simple FAQ Accordion Section */}
      <section className="py-20 bg-pcd-purple-dark border-t border-pcd-purple-light/10 transition-colors duration-300">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="w-12 h-12 bg-pcd-purple/40 border border-pcd-purple-light text-pcd-yellow rounded-none flex items-center justify-center mx-auto mb-4">
              <HelpCircle className="w-6 h-6" />
            </div>
            <h2 className="text-3xl font-extrabold text-white font-space uppercase">
              Frequently Asked Questions
            </h2>
            <p className="text-white/75 mt-2 font-light">
              Everything you need to know about the PCD Programme, requirements, and formatting.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = openFAQIndex === index;
              return (
                <div 
                  key={index}
                  className="border border-pcd-purple-light/20 rounded-none overflow-hidden transition-all duration-300 bg-pcd-purple/10"
                >
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full flex justify-between items-center px-6 py-5 text-left bg-pcd-purple/30 hover:bg-pcd-purple/50 focus:outline-none transition-colors"
                  >
                    <span className="font-bold text-white text-sm sm:text-base pr-4 font-space uppercase">
                      {faq.question}
                    </span>
                    {isOpen ? (
                      <ChevronUp className="w-5 h-5 text-pcd-yellow flex-shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-pcd-yellow flex-shrink-0" />
                    )}
                  </button>
                  
                  <div
                    className={`transition-all duration-300 overflow-hidden ${
                      isOpen ? 'max-h-60 opacity-100 border-t border-pcd-purple-light/20' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <p className="px-6 py-5 text-white/70 text-sm leading-relaxed bg-pcd-purple/20 font-light">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

    </div>
  );
}
