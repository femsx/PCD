import type { Metadata } from 'next';
import { BookOpen, Search, Send, ArrowUpRight, CheckCircle2, Bookmark, Compass } from 'lucide-react';

export const metadata: Metadata = {
  title: 'The PCD Library',
  description: 'Access the curated PCD Library on Telegram. Search by keyword, author, or topic to find books on purpose discovery, career direction, leadership, and professional growth.',
  alternates: { canonical: '/books' },
};

// TODO: Replace this placeholder with your official PCD Telegram channel link
const TELEGRAM_LIBRARY_URL = 'https://t.me/your_telegram_channel';

export default function BooksPage() {
  const searchTips = [
    {
      title: 'Purpose & Calling',
      desc: 'Type "purpose", "identity", or "calling" to discover books on uncovering your strengths, passions, and core life assignment.',
    },
    {
      title: 'Career Direction & Strategy',
      desc: 'Type "career", "direction", "strategy", or "skills" to explore guides on career planning, professional positioning, and industry mastery.',
    },
    {
      title: 'Leadership & Execution',
      desc: 'Type "leadership", "stewardship", "habits", or "focus" for foundational texts on intentional living, discipline, and high impact.',
    },
  ];

  return (
    <div className="bg-pcd-purple-dark min-h-screen text-white transition-colors duration-300 pb-16 md:pb-0">

      {/* 1. Page Hero Banner */}
      <section className="relative bg-pcd-purple/30 text-white overflow-hidden py-24 lg:py-32 border-b border-pcd-purple-light/20">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:30px_30px]" />
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-pcd-yellow/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="inline-block bg-pcd-yellow/10 border border-pcd-yellow/20 text-pcd-yellow px-4 py-1.5 rounded-none text-xs font-bold tracking-widest uppercase mb-6 font-space">
            Curated Reading &amp; Resources
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white mb-6 font-space uppercase">
            The PCD <span className="text-gradient-gold">Library</span>
          </h1>
          <p className="max-w-3xl mx-auto text-lg sm:text-xl text-white/80 leading-relaxed font-light">
            Our curated repository of books on purpose discovery, strategic career direction, personal mastery, and visionary leadership is housed on our official Telegram channel.
          </p>
        </div>
      </section>

      {/* 2. Primary Telegram Library Hub Card */}
      <section className="py-16 md:py-24 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-pcd-purple/30 border border-pcd-purple-light/20 p-8 sm:p-12 lg:p-16 rounded-none shadow-2xl card-glow relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-pcd-yellow/5 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-8 pb-8 border-b border-pcd-purple-light/20">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-pcd-purple-dark border border-pcd-purple-light text-pcd-yellow flex items-center justify-center shrink-0">
                  <Send size={28} className="-translate-x-0.5 translate-y-0.5" />
                </div>
                <div>
                  <span className="text-xs font-bold text-pcd-yellow font-space uppercase tracking-widest block mb-1">
                    Digital Repository
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-space uppercase">
                    PCD Telegram Library
                  </h2>
                </div>
              </div>

              <a
                href={TELEGRAM_LIBRARY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full md:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 bg-pcd-yellow text-pcd-purple font-space font-bold uppercase tracking-wider text-xs rounded-none hover:bg-pcd-yellow-hover active:scale-[0.98] transition-all shadow-xl shrink-0 border border-pcd-yellow/20"
              >
                <span>Access Library on Telegram</span>
                <ArrowUpRight size={16} />
              </a>
            </div>

            <p className="text-white/85 text-base sm:text-lg leading-relaxed font-light mb-8 max-w-3xl">
              All books and study materials are indexed and immediately searchable. Tap the search icon inside the Telegram channel and enter any keyword, topic, or author to instantly surface relevant texts and guides.
            </p>

            {/* How It Works Steps */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
              <div className="bg-pcd-purple-dark/60 border border-pcd-purple-light/20 p-6">
                <div className="w-8 h-8 rounded-none bg-pcd-yellow/10 border border-pcd-yellow/20 text-pcd-yellow flex items-center justify-center mb-4 text-xs font-space font-bold">
                  01
                </div>
                <h3 className="font-space font-bold uppercase tracking-wide text-sm text-white mb-2">
                  Open Channel
                </h3>
                <p className="text-white/60 text-xs font-light leading-relaxed">
                  Join our official Telegram library channel from your phone, tablet, or desktop.
                </p>
              </div>

              <div className="bg-pcd-purple-dark/60 border border-pcd-purple-light/20 p-6">
                <div className="w-8 h-8 rounded-none bg-pcd-yellow/10 border border-pcd-yellow/20 text-pcd-yellow flex items-center justify-center mb-4 text-xs font-space font-bold">
                  02
                </div>
                <h3 className="font-space font-bold uppercase tracking-wide text-sm text-white mb-2">
                  Search Keywords
                </h3>
                <p className="text-white/60 text-xs font-light leading-relaxed">
                  Use the in-channel search bar to type keywords like &ldquo;purpose&rdquo;, &ldquo;career&rdquo;, or specific authors.
                </p>
              </div>

              <div className="bg-pcd-purple-dark/60 border border-pcd-purple-light/20 p-6">
                <div className="w-8 h-8 rounded-none bg-pcd-yellow/10 border border-pcd-yellow/20 text-pcd-yellow flex items-center justify-center mb-4 text-xs font-space font-bold">
                  03
                </div>
                <h3 className="font-space font-bold uppercase tracking-wide text-sm text-white mb-2">
                  Download &amp; Study
                </h3>
                <p className="text-white/60 text-xs font-light leading-relaxed">
                  Instantly access already uploaded books and study resources to build your career on truth.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Search Keyword Inspiration */}
      <section className="py-12 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="text-xs font-bold text-pcd-yellow font-space uppercase tracking-widest block mb-2">
            In-Channel Search Guide
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-space uppercase">
            Popular Topics to Search
          </h2>
          <div className="w-12 h-0.5 bg-gradient-gold mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {searchTips.map((tip) => (
            <div
              key={tip.title}
              className="bg-pcd-purple/20 border border-pcd-purple-light/20 p-6 rounded-none hover:border-pcd-yellow/30 transition-all duration-300"
            >
              <div className="flex items-center gap-2 mb-3 text-pcd-yellow">
                <Search size={16} />
                <h3 className="font-space font-bold text-sm uppercase tracking-wide text-white">
                  {tip.title}
                </h3>
              </div>
              <p className="text-white/70 text-xs sm:text-sm font-light leading-relaxed">
                {tip.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Literary Thought / Quote Section */}
      <section className="py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="p-8 sm:p-10 border border-pcd-purple-light/20 bg-pcd-purple-dark/50">
          <BookOpen className="w-8 h-8 text-pcd-yellow mx-auto mb-4 opacity-75" />
          <blockquote className="text-base sm:text-lg text-white/80 font-light italic leading-relaxed mb-4">
            &ldquo;The reading of all good books is like conversation with the finest minds of past centuries.&rdquo;
          </blockquote>
          <cite className="not-italic text-xs font-space font-bold uppercase tracking-widest text-pcd-yellow">
            &mdash; René Descartes
          </cite>
        </div>
      </section>

    </div>
  );
}
