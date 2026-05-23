"use client";

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, HelpCircle, ChevronDown, ChevronUp, CheckCircle, AlertCircle, Clock } from 'lucide-react';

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
      answer: "The PCD cohort is specifically designed for young adults, graduating students, and early-career professionals (typically ages 16–30) globally. If you desire to understand your God-given purpose, align your profession with a divine vision, and cultivate excellence in the marketplace, you are highly eligible."
    },
    {
      question: "Is PCD affiliated with a specific church or denomination?",
      answer: "No, PCD is an independent, non-denominational Christian organization. Our team, mentors, and participants represent a wide range of Christian fellowships and ministries. We focus entirely on core biblical truths regarding identity, work ethic, and kingdom stewardship."
    },
    {
      question: "What is the cost of attending the programme?",
      answer: "The PCD Programme is entirely free for all selected candidates. It is fully sponsored by partners who believe in investing in the next generation. However, admission is highly competitive, and accepted candidates must commit to full attendance, cohort participation, and mentorship expectations."
    },
    {
      question: "Can I participate if I am living outside Nigeria?",
      answer: "Yes, absolutely! PCD is a global brand. The curriculum is delivered virtually via our online learning hub, Zoom, and group channels. We have alumni and active mentors participating from London, Houston, Toronto, Lagos, and beyond. Session times are arranged to be as accommodating as possible across time zones."
    },
    {
      question: "How does the mentor matching process work?",
      answer: "Once accepted into the cohort, our team reviews your career aspirations, current professional level, and spiritual goals. We then pair you directly with a seasoned Christian professional within your specific field (e.g. software engineering, corporate law, finance, entrepreneurship) for direct 1-on-1 coaching."
    }
  ];

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');
    setErrorMessage('');

    // Web3Forms endpoint integration
    const accessKey = "YOUR_ACCESS_KEY_HERE"; // User can swap this with their Web3Forms Access Key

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
    <div className="bg-pcd-cream dark:bg-neutral-950 min-h-screen text-gray-800 dark:text-neutral-100 transition-colors duration-300">
      
      {/* 1. Header Hero */}
      <section className="bg-pcd-purple text-white py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(253,215,0,0.1),transparent_50%)]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4">
            Get in Touch
          </h1>
          <p className="max-w-2xl mx-auto text-gray-200 text-base sm:text-lg">
            Have questions about our cohort programmes, partnerships, or mentorship tracks? Fill out the form below and our coordinators will reach out.
          </p>
        </div>
      </section>

      {/* 2. Contact Grid (Form & Info) */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Info Columns */}
          <div className="lg:col-span-4 space-y-8">
            <div className="bg-white dark:bg-neutral-900 rounded-3xl p-8 shadow-xl border border-gray-100 dark:border-neutral-800">
              <h2 className="text-2xl font-bold text-pcd-purple dark:text-pcd-yellow mb-6">Contact Information</h2>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-pcd-purple/5 dark:bg-pcd-yellow/10 text-pcd-purple dark:text-pcd-yellow rounded-xl">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 dark:text-neutral-105 text-sm">Email Us</h3>
                    <p className="text-gray-600 dark:text-neutral-300 text-sm mt-1">info@pcdprogramme.org</p>
                    <p className="text-gray-400 dark:text-neutral-500 text-xs mt-0.5">We respond within 24–48 hours</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-pcd-purple/5 dark:bg-pcd-yellow/10 text-pcd-purple dark:text-pcd-yellow rounded-xl">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 dark:text-neutral-105 text-sm">Call or Text</h3>
                    <p className="text-gray-600 dark:text-neutral-300 text-sm mt-1">+234 (0) 803 000 0000</p>
                    <p className="text-gray-400 dark:text-neutral-500 text-xs mt-0.5">Mon - Fri, 9am - 5pm WAT</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-pcd-purple/5 dark:bg-pcd-yellow/10 text-pcd-purple dark:text-pcd-yellow rounded-xl">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 dark:text-neutral-105 text-sm">Global HQ</h3>
                    <p className="text-gray-600 dark:text-neutral-300 text-sm mt-1">Lagos, Nigeria</p>
                    <p className="text-gray-400 dark:text-neutral-500 text-xs mt-0.5">Serving youth across Africa, UK, & North America</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-pcd-purple text-white rounded-3xl p-8 shadow-2xl relative overflow-hidden">
              <div className="absolute bottom-0 right-0 w-32 h-32 bg-pcd-yellow/10 rounded-full blur-2xl pointer-events-none" />
              <h3 className="text-xl font-bold mb-3">Notice for Applicants</h3>
              <p className="text-sm text-gray-200 leading-relaxed">
                If you are applying specifically for the upcoming cohort, please select <span className="text-pcd-yellow font-bold">"Programme Application"</span> as your subject. This ensures your request is routed instantly to our admissions panel.
              </p>
            </div>
          </div>

          {/* Form Column */}
          <div className="lg:col-span-8">
            <div className="bg-white dark:bg-neutral-900 rounded-3xl p-8 sm:p-10 shadow-2xl border border-gray-100 dark:border-neutral-800">
              <h2 className="text-2xl font-bold text-pcd-purple dark:text-pcd-yellow mb-6">Send Us a Message</h2>
              
              {/* Alert Feedback Messages */}
              {submitStatus === 'success' && (
                <div className="mb-6 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl p-4 flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 text-emerald-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-bold text-sm">Message Sent Successfully!</h4>
                    <p className="text-xs text-emerald-600 mt-1">
                      Thank you for contacting PCD. We have received your submission and our cohort coordinators will email you shortly.
                    </p>
                  </div>
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="mb-6 bg-red-50 border border-red-200 text-red-800 rounded-2xl p-4 flex items-start space-x-3">
                  <AlertCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-bold text-sm">Form Submission Error</h4>
                    <p className="text-xs text-red-600 mt-1">{errorMessage}</p>
                  </div>
                </div>
              )}

              <form onSubmit={handleFormSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-gray-700 dark:text-neutral-250 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Sarah Jenkins"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 text-gray-800 dark:text-neutral-100 focus:outline-none focus:ring-2 focus:ring-pcd-purple dark:focus:ring-pcd-yellow focus:border-transparent transition-all"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-gray-700 dark:text-neutral-250 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. sarah@example.com"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 text-gray-800 dark:text-neutral-100 focus:outline-none focus:ring-2 focus:ring-pcd-purple dark:focus:ring-pcd-yellow focus:border-transparent transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 dark:text-neutral-250 mb-2">
                      Phone Number <span className="text-gray-400 dark:text-neutral-400 font-normal">(Optional)</span>
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. +234 803 000 0000"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 text-gray-800 dark:text-neutral-100 focus:outline-none focus:ring-2 focus:ring-pcd-purple dark:focus:ring-pcd-yellow focus:border-transparent transition-all"
                    />
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-semibold text-gray-700 dark:text-neutral-250 mb-2">
                      Subject of Inquiry *
                    </label>
                    <select
                      id="subject"
                      required
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 text-gray-800 dark:text-neutral-100 focus:outline-none focus:ring-2 focus:ring-pcd-purple dark:focus:ring-pcd-yellow focus:border-transparent transition-all"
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
                  <label htmlFor="message" className="block text-sm font-semibold text-gray-700 dark:text-neutral-250 mb-2">
                    Your Message *
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={6}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us a little bit about yourself, why you want to connect, or what you expect from the programme..."
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 text-gray-800 dark:text-neutral-100 focus:outline-none focus:ring-2 focus:ring-pcd-purple dark:focus:ring-pcd-yellow focus:border-transparent transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-pcd-purple dark:bg-pcd-yellow text-white dark:text-pcd-purple font-bold py-4 px-6 rounded-xl hover:bg-pcd-purple-light dark:hover:bg-pcd-yellow-hover transition-colors shadow-lg flex items-center justify-center space-x-2 disabled:opacity-70 disabled:cursor-not-allowed group"
                >
                  {isSubmitting ? (
                    <>
                      <Clock className="w-5 h-5 animate-spin" />
                      <span>Sending Message...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform" />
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
      <section className="py-20 bg-white dark:bg-neutral-950 border-t border-gray-100 dark:border-neutral-900 transition-colors duration-300">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="w-12 h-12 bg-pcd-purple/5 dark:bg-pcd-yellow/10 text-pcd-purple dark:text-pcd-yellow rounded-full flex items-center justify-center mx-auto mb-4">
              <HelpCircle className="w-6 h-6" />
            </div>
            <h2 className="text-3xl font-extrabold text-pcd-purple dark:text-neutral-100">
              Frequently Asked Questions
            </h2>
            <p className="text-gray-600 dark:text-neutral-350 mt-2">
              Everything you need to know about the PCD cohort, requirements, and formatting.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = openFAQIndex === index;
              return (
                <div 
                  key={index}
                  className="border border-gray-200 dark:border-neutral-800 rounded-2xl overflow-hidden transition-all duration-300 bg-pcd-cream/20 dark:bg-neutral-900/10"
                >
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full flex justify-between items-center px-6 py-5 text-left bg-white dark:bg-neutral-900 hover:bg-gray-50 dark:hover:bg-neutral-800 focus:outline-none transition-colors"
                  >
                    <span className="font-bold text-gray-900 dark:text-neutral-100 text-sm sm:text-base pr-4">
                      {faq.question}
                    </span>
                    {isOpen ? (
                      <ChevronUp className="w-5 h-5 text-pcd-purple dark:text-pcd-yellow flex-shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-pcd-purple dark:text-pcd-yellow flex-shrink-0" />
                    )}
                  </button>
                  
                  <div
                    className={`transition-all duration-300 overflow-hidden ${
                      isOpen ? 'max-h-60 opacity-100 border-t border-gray-100 dark:border-neutral-800' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <p className="px-6 py-5 text-gray-600 dark:text-neutral-300 text-sm leading-relaxed bg-white dark:bg-neutral-900">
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
