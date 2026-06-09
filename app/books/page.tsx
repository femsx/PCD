"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  BookOpen, 
  Download, 
  ExternalLink, 
  Search, 
  ArrowRight,
  Book,
  FileText,
  User,
  Quote,
  Compass,
  Briefcase
} from 'lucide-react';
import { PortableText } from '@portabletext/react';
import { getBooks, Book as BookType } from '@/sanity/lib/client';

export default function Books() {
  const [books, setBooks] = useState<BookType[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Books');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchBooks() {
      try {
        const data = await getBooks();
        setBooks(data);
      } catch (err) {
        console.error("Failed to load books:", err);
      } finally {
        setIsLoading(false);
      }
    }
    fetchBooks();
  }, []);

  // Filter books
  const filteredBooks = books.filter(book => {
    const titleMatch = book.title.toLowerCase().includes(searchQuery.toLowerCase());
    const subtitleMatch = book.subtitle ? book.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) : false;
    const authorMatch = book.author.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSearch = titleMatch || subtitleMatch || authorMatch;
    
    const matchesCategory = 
      selectedCategory === 'All Books' || 
      book.category.toLowerCase() === selectedCategory.toLowerCase();

    return matchesSearch && matchesCategory;
  });

  const categories = ['All Books', 'Vocational Identity', 'Marketplace Theology', 'Spiritual Growth'];

  // Helper to map category names to icons
  const getCategoryIcon = (category: string) => {
    switch(category) {
      case 'Vocational Identity':
        return <Compass className="w-4 h-4 text-pcd-yellow" />;
      case 'Marketplace Theology':
        return <Briefcase className="w-4 h-4 text-pcd-yellow" />;
      default:
        return <BookOpen className="w-4 h-4 text-pcd-yellow" />;
    }
  };

  const manualList = [
    {
      title: "PCD Identity & Purpose Workbook",
      description: "A comprehensive 30-page study manual containing self-discovery worksheets, journaling prompts, and scripture mappings to draft your Personal Purpose Statement.",
      pages: "32 pages",
      format: "PDF (Digital Workbook)",
      downloadUrl: "#"
    },
    {
      title: "10-Day Strategic Career Planner",
      description: "A step-by-step workbook outlining the alignment matrix, resume crafting keys, LinkedIn optimization worksheets, and networking templates.",
      pages: "18 pages",
      format: "PDF (Action Guide)",
      downloadUrl: "#"
    }
  ];

  return (
    <div className="bg-pcd-purple-dark min-h-screen text-white transition-colors duration-300 pb-16 md:pb-0">
      
      {/* 1. Page Hero Banner */}
      <section className="relative bg-pcd-purple/30 text-white overflow-hidden py-24 lg:py-32 border-b border-pcd-purple-light/20">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:30px_30px]" />
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-pcd-yellow/5 rounded-full blur-3xl pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="inline-block bg-pcd-yellow/10 border border-pcd-yellow/20 text-pcd-yellow px-4 py-1.5 rounded-none text-xs font-bold tracking-widest uppercase mb-6 font-space">
            Equipping Through Knowledge & Reading
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white mb-6 font-space uppercase">
            Recommended <span className="text-gradient-gold">Books</span>
          </h1>
          <p className="max-w-3xl mx-auto text-lg sm:text-xl text-white/80 leading-relaxed font-light">
            A carefully curated library of texts, devotionals, and study manuals recommended by PCD guides to support your spiritual growth and marketplace roadmap.
          </p>
        </div>
      </section>

      {/* 2. Literary Quote Block */}
      <section className="py-12 bg-pcd-purple/10 border-b border-pcd-purple-light/10">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="relative p-8 border border-pcd-purple-light/25 bg-pcd-purple-dark/50 inline-block shadow-inner">
            <Quote className="absolute top-4 left-6 text-pcd-yellow/10 w-16 h-16 pointer-events-none stroke-[2]" />
            <p className="relative z-10 text-base sm:text-lg italic text-white/80 leading-relaxed max-w-2xl mx-auto font-light">
              "The reading of all good books is like a conversation with the finest minds of past centuries."
            </p>
            <span className="block mt-3 text-xs font-space text-pcd-yellow uppercase tracking-widest font-bold">— René Descartes</span>
          </div>
        </div>
      </section>

      {/* 3. Recommended Books Library Grid */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-pcd-yellow font-bold uppercase tracking-widest text-xs font-space">CURATED READINGS</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1 font-space uppercase">The PCD Library</h2>
          <div className="w-12 h-0.5 bg-gradient-gold mx-auto mt-4" />
        </div>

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
              placeholder="Search library..." 
              className="w-full pl-10 pr-4 py-2 bg-pcd-purple-dark border border-pcd-purple-light/40 text-white placeholder-white/40 focus:outline-none focus:border-pcd-yellow text-sm rounded-none"
            />
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/40 w-4 h-4" />
          </div>
        </div>

        {/* Books Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            {[1, 2].map((n) => (
              <div key={n} className="bg-pcd-purple/30 rounded-none h-96 border border-pcd-purple-light/20 animate-pulse card-glow" />
            ))}
          </div>
        ) : filteredBooks.length === 0 ? (
          <div className="bg-pcd-purple/30 rounded-none p-12 text-center border border-pcd-purple-light/20 max-w-md mx-auto card-glow">
            <BookOpen className="w-12 h-12 text-white/20 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-white mb-2 font-space uppercase">No Books Found</h3>
            <p className="text-white/60 text-xs font-light">
              Try adjusting your filters or search keywords to find the desired books.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            {filteredBooks.map((book) => (
              <div 
                key={book._id}
                className="bg-pcd-purple/30 rounded-none p-6 lg:p-8 border border-pcd-purple-light/20 hover:border-pcd-yellow/40 hover:shadow-2xl transition-all duration-300 flex flex-col sm:flex-row gap-6 card-glow"
              >
                {/* Cover Book Mockup */}
                <div className="sm:w-1/3 relative aspect-[3/4] bg-pcd-purple-dark border border-pcd-purple-light/40 flex-shrink-0 flex items-center justify-center overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img 
                    src={book.coverImageUrl || "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=400&q=80"} 
                    alt={book.title} 
                    className="w-full h-full object-cover opacity-80 filter saturate-50 hover:opacity-100 hover:scale-[1.03] transition-all duration-500" 
                  />
                  <div className="absolute top-3 left-3 w-7 h-7 bg-pcd-purple-dark/80 backdrop-blur-md rounded-none flex items-center justify-center border border-pcd-purple-light/30 shadow-md">
                    <Book className="w-3.5 h-3.5 text-pcd-yellow" />
                  </div>
                </div>

                {/* Book Info */}
                <div className="sm:w-2/3 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-1.5 text-pcd-yellow text-[10px] font-space font-bold uppercase tracking-widest mb-2">
                      {getCategoryIcon(book.category)} {book.category}
                    </div>
                    <h3 className="text-xl font-bold text-white font-space uppercase tracking-wide leading-snug">
                      {book.title}
                    </h3>
                    {book.subtitle && (
                      <h4 className="text-[11px] font-space text-pcd-yellow/80 uppercase tracking-widest mt-0.5 mb-1 font-light leading-snug">
                        {book.subtitle}
                      </h4>
                    )}
                    <h4 className="text-[10px] font-space text-white/50 uppercase tracking-widest mt-1 mb-3">
                      By {book.author}
                    </h4>
                    <div className="text-white/70 text-xs sm:text-sm leading-relaxed font-light mb-4 prose prose-invert prose-sm">
                      <PortableText value={book.description} />
                    </div>
                  </div>

                  <div className="pt-4 border-t border-pcd-purple-light/20 flex flex-wrap gap-2 items-center justify-between mt-auto">
                    {book.workbookUrl && book.workbookUrl !== '#' ? (
                      <a 
                        href={book.workbookUrl}
                        download
                        className="px-3 py-2 bg-pcd-purple-dark hover:bg-white/10 text-white/80 border border-pcd-purple-light/20 text-[9px] tracking-wider font-space uppercase transition-all rounded-none flex items-center justify-center gap-1"
                      >
                        <Download size={10} /> Workbook
                      </a>
                    ) : (
                      <span className="text-[10px] text-white/40 uppercase tracking-wider font-space">
                        Required Reading
                      </span>
                    )}
                    
                    {book.purchaseUrl && (
                      <a 
                        href={book.purchaseUrl} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="px-3.5 py-2 bg-pcd-yellow text-pcd-purple hover:bg-pcd-yellow-hover font-space font-bold text-[10px] uppercase tracking-widest transition-colors flex items-center justify-center gap-1.5 border border-pcd-yellow/20"
                      >
                        Buy Book <ExternalLink size={10} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 4. Free Study Manuals & Guides Section */}
      <section className="py-20 bg-pcd-purple-dark border-t border-pcd-purple-light/10 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(253,215,0,0.03),transparent_40%)]" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <span className="text-pcd-yellow font-bold uppercase tracking-widest text-xs font-space">FREE RESOURCES</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1 font-space uppercase">Study Manuals & Workbooks</h2>
            <div className="w-12 h-0.5 bg-gradient-gold mx-auto mt-4" />
            <p className="text-white/70 text-sm max-w-lg mx-auto mt-4 font-light">
              Download our official PDF worksheets and roadmap frameworks to guide your self-study sessions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {manualList.map((item, idx) => (
              <div 
                key={idx}
                className="bg-pcd-purple/30 backdrop-blur-md rounded-none p-6 sm:p-8 border border-pcd-purple-light/20 hover:border-pcd-yellow/30 transition-all duration-300 flex flex-col justify-between card-glow"
              >
                <div>
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-10 h-10 rounded-none bg-pcd-purple-dark border border-pcd-purple-light flex items-center justify-center text-pcd-yellow">
                      <FileText className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white font-space uppercase tracking-wide">{item.title}</h3>
                      <span className="text-[10px] text-white/50 uppercase tracking-widest font-space">{item.pages} &bull; {item.format}</span>
                    </div>
                  </div>
                  
                  <p className="text-white/70 text-sm leading-relaxed mb-6 font-light">
                    {item.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-pcd-purple-light/20 flex justify-end">
                  <a 
                    href={item.downloadUrl}
                    className="px-6 py-2.5 bg-pcd-yellow text-pcd-purple font-space font-bold uppercase tracking-wider text-[10px] rounded-none hover:bg-pcd-yellow-hover active:scale-[0.98] transition-all text-center shadow-md flex items-center gap-1.5 border border-pcd-yellow/20"
                  >
                    <Download size={12} /> Download PDF
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Footer CTA */}
      <section className="relative bg-gradient-to-br from-pcd-purple-dark to-pcd-purple text-white py-20 text-center overflow-hidden border-t border-pcd-purple-light/20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(253,215,0,0.1),transparent_60%)]" />
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-6 font-space uppercase">
            Have a Book Recommendation?
          </h2>
          <p className="text-lg text-white/80 max-w-2xl mx-auto mb-8 font-light">
            We are constantly expanding our curated lists to support young leaders globally. Share your inspiring books or articles with our team.
          </p>
          <div className="flex justify-center">
            <Link 
              href="/contact" 
              className="bg-pcd-yellow text-pcd-purple font-space font-bold uppercase tracking-wider text-xs py-4 px-10 rounded-none hover:bg-pcd-yellow-hover hover:scale-[1.02] active:scale-[0.98] transition-all shadow-xl flex items-center space-x-2 border border-pcd-yellow/20"
            >
              <span>Contact Our Librarians</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
