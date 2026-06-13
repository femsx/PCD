"use client"

import { GalleryCollection } from '@/sanity/lib/client'
import { Calendar, FolderOpen, ArrowRight } from 'lucide-react'
import Link from 'next/link'

interface GalleryViewProps {
  initialCollections: GalleryCollection[]
}

export default function GalleryView({ initialCollections }: GalleryViewProps) {
  return (
    <div>
      {initialCollections.length === 0 ? (
        <div className="text-center py-20 bg-pcd-purple/30 rounded-none border border-pcd-purple-light/20 shadow-sm card-glow">
          <FolderOpen size={48} className="mx-auto text-white/20 mb-4 stroke-[1.5]" />
          <h3 className="text-xl font-bold text-white mb-2 font-space uppercase">No Albums Found</h3>
          <p className="text-white/60 font-light max-w-sm mx-auto text-sm">
            We are currently adding albums to our gallery. Please check back later!
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {initialCollections.map((col) => (
            <Link
              key={col._id}
              href={`/gallery/${col.slug.current}`}
              className="group bg-pcd-purple/30 rounded-none overflow-hidden border border-pcd-purple-light/20 shadow-sm hover:border-pcd-yellow/30 hover:shadow-xl transition-all duration-300 flex flex-col cursor-pointer card-glow animate-in fade-in duration-300"
            >
              {/* Cover Image Container */}
              <div className="relative aspect-[4/3] w-full bg-pcd-purple-dark/20 overflow-hidden border-b border-pcd-purple-light/20">
                {col.coverImageUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={col.coverImageUrl}
                    alt={col.title}
                    className="object-cover w-full h-full group-hover:scale-102 transition-transform duration-500"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center text-pcd-yellow/20">
                    <FolderOpen size={48} className="stroke-[1.5]" />
                  </div>
                )}
                
                {/* Image Count tag label */}
                <span className="absolute top-4 left-4 bg-pcd-yellow text-pcd-purple font-extrabold text-[10px] tracking-wider px-3 py-1.5 rounded-none font-space uppercase shadow-sm z-10">
                  {col.imageCount} {col.imageCount === 1 ? 'Photo' : 'Photos'}
                </span>

                {/* Overlaid Open Album Icon on Hover */}
                <div className="absolute inset-0 bg-pcd-purple-dark/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-none bg-pcd-yellow text-pcd-purple flex items-center justify-center shadow-lg transform scale-90 group-hover:scale-100 transition-all duration-300">
                    <FolderOpen size={18} />
                  </div>
                </div>
              </div>

              {/* Title & Metadata details */}
              <div className="p-6 flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-bold text-white group-hover:text-pcd-yellow transition-colors mb-2 font-space uppercase">
                    {col.title}
                  </h3>
                  <p className="text-white/60 text-xs font-light leading-relaxed mb-4">
                    Click to view the full photo collection from this album.
                  </p>
                </div>
                
                <div className="flex items-center justify-between text-xs text-white/40 border-t border-pcd-purple-light/20 pt-4">
                  <div className="flex items-center gap-1.5 font-medium">
                    <Calendar size={13} />
                    <span>
                      {new Date(col.date).toLocaleDateString('default', {
                        month: 'long',
                        year: 'numeric',
                      })}
                    </span>
                  </div>
                  <span className="text-pcd-yellow font-space font-bold uppercase tracking-wider text-[10px] flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    View Album <ArrowRight size={12} />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}

