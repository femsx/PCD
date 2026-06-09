"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  Play, 
  Volume2, 
  Download, 
  Search, 
  BookOpen, 
  Clock, 
  User, 
  Calendar,
  ArrowRight,
  Sparkles,
  Compass,
  Briefcase,
  TrendingUp,
  Clock3,
  Youtube,
  Podcast
} from 'lucide-react';
import { getTeachings, Teaching } from '@/sanity/lib/client';

export default function Teachings() {
  const [teachings, setTeachings] = useState<Teaching[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchTeachings() {
      try {
        const data = await getTeachings();
        setTeachings(data);
      } catch (err) {
        console.error("Failed to load teachings:", err);
      } finally {
        setIsLoading(false);
      }
    }
    fetchTeachings();
  }, []);

  // Filter teachings
  const filteredTeachings = teachings.filter(teach => {
    const matchesSearch = 
      teach.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      (teach.description && teach.description.toLowerCase().includes(searchQuery.toLowerCase())) ||
      teach.speaker.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = 
      selectedCategory === 'All' || 
      teach.category.toLowerCase() === selectedCategory.toLowerCase();

    return matchesSearch && matchesCategory;
  });

  const categories = ['All', 'Faith & Identity', 'Career Alignment', 'Stewardship', 'Leadership'];

  // Helper to map category names to icons
  const getCategoryIcon = (category: string) => {
    switch(category) {
      case 'Faith & Identity':
        return <Compass className="w-5 h-5" />;
      case 'Career Alignment':
        return <Briefcase className="w-5 h-5" />;
      case 'Stewardship':
        return <Clock3 className="w-5 h-5" />;
      case 'Leadership':
        return <TrendingUp className="w-5 h-5" />;
      default:
        return <Sparkles className="w-5 h-5" />;
    }
  };

  // Find the first featured teaching (e.g., from Faith & Identity, or just the first item)
  const featuredTeaching = teachings.length > 0 ? teachings[0] : null;

  return (
    <div className="bg-pcd-purple-dark min-h-screen text-white transition-colors duration-300 pb-16 md:pb-0">
      
      {/* 1. Page Hero Banner */}
      <section className="relative bg-pcd-purple/30 text-white overflow-hidden py-24 lg:py-32 border-b border-pcd-purple-light/20">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:30px_30px]" />
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-pcd-yellow/5 rounded-full blur-3xl pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="inline-block bg-pcd-yellow/10 border border-pcd-yellow/20 text-pcd-yellow px-4 py-1.5 rounded-none text-xs font-bold tracking-widest uppercase mb-6 font-space">
            Spiritual Wisdom & Professional Action
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white mb-6 font-space uppercase">
            Faith-Driven <span className="text-gradient-gold">Teachings</span>
          </h1>
          <p className="max-w-3xl mx-auto text-lg sm:text-xl text-white/80 leading-relaxed font-light">
            Dive into core teachings, lectures, and guides that unify biblical theology with real-world professional excellence. Learn how to transform your desk into an altar.
          </p>
        </div>
      </section>

      {/* 2. Featured Video Player Area */}
      {featuredTeaching && (
        <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-pcd-yellow font-bold uppercase tracking-widest text-xs font-space">HIGHLIGHT LECTURE</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1 font-space uppercase">Featured Teaching</h2>
            <div className="w-12 h-0.5 bg-gradient-gold mx-auto mt-4" />
          </div>

          <div className="bg-pcd-purple/30 rounded-none border border-pcd-purple-light/20 overflow-hidden flex flex-col lg:flex-row shadow-2xl card-glow">
            {/* Virtual Video Thumbnail Player */}
            <div className="lg:w-3/5 relative aspect-video bg-pcd-purple-dark overflow-hidden flex items-center justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img 
                src={featuredTeaching.imageUrl || "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=1200&q=80"} 
                alt={featuredTeaching.title} 
                className="absolute inset-0 w-full h-full object-cover opacity-60 filter saturate-50 hover:scale-[1.01] transition-transform duration-700" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-pcd-purple-dark via-pcd-purple-dark/30 to-transparent" />
              
              {featuredTeaching.youtubeUrl ? (
                <a 
                  href={featuredTeaching.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Watch Featured Video on YouTube"
                  className="z-10 w-20 h-20 bg-pcd-yellow text-pcd-purple flex items-center justify-center shadow-lg hover:scale-105 active:scale-95 transition-all duration-300 border border-pcd-yellow/20 group"
                >
                  <Play size={26} className="ml-1 relative fill-current group-hover:scale-105 transition-transform" />
                </a>
              ) : (
                <button 
                  aria-label="Play Featured Video"
                  className="z-10 w-20 h-20 bg-pcd-yellow text-pcd-purple flex items-center justify-center shadow-lg hover:scale-105 active:scale-95 transition-all duration-300 border border-pcd-yellow/20 group"
                >
                  <Play size={26} className="ml-1 relative fill-current group-hover:scale-105 transition-transform" />
                </button>
              )}
              
              <span className="absolute bottom-4 left-4 bg-pcd-purple-dark/80 backdrop-blur-md px-3 py-1 text-xs border border-pcd-purple-light/30 uppercase tracking-widest font-space text-white/90">
                {featuredTeaching.category}
              </span>
            </div>

            {/* Video Metadata / Info */}
            <div className="lg:w-2/5 p-8 lg:p-12 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-4 text-white/50 text-xs font-space mb-4 uppercase tracking-wider">
                  <span className="flex items-center gap-1"><User size={13} /> {featuredTeaching.speaker}</span>
                  {featuredTeaching.duration && <span className="flex items-center gap-1"><Clock size={13} /> {featuredTeaching.duration}</span>}
                  {featuredTeaching.date && <span className="flex items-center gap-1"><Calendar size={13} /> {new Date(featuredTeaching.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>}
                </div>
                <h3 className="text-2xl lg:text-3xl font-extrabold text-white font-space uppercase mb-4 leading-tight">
                  {featuredTeaching.title}
                </h3>
                <p className="text-white/70 text-sm leading-relaxed mb-6 font-light">
                  {featuredTeaching.description}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-6 border-t border-pcd-purple-light/25">
                {featuredTeaching.youtubeUrl && (
                  <a 
                    href={featuredTeaching.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-grow px-6 py-3.5 bg-pcd-yellow text-pcd-purple font-space font-bold uppercase tracking-wider text-xs rounded-none hover:bg-pcd-yellow-hover active:scale-[0.98] transition-all text-center shadow-md border border-pcd-yellow/20 flex items-center justify-center gap-2"
                  >
                    <Youtube size={14} /> Watch on YouTube
                  </a>
                )}
                {featuredTeaching.spotifyUrl && (
                  <a 
                    href={featuredTeaching.spotifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-3.5 bg-transparent border border-white/20 text-white font-space font-bold uppercase tracking-wider text-xs rounded-none hover:bg-white/10 active:scale-[0.98] transition-all text-center flex items-center justify-center gap-2"
                  >
                    <Podcast size={14} /> Listen on Spotify
                  </a>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 3. Category Filter and Teaching Grid */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-pcd-purple-light/10">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button 
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 font-space uppercase text-xs tracking-wider border transition-all ${
                  selectedCategory.toLowerCase() === cat.toLowerCase()
                  ? 'bg-pcd-yellow text-pcd-purple border-pcd-yellow font-bold' 
                  : 'bg-pcd-purple/20 text-white/80 border-pcd-purple-light/20 hover:border-pcd-yellow/50 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative max-w-xs w-full">
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search teachings..." 
              className="w-full pl-10 pr-4 py-2 bg-pcd-purple-dark border border-pcd-purple-light/40 text-white placeholder-white/40 focus:outline-none focus:border-pcd-yellow text-sm rounded-none"
            />
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/40 w-4 h-4" />
          </div>
        </div>

        {/* Grid List */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((n) => (
              <div key={n} className="bg-pcd-purple/30 rounded-none h-80 border border-pcd-purple-light/20 animate-pulse card-glow" />
            ))}
          </div>
        ) : filteredTeachings.length === 0 ? (
          <div className="bg-pcd-purple/30 rounded-none p-12 text-center border border-pcd-purple-light/20 max-w-md mx-auto card-glow">
            <BookOpen className="w-12 h-12 text-white/20 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-white mb-2 font-space uppercase">No Teachings Found</h3>
            <p className="text-white/60 text-xs font-light">
              Try adjusting your filters or search keywords to find the desired resources.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredTeachings.map((item) => (
              <div 
                key={item._id}
                className="bg-pcd-purple/30 rounded-none p-6 border border-pcd-purple-light/20 hover:border-pcd-yellow/40 hover:shadow-xl transition-all duration-300 flex flex-col justify-between card-glow"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] font-space font-bold text-pcd-yellow uppercase tracking-widest">
                      {item.category}
                    </span>
                    <div className="w-8 h-8 rounded-none bg-pcd-purple-dark border border-pcd-purple-light flex items-center justify-center text-pcd-yellow">
                      {getCategoryIcon(item.category)}
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-white font-space mb-2 group-hover:text-pcd-yellow transition-colors uppercase tracking-wide">
                    {item.title}
                  </h3>
                  {item.description && (
                    <p className="text-white/70 text-xs sm:text-sm leading-relaxed mb-6 font-light line-clamp-3">
                      {item.description}
                    </p>
                  )}
                </div>

                <div className="border-t border-pcd-purple-light/25 pt-4 mt-auto">
                  <div className="flex justify-between items-center text-[10px] font-space text-white/50 mb-4 uppercase tracking-wider">
                    <span>By {item.speaker}</span>
                    {item.duration && <span className="flex items-center gap-1"><Clock size={10} /> {item.duration}</span>}
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    {item.youtubeUrl && (
                      <a 
                        href={item.youtubeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 min-w-[70px] py-2 bg-pcd-yellow text-pcd-purple hover:bg-pcd-yellow-hover font-space uppercase font-bold text-[9px] tracking-wider transition-all rounded-none flex items-center justify-center gap-1"
                      >
                        <Youtube size={10} /> YouTube
                      </a>
                    )}
                    {item.spotifyUrl && (
                      <a 
                        href={item.spotifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 min-w-[70px] py-2 bg-pcd-yellow/10 border border-pcd-yellow/20 hover:bg-pcd-yellow hover:text-pcd-purple text-pcd-yellow font-space uppercase font-bold text-[9px] tracking-wider transition-all rounded-none flex items-center justify-center gap-1"
                      >
                        <Podcast size={10} /> Spotify
                      </a>
                    )}
                    {item.studySheetUrl && item.studySheetUrl !== '#' && (
                      <a 
                        href={item.studySheetUrl}
                        download
                        className="py-2 px-2.5 bg-pcd-purple-dark hover:bg-white/10 text-white/80 border border-pcd-purple-light/20 text-[9px] tracking-wider font-space uppercase transition-all rounded-none flex items-center justify-center gap-1"
                      >
                        <Download size={10} /> Guide
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 4. Full-Width Equipping CTA Banner */}
      <section className="relative bg-gradient-to-br from-pcd-purple-dark to-pcd-purple text-white py-20 lg:py-24 text-center overflow-hidden border-t border-pcd-purple-light/20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(253,215,0,0.1),transparent_60%)]" />
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <span className="text-xs font-bold text-pcd-yellow font-space uppercase tracking-widest mb-3 block">
            Unlock Full Curriculum access
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight mb-6 font-space uppercase">
            Ready to Accelerate Your Impact?
          </h2>
          <p className="text-lg text-white/80 max-w-2xl mx-auto mb-8 font-light">
            These public teachings are just a starting point. Go through "The Blueprint Series" to access advanced mentorship tracks, study groups, and direct career placements.
          </p>
          <div className="flex justify-center">
            <Link 
              href="/join" 
              className="bg-pcd-yellow text-pcd-purple font-space font-bold uppercase tracking-wider text-xs py-4 px-10 rounded-none hover:bg-pcd-yellow-hover hover:scale-[1.02] active:scale-[0.98] transition-all shadow-xl flex items-center space-x-2 border border-pcd-yellow/20"
            >
              <span>Explore The Blueprint Series</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
