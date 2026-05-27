import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Calendar, Clock, User, Quote, BookOpen } from 'lucide-react';
import { getPostBySlug, getLatestPosts } from '@/sanity/lib/client';

export const dynamic = 'force-dynamic';

interface Props {
  params: {
    slug: string;
  };
}

export default async function BlogDetails({ params }: Props) {
  const post = await getPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  // Helper to estimate reading time
  const calculateReadingTime = (content?: string) => {
    if (!content) return '3 min read';
    const wordsPerMinute = 200;
    const words = content.trim().split(/\s+/).length;
    const time = Math.ceil(words / wordsPerMinute);
    return `${time} min read`;
  };

  // Light-weight custom rich-text parser for markdown-style fallbacks
  const renderParagraphs = (content?: string) => {
    if (!content) return null;
    const blocks = content.split('\n\n');

    return blocks.map((block, idx) => {
      const trimmed = block.trim();
      
      // Header Level 2 (## Title)
      if (trimmed.startsWith('## ')) {
        const title = trimmed.replace('## ', '');
        return (
          <h2 key={idx} className="text-2xl sm:text-3xl font-extrabold text-pcd-yellow mt-10 mb-4 tracking-tight leading-tight font-space uppercase">
            {title}
          </h2>
        );
      }

      // Blockquotes (> Quote)
      if (trimmed.startsWith('> ')) {
        const quoteText = trimmed.replace('> ', '').replace(/^"|"$/g, ''); // strip blockquote sign and quotes
        return (
          <div key={idx} className="my-8 bg-pcd-purple-dark/50 border-l-4 border-pcd-yellow p-6 rounded-none shadow-sm border border-l-4 border-pcd-purple-light/20">
            <Quote className="w-8 h-8 text-pcd-yellow/20 mb-2" />
            <p className="italic text-pcd-yellow font-semibold text-base sm:text-lg leading-relaxed">
              "{quoteText}"
            </p>
          </div>
        );
      }

      // Bullet Lists (* Item)
      if (trimmed.startsWith('* ')) {
        const items = trimmed.split('\n').map(item => item.replace('* ', '').trim());
        return (
          <ul key={idx} className="space-y-3 my-6 list-none pl-1">
            {items.map((item, subIdx) => (
              <li key={subIdx} className="flex items-start text-white/80 text-sm sm:text-base leading-relaxed font-light">
                <span className="w-2 h-2 rounded-none bg-pcd-yellow mr-3 mt-2.5 flex-shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        );
      }

      // Numbered lists (1. Item)
      if (/^\d+\.\s/.test(trimmed)) {
        const items = trimmed.split('\n').map(item => item.replace(/^\d+\.\s/, '').trim());
        return (
          <ol key={idx} className="space-y-3 my-6 list-decimal pl-6 text-white/80 text-sm sm:text-base leading-relaxed font-light">
            {items.map((item, subIdx) => (
              <li key={subIdx}>
                <span>{item}</span>
              </li>
            ))}
          </ol>
        );
      }

      // Normal paragraph
      return (
        <p key={idx} className="text-white/80 text-sm sm:text-base leading-relaxed mb-6 font-light">
          {trimmed}
        </p>
      );
    });
  };

  const readingTime = calculateReadingTime(post.content);

  // Fetch recent posts for bottom recommendations
  const allPosts = await getLatestPosts();
  const relatedPosts = allPosts.filter(p => p._id !== post._id).slice(0, 2);

  return (
    <div className="bg-pcd-purple-dark min-h-screen text-white pb-20 transition-colors duration-300 pb-16 md:pb-0">
      
      {/* Article Hero Container */}
      <section className="bg-pcd-purple/30 text-white py-16 sm:py-24 relative overflow-hidden border-b border-pcd-purple-light/20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(253,215,0,0.1),transparent_50%)]" />
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Back button */}
          <Link 
            href="/blog" 
            className="inline-flex items-center space-x-2 text-pcd-yellow hover:text-pcd-yellow-hover font-space font-bold uppercase tracking-wider text-xs mb-8 transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
            <span>Back to Resource Hub</span>
          </Link>

          {/* Category Chip */}
          <span className="inline-block bg-pcd-yellow text-pcd-purple font-bold text-xs uppercase tracking-widest px-4 py-1.5 rounded-none mb-6 shadow font-space">
            {post.category}
          </span>

          {/* Headline */}
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-6 leading-tight font-space uppercase">
            {post.title}
          </h1>

          {/* Meta Indicators */}
          <div className="flex flex-wrap items-center gap-6 text-sm text-white/80 border-t border-pcd-purple-light/20 pt-6">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-none bg-pcd-purple-dark border border-pcd-purple-light flex items-center justify-center font-bold text-xs text-pcd-yellow">
                {post.author ? post.author.name.charAt(0) : <User className="w-4 h-4" />}
              </div>
              <div>
                <p className="font-semibold text-white">{post.author?.name || "PCD Guide"}</p>
                <p className="text-[10px] text-white/50">{post.author?.role || "Vision Catalyst"}</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4 ml-0 sm:ml-6 text-xs text-white/50 font-medium">
              <span className="flex items-center">
                <Calendar className="w-4 h-4 mr-1.5 text-pcd-yellow" />
                {new Date(post.publishedAt).toLocaleDateString('en-US', {
                  month: 'long',
                  day: 'numeric',
                  year: 'numeric'
                })}
              </span>
              <span className="flex items-center">
                <Clock className="w-4 h-4 mr-1.5 text-pcd-yellow" />
                {readingTime}
              </span>
            </div>
          </div>

        </div>
      </section>

      {/* Main Core Reading Layout */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <div className="bg-pcd-purple/30 rounded-none p-8 sm:p-12 border border-pcd-purple-light/20 shadow-2xl relative overflow-hidden card-glow">
          
          {/* Article Text Content */}
          <div className="prose prose-invert max-w-none relative z-10 leading-relaxed font-light">
            {renderParagraphs(post.content)}
          </div>

          {/* Author footer segment */}
          {post.author && (
            <div className="mt-12 pt-8 border-t border-pcd-purple-light/25 flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-6 bg-pcd-purple-dark/40 p-6 rounded-none border border-pcd-purple-light/10">
              <div className="w-14 h-14 rounded-none bg-pcd-purple-dark border border-pcd-purple-light flex items-center justify-center font-bold text-xl text-pcd-yellow shadow-md flex-shrink-0 uppercase font-space">
                {post.author.name.charAt(0)}
              </div>
              <div>
                <h4 className="font-bold text-white text-lg font-space uppercase">{post.author.name}</h4>
                <p className="text-sm text-pcd-yellow font-semibold">{post.author.role}</p>
                <p className="text-white/60 text-xs mt-1 leading-relaxed font-light">
                  Dedicated to walking with cohort members to translate divine vision into exceptional career milestones and intentional daily stewardship.
                </p>
              </div>
            </div>
          )}

        </div>
      </section>

      {/* Related Teachings Recommendations */}
      {relatedPosts.length > 0 && (
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
          <h3 className="text-xl font-bold text-white mb-6 flex items-center font-space uppercase">
            <BookOpen className="w-5 h-5 mr-2 text-pcd-yellow" />
            Keep Learning: Related Teachings
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {relatedPosts.map((rel) => (
              <Link 
                key={rel._id} 
                href={`/blog/${rel.slug.current}`}
                className="block bg-pcd-purple/30 rounded-none p-6 border border-pcd-purple-light/20 shadow-md hover:border-pcd-yellow/30 hover:shadow-lg hover:translate-y-[-2px] transition-all duration-200 card-glow"
              >
                <span className="text-[10px] font-bold text-pcd-yellow bg-pcd-purple-dark border border-pcd-purple-light px-2 py-0.5 rounded-none uppercase tracking-wider font-space">
                  {rel.category}
                </span>
                <h4 className="font-bold text-white mt-3 text-base sm:text-lg line-clamp-2 hover:text-pcd-yellow transition-colors font-space uppercase">
                  {rel.title}
                </h4>
                <p className="text-white/60 text-xs mt-2 line-clamp-2 leading-relaxed font-light">
                  {rel.excerpt}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Quick Intake CTA */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div className="bg-gradient-to-br from-pcd-purple-dark to-pcd-purple text-white rounded-none p-8 sm:p-10 border border-pcd-purple-light/20 shadow-2xl relative overflow-hidden flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(253,215,0,0.05),transparent_40%)]" />
          <div className="relative z-10 max-w-lg">
            <h3 className="text-2xl font-bold mb-2 font-space uppercase">Ready to align your career?</h3>
            <p className="text-white/80 text-sm leading-relaxed font-light">
              Don't just read about purpose—live it. Secure your slot in our upcoming purposeful career development cohort and receive paired mentorship.
            </p>
          </div>
          <Link 
            href="/join"
            className="relative z-10 bg-pcd-yellow text-pcd-purple font-space font-bold uppercase tracking-wider text-xs py-3.5 px-8 rounded-none hover:bg-pcd-yellow-hover hover:scale-[1.02] active:scale-[0.98] transition-colors shadow-lg flex-shrink-0 text-center w-full sm:w-auto border border-pcd-yellow/20"
          >
            Apply for Cohort
          </Link>
        </div>
      </section>

    </div>
  );
}
