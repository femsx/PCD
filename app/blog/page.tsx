"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Search, Calendar, Clock, BookOpen, ChevronRight, Filter } from 'lucide-react';
import { getAllPosts, BlogPost } from '@/sanity/lib/client';

export default function BlogIndex() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchPosts() {
      try {
        const data = await getAllPosts();
        setPosts(data);
      } catch (err) {
        console.error("Failed to load blog posts:", err);
      } finally {
        setIsLoading(false);
      }
    }
    fetchPosts();
  }, []);

  // Filter logic
  const filteredPosts = posts.filter(post => {
    const matchesSearch = 
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = 
      selectedCategory === 'All' || 
      post.category.toLowerCase() === selectedCategory.toLowerCase();

    return matchesSearch && matchesCategory;
  });

  const categories = ['All', 'Defining Purpose', 'Strategic Career Alignment', 'Intentional Living'];

  // Utility to estimate reading time
  const calculateReadingTime = (content?: string) => {
    if (!content) return '3 min read';
    const wordsPerMinute = 200;
    const words = content.trim().split(/\s+/).length;
    const time = Math.ceil(words / wordsPerMinute);
    return `${time} min read`;
  };

  return (
    <div className="bg-pcd-cream dark:bg-neutral-950 min-h-screen text-gray-800 dark:text-neutral-100 pb-20 transition-colors duration-300">
      
      {/* Page Hero */}
      <section className="bg-pcd-purple text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(253,215,0,0.1),transparent_50%)]" />
        <div className="absolute bottom-0 left-0 w-full h-12 bg-gradient-to-t from-pcd-cream dark:from-neutral-950 to-transparent" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <span className="inline-block bg-pcd-yellow/10 border border-pcd-yellow/30 text-pcd-yellow px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider mb-4">
            Teachings, Stories & Insights
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4">
            The PCD <span className="text-pcd-yellow">Resource Hub</span>
          </h1>
          <p className="max-w-2xl mx-auto text-gray-200 text-sm sm:text-base leading-relaxed">
            Delve into rich spiritual foundations, strategic marketplace alignment methodologies, and daily guides for intentional kingdom stewardship.
          </p>
        </div>
      </section>

      {/* Main Content Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          
          {/* Sidebar / Filters Column */}
          <div className="w-full lg:w-80 bg-white dark:bg-neutral-900 rounded-3xl p-6 shadow-xl border border-gray-100 dark:border-neutral-800 lg:sticky lg:top-24 flex-shrink-0">
            <h2 className="text-xl font-bold text-pcd-purple dark:text-neutral-100 mb-6 flex items-center">
              <Filter className="w-5 h-5 mr-2 text-pcd-yellow" />
              Filter Content
            </h2>

            {/* Search Input */}
            <div className="mb-6 relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search articles..."
                className="w-full px-4 py-3 pl-11 rounded-xl border border-gray-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 text-gray-800 dark:text-neutral-100 focus:outline-none focus:ring-2 focus:ring-pcd-purple dark:focus:ring-pcd-yellow focus:border-transparent transition-all text-sm"
              />
              <Search className="w-5 h-5 text-gray-400 absolute left-3.5 top-3.5" />
            </div>

            {/* Category Filter Buttons */}
            <div>
              <h3 className="text-xs font-bold text-gray-400 tracking-wider uppercase mb-3">Categories</h3>
              <div className="space-y-2">
                {categories.map((cat) => {
                  const isActive = selectedCategory.toLowerCase() === cat.toLowerCase();
                  return (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-200 flex justify-between items-center ${
                        isActive
                          ? 'bg-pcd-purple text-white shadow-md'
                          : 'bg-pcd-cream/50 dark:bg-neutral-950/40 text-gray-700 dark:text-neutral-350 hover:bg-pcd-purple/5 dark:hover:bg-neutral-800'
                      }`}
                    >
                      <span>{cat}</span>
                      <ChevronRight className={`w-4 h-4 transition-transform ${isActive ? 'translate-x-0.5' : 'text-gray-400'}`} />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Articles Listing Grid */}
          <div className="flex-grow w-full">
            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {[1, 2, 3].map((n) => (
                  <div key={n} className="bg-white dark:bg-neutral-900 rounded-3xl p-6 border border-gray-100 dark:border-neutral-800 shadow-md animate-pulse h-96" />
                ))}
              </div>
            ) : filteredPosts.length === 0 ? (
              <div className="bg-white dark:bg-neutral-900 rounded-3xl p-12 shadow-xl border border-gray-100 dark:border-neutral-800 text-center max-w-xl mx-auto">
                <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-pcd-purple dark:text-neutral-100 mb-2">No Articles Found</h3>
                <p className="text-gray-500 dark:text-neutral-400 text-sm">
                  We couldn't find any resources matching your search queries or active filters. Try broadening your keywords.
                </p>
                <button
                  onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}
                  className="mt-6 bg-pcd-yellow text-pcd-purple font-bold py-2.5 px-6 rounded-full hover:bg-pcd-yellow-hover transition-colors"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {filteredPosts.map((post) => (
                  <article
                    key={post._id}
                    className="bg-white dark:bg-neutral-900 rounded-3xl overflow-hidden shadow-xl border border-gray-100 dark:border-neutral-800 hover:shadow-2xl hover:translate-y-[-4px] transition-all duration-300 flex flex-col justify-between"
                  >
                    <div>
                      {/* Optional Header Image Placeholder or Pattern */}
                      <div className="h-48 bg-pcd-purple relative overflow-hidden flex items-center justify-center">
                        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(71,0,103,0.95),rgba(106,5,148,0.8))]" />
                        <div className="absolute -bottom-20 -left-20 w-48 h-48 bg-pcd-yellow/10 rounded-full blur-3xl pointer-events-none" />
                        <div className="absolute -top-20 -right-20 w-48 h-48 bg-pcd-yellow/10 rounded-full blur-3xl pointer-events-none" />
                        <span className="relative z-10 text-white font-extrabold text-2xl px-6 text-center leading-snug tracking-tight">
                          {post.title}
                        </span>
                        
                        {/* Floating Category Tag */}
                        <span className="absolute top-4 left-4 z-10 bg-pcd-yellow text-pcd-purple font-bold text-[10px] uppercase tracking-widest px-3 py-1 rounded-full shadow">
                          {post.category}
                        </span>
                      </div>

                      <div className="p-6">
                        {/* Meta */}
                        <div className="flex items-center space-x-4 text-gray-400 dark:text-neutral-500 text-xs mb-3">
                          <span className="flex items-center">
                            <Calendar className="w-3.5 h-3.5 mr-1" />
                            {new Date(post.publishedAt).toLocaleDateString('en-US', {
                              month: 'short',
                              day: 'numeric',
                              year: 'numeric'
                            })}
                          </span>
                          <span className="flex items-center">
                            <Clock className="w-3.5 h-3.5 mr-1" />
                            {calculateReadingTime(post.content)}
                          </span>
                        </div>

                        {/* Title */}
                        <h3 className="text-xl font-bold text-pcd-purple dark:text-neutral-100 mb-3 line-clamp-2 hover:text-pcd-purple-light dark:hover:text-pcd-yellow transition-colors">
                          <Link href={`/blog/${post.slug.current}`}>
                            {post.title}
                          </Link>
                        </h3>

                        {/* Excerpt */}
                        <p className="text-gray-600 dark:text-neutral-350 text-sm leading-relaxed mb-4 line-clamp-3">
                          {post.excerpt}
                        </p>
                      </div>
                    </div>

                    {/* Bottom Link Action */}
                    <div className="px-6 pb-6 border-t border-gray-50 dark:border-neutral-800 pt-4 flex items-center justify-between text-xs font-bold text-pcd-purple dark:text-pcd-yellow hover:text-pcd-purple-light dark:hover:text-pcd-yellow-hover transition-colors">
                      <div className="flex items-center space-x-2">
                        {post.author && (
                          <div className="w-6 h-6 rounded-full bg-pcd-purple/10 dark:bg-pcd-yellow/10 flex items-center justify-center font-bold text-[10px] text-pcd-purple dark:text-pcd-yellow uppercase">
                            {post.author.name.charAt(0)}
                          </div>
                        )}
                        <span className="text-gray-500 dark:text-neutral-400 font-medium">By {post.author?.name || "PCD Guide"}</span>
                      </div>
                      <Link href={`/blog/${post.slug.current}`} className="flex items-center space-x-1 group">
                        <span>Read Teaching</span>
                        <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                      </Link>
                    </div>

                  </article>
                ))}
              </div>
            )}
          </div>

        </div>
      </section>

    </div>
  );
}
