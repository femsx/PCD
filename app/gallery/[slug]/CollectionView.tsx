"use client"

import { useState, useEffect, useCallback } from 'react'
import { 
  X, 
  ChevronLeft, 
  ChevronRight, 
  Maximize2, 
  Image as ImageIcon,
  Download
} from 'lucide-react'

interface AlbumImage {
  url: string
  caption?: string
  alt?: string
}

interface CollectionViewProps {
  images: AlbumImage[]
  albumTitle: string
}

export default function CollectionView({ images, albumTitle }: CollectionViewProps) {
  const [activeIdx, setActiveIdx] = useState<number | null>(null)

  // Lightbox handlers
  const handleClose = useCallback(() => {
    setActiveIdx(null)
  }, [])

  const handlePrev = useCallback(() => {
    if (activeIdx === null) return
    setActiveIdx((prevIdx) => (prevIdx === null ? null : (prevIdx - 1 + images.length) % images.length))
  }, [activeIdx, images.length])

  const handleNext = useCallback(() => {
    if (activeIdx === null) return
    setActiveIdx((prevIdx) => (prevIdx === null ? null : (prevIdx + 1) % images.length))
  }, [activeIdx, images.length])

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

  const currentImage = activeIdx !== null ? images[activeIdx] : null

  return (
    <div>
      {/* Grid of Images */}
      {images.length === 0 ? (
        <div className="text-center py-20 bg-pcd-purple/30 rounded-none border border-pcd-purple-light/20 shadow-sm card-glow animate-in fade-in">
          <ImageIcon size={48} className="mx-auto text-white/20 mb-4 stroke-[1.5]" />
          <h3 className="text-xl font-bold text-white mb-2 font-space uppercase">No Images Found</h3>
          <p className="text-white/60 font-light max-w-sm mx-auto text-sm">
            This album is currently empty. Please check back later!
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((img, index) => (
            <div
              key={img.url + index}
              onClick={() => setActiveIdx(index)}
              className="group bg-pcd-purple/30 rounded-none overflow-hidden border border-pcd-purple-light/20 shadow-sm hover:border-pcd-yellow/30 hover:shadow-xl transition-all duration-300 flex flex-col cursor-pointer card-glow animate-in fade-in duration-300"
            >
              {/* Image Container */}
              <div className="relative aspect-[4/3] w-full bg-pcd-purple-dark/20 overflow-hidden">
                {img.url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={img.url}
                    alt={img.alt || img.caption || albumTitle}
                    loading="lazy"
                    className="object-cover w-full h-full group-hover:scale-102 transition-transform duration-500"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center text-pcd-yellow/20">
                    <ImageIcon size={48} className="stroke-[1.5]" />
                  </div>
                )}

                {/* Overlaid Zoom Icon on Hover */}
                <div className="absolute inset-0 bg-pcd-purple-dark/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-none bg-pcd-yellow text-pcd-purple flex items-center justify-center shadow-lg transform scale-90 group-hover:scale-100 transition-all duration-300">
                    <Maximize2 size={18} />
                  </div>
                </div>
              </div>

              {/* Title & Metadata details */}
              <div className="p-4 flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="text-sm font-semibold text-white group-hover:text-pcd-yellow transition-colors line-clamp-1 font-space uppercase">
                    {img.caption || `Image #${index + 1}`}
                  </h3>
                  {img.alt && img.alt !== img.caption && (
                    <p className="text-white/60 text-xs font-light leading-relaxed line-clamp-1 mt-1">
                      {img.alt}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Lightbox Modal Overlay */}
      {currentImage && activeIdx !== null && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-sm p-4 sm:p-6 md:p-10 transition-opacity duration-300 animate-in fade-in">
          
          {/* Close Backdrop */}
          <div className="absolute inset-0 cursor-default" onClick={handleClose} />

          {/* Core Lightbox Container */}
          <div className="relative w-full max-w-5xl bg-pcd-purple-dark rounded-none overflow-hidden border border-pcd-purple-light/35 shadow-2xl z-10 flex flex-col md:flex-row h-auto max-h-[85vh] md:h-[650px] animate-in zoom-in-95 duration-200">
            
            {/* 1. Left Side: Photo Frame */}
            <div className="relative flex-grow bg-black flex items-center justify-center group h-[300px] md:h-full md:w-3/5">
              {currentImage.url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={currentImage.url}
                  alt={currentImage.alt || currentImage.caption || albumTitle}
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
                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-none bg-black/40 text-white flex items-center justify-center hover:bg-black/60 active:scale-95 transition-all"
              >
                <ChevronLeft size={24} />
              </button>
              <button
                onClick={handleNext}
                aria-label="Next photo"
                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-none bg-black/40 text-white flex items-center justify-center hover:bg-black/60 active:scale-95 transition-all"
              >
                <ChevronRight size={24} />
              </button>
            </div>

            {/* 2. Right Side: Meta Details Panel */}
            <div className="w-full md:w-2/5 p-6 sm:p-8 flex flex-col justify-between bg-pcd-purple/40 h-[250px] md:h-full overflow-y-auto border-t md:border-t-0 md:border-l border-pcd-purple-light/20">
              
              {/* Header Details */}
              <div>
                <div className="flex items-center justify-between gap-4 mb-4">
                  <span className="inline-flex px-3 py-1 rounded-none text-xs font-bold bg-pcd-yellow/10 text-pcd-yellow border border-pcd-yellow/20 font-space uppercase">
                    {albumTitle}
                  </span>
                  
                  {/* Close modal button */}
                  <button
                    onClick={handleClose}
                    aria-label="Close Lightbox"
                    className="p-1 rounded-none text-white/40 hover:bg-pcd-purple-dark hover:text-white transition-colors"
                  >
                    <X size={20} />
                  </button>
                </div>

                <h2 className="text-xl sm:text-2xl font-bold text-white mb-4 leading-tight font-space uppercase">
                  {currentImage.caption || `Image #${activeIdx + 1}`}
                </h2>
                
                {currentImage.alt && currentImage.alt !== currentImage.caption && (
                  <p className="text-white/70 text-sm font-light leading-relaxed mb-6">
                    {currentImage.alt}
                  </p>
                )}
              </div>

              {/* Bottom Footer Details */}
              <div className="border-t border-pcd-purple-light/25 pt-6 flex flex-col gap-4">
                {/* Index Indicator */}
                <div className="text-xs text-white/50 font-semibold flex items-center justify-between font-space uppercase tracking-wider">
                  <span>Photo Detail</span>
                  <span>
                    {activeIdx + 1} of {images.length}
                  </span>
                </div>

                <a
                  href={currentImage.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  download
                  className="mt-2 inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 border border-pcd-yellow text-pcd-yellow font-bold font-space text-[10px] tracking-wider uppercase hover:bg-pcd-yellow hover:text-pcd-purple transition-all duration-300"
                >
                  <Download size={14} /> Download High-Res
                </a>
              </div>

            </div>

          </div>
        </div>
      )}
    </div>
  )
}
