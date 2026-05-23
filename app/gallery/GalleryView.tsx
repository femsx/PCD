"use client"

import { useState, useEffect, useCallback } from 'react'
import { GalleryItem } from '@/sanity/lib/client'
import { 
  X, 
  ChevronLeft, 
  ChevronRight, 
  Calendar, 
  Maximize2, 
  Image as ImageIcon 
} from 'lucide-react'

interface GalleryViewProps {
  initialItems: GalleryItem[]
}

const CATEGORIES = ['All', 'Cohorts', 'Seminars', 'Retreats', 'Community'] as const

export default function GalleryView({ initialItems }: GalleryViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All')
  const [activeIdx, setActiveIdx] = useState<number | null>(null)

  // Filter items based on selected category tab
  const filteredItems = initialItems.filter(item => 
    selectedCategory === 'All' ? true : item.category === selectedCategory
  )

  // Lightbox handlers
  const handleClose = useCallback(() => {
    setActiveIdx(null)
  }, [])

  const handlePrev = useCallback(() => {
    if (activeIdx === null) return
    setActiveIdx((prevIdx) => (prevIdx === null ? null : (prevIdx - 1 + filteredItems.length) % filteredItems.length))
  }, [activeIdx, filteredItems.length])

  const handleNext = useCallback(() => {
    if (activeIdx === null) return
    setActiveIdx((prevIdx) => (prevIdx === null ? null : (prevIdx + 1) % filteredItems.length))
  }, [activeIdx, filteredItems.length])

  // Keypress event listener (Esc, Left, Right)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activeIdx === null) return
      if (e.key === 'Escape') handleClose()
      if (e.key === 'ArrowLeft') handlePrev()
      if (e.key === 'ArrowRight') handleNext()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [activeIdx, handleClose, handlePrev, handleNext])

  // Disable page scroll when lightbox is active
  useEffect(() => {
    if (activeIdx !== null) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [activeIdx])

  const currentItem = activeIdx !== null ? filteredItems[activeIdx] : null

  return (
    <div>
      {/* Category Tabs / Filters */}
      <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
        {CATEGORIES.map((category) => {
          const isActive = selectedCategory === category
          return (
            <button
              key={category}
              onClick={() => {
                setSelectedCategory(category)
                setActiveIdx(null) // Reset lightbox index if category changes
              }}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 border ${
                isActive
                  ? 'bg-pcd-purple border-pcd-purple text-white shadow-lg shadow-pcd-purple/20'
                  : 'bg-white dark:bg-neutral-900 border-gray-200 dark:border-neutral-800 text-gray-600 dark:text-neutral-350 hover:border-pcd-purple/35 dark:hover:border-pcd-yellow/35 hover:text-pcd-purple dark:hover:text-pcd-yellow'
              }`}
            >
              {category}
            </button>
          )
        })}
      </div>

      {/* Grid of Images */}
      {filteredItems.length === 0 ? (
        <div className="text-center py-20 bg-white dark:bg-neutral-900 rounded-3xl border border-gray-100 dark:border-neutral-800 shadow-sm">
          <ImageIcon size={48} className="mx-auto text-gray-300 dark:text-neutral-600 mb-4 stroke-[1.5]" />
          <h3 className="text-xl font-bold text-pcd-purple-dark dark:text-neutral-100 mb-2">No Images Found</h3>
          <p className="text-gray-500 dark:text-neutral-400 font-light max-w-sm mx-auto">
            We are currently adding photos to the {selectedCategory} category. Please check back later!
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item, index) => (
            <div
              key={item._id}
              onClick={() => setActiveIdx(index)}
              className="group bg-white dark:bg-neutral-900 rounded-3xl overflow-hidden border border-gray-100 dark:border-neutral-800 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col cursor-pointer"
            >
              {/* Image Container */}
              <div className="relative aspect-[4/3] w-full bg-pcd-purple-dark/5 overflow-hidden">
                {item.imageUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center text-pcd-purple/10 dark:text-pcd-yellow/10">
                    <ImageIcon size={48} className="stroke-[1.5]" />
                  </div>
                )}
                
                {/* Category tag label */}
                <span className="absolute top-4 left-4 bg-pcd-yellow text-pcd-purple font-extrabold text-xs px-3 py-1.5 rounded-full shadow-sm">
                  {item.category}
                </span>

                {/* Overlaid Zoom Icon on Hover */}
                <div className="absolute inset-0 bg-pcd-purple-dark/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-white/90 text-pcd-purple flex items-center justify-center shadow-lg transform scale-90 group-hover:scale-100 transition-all duration-300">
                    <Maximize2 size={20} />
                  </div>
                </div>
              </div>

              {/* Title & Metadata details */}
              <div className="p-6 flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-bold text-pcd-purple-dark dark:text-neutral-100 group-hover:text-pcd-purple dark:group-hover:text-pcd-yellow transition-colors mb-2 line-clamp-1">
                    {item.title}
                  </h3>
                  {item.description && (
                    <p className="text-gray-500 dark:text-neutral-400 text-sm font-light leading-relaxed line-clamp-2 mb-4">
                      {item.description}
                    </p>
                  )}
                </div>
                
                <div className="flex items-center gap-1.5 text-xs text-gray-400 dark:text-neutral-500 font-medium border-t border-gray-50 dark:border-neutral-800 pt-4">
                  <Calendar size={13} />
                  <span>
                    {new Date(item.date).toLocaleDateString('default', {
                      month: 'long',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Lightbox Modal Overlay */}
      {currentItem && activeIdx !== null && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-sm p-4 sm:p-6 md:p-10 transition-opacity duration-300">
          
          {/* Close Backdrop */}
          <div className="absolute inset-0 cursor-default" onClick={handleClose} />

          {/* Core Lightbox Container */}
          <div className="relative w-full max-w-5xl bg-white dark:bg-neutral-900 rounded-3xl overflow-hidden shadow-2xl z-10 flex flex-col md:flex-row h-auto max-h-[85vh] md:h-[650px] animate-in fade-in zoom-in-95 duration-200">
            
            {/* 1. Left Side: Photo Frame */}
            <div className="relative flex-grow bg-black flex items-center justify-center group h-[300px] md:h-full md:w-3/5">
              {currentItem.imageUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={currentItem.imageUrl}
                  alt={currentItem.title}
                  className="object-contain w-full h-full max-h-full"
                />
              ) : (
                <div className="text-white/20">
                  <ImageIcon size={64} className="stroke-[1.5]" />
                </div>
              )}

              {/* Navigation controls inside image container */}
              <button
                onClick={handlePrev}
                aria-label="Previous photo"
                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/40 text-white flex items-center justify-center hover:bg-black/60 active:scale-95 transition-all"
              >
                <ChevronLeft size={24} />
              </button>
              <button
                onClick={handleNext}
                aria-label="Next photo"
                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/40 text-white flex items-center justify-center hover:bg-black/60 active:scale-95 transition-all"
              >
                <ChevronRight size={24} />
              </button>
            </div>

            {/* 2. Right Side: Meta Details Panel */}
            <div className="w-full md:w-2/5 p-6 sm:p-8 flex flex-col justify-between bg-white dark:bg-neutral-900 h-[250px] md:h-full overflow-y-auto border-t md:border-t-0 md:border-l border-gray-100 dark:border-neutral-800">
              
              {/* Header Details */}
              <div>
                <div className="flex items-center justify-between gap-4 mb-4">
                  <span className="inline-flex px-3 py-1 rounded-full text-xs font-bold bg-pcd-purple/5 dark:bg-pcd-yellow/10 text-pcd-purple dark:text-pcd-yellow border border-pcd-purple/10 dark:border-neutral-800">
                    {currentItem.category}
                  </span>
                  
                  {/* Close modal button */}
                  <button
                    onClick={handleClose}
                    aria-label="Close Lightbox"
                    className="p-1 rounded-full text-gray-400 hover:bg-gray-100 dark:hover:bg-neutral-850 hover:text-gray-800 dark:hover:text-neutral-100 transition-colors"
                  >
                    <X size={20} />
                  </button>
                </div>

                <h2 className="text-xl sm:text-2xl font-bold text-pcd-purple-dark dark:text-neutral-105 mb-4 leading-tight">
                  {currentItem.title}
                </h2>
                
                {currentItem.description && (
                  <p className="text-gray-600 dark:text-neutral-350 text-sm font-light leading-relaxed mb-6">
                    {currentItem.description}
                  </p>
                )}
              </div>

              {/* Bottom Footer Details */}
              <div className="border-t border-gray-100 dark:border-neutral-800 pt-6">
                <div className="flex items-center gap-2 text-xs text-gray-400 dark:text-neutral-500 font-medium mb-4">
                  <Calendar size={14} />
                  <span>
                    Taken on{' '}
                    {new Date(currentItem.date).toLocaleDateString('default', {
                      month: 'long',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </span>
                </div>
                
                {/* Index Indicator */}
                <div className="text-xs text-gray-500 dark:text-neutral-450 font-semibold flex items-center justify-between">
                  <span>Photo Detail</span>
                  <span>
                    {activeIdx + 1} of {filteredItems.length}
                  </span>
                </div>
              </div>

            </div>

          </div>
        </div>
      )}
    </div>
  )
}
