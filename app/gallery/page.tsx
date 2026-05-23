import { getGalleryItems } from '@/sanity/lib/client'
import GalleryView from './GalleryView'
import { Image as ImageIcon } from 'lucide-react'

export const revalidate = 60 // Revalidate page every 60 seconds

export default async function GalleryPage() {
  const items = await getGalleryItems()

  return (
    <div className="bg-pcd-cream dark:bg-neutral-950 min-h-screen pb-20 transition-colors duration-300">
      
      {/* Hero Banner Header */}
      <section className="relative bg-gradient-to-br from-pcd-purple-dark via-pcd-purple to-pcd-purple-light text-white px-4 py-20 md:py-24 text-center overflow-hidden">
        {/* Subtle decorative grid/overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
        <div className="absolute inset-0 bg-radial-gradient-to-t from-pcd-purple-dark/80 via-transparent to-transparent pointer-events-none" />
        
        {/* Glowing abstract background circles */}
        <div className="absolute top-1/2 left-1/4 w-72 h-72 rounded-full bg-pcd-yellow/10 blur-[80px] pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-72 h-72 rounded-full bg-pcd-purple-light/40 blur-[80px] pointer-events-none" />

        <div className="relative max-w-4xl mx-auto z-10">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase bg-pcd-yellow/10 text-pcd-yellow border border-pcd-yellow/20 mb-6">
            <ImageIcon size={14} /> Shared Memories & Milestones
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-6">
            Our <span className="text-pcd-yellow">Journey</span> in Focus
          </h1>
          <p className="text-base sm:text-lg text-pcd-white/80 max-w-2xl mx-auto font-light leading-relaxed">
            A visual record of our global community. Explore photos from retreats, live seminars, cohort discussions, and mentorship roundtables across the world.
          </p>
        </div>

        {/* Waves divider */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0] translate-y-[1px]">
          <svg className="relative block w-full h-[30px]" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V0C26.9,8.75,57.05,18.3,87.43,26.24,143,40.83,203.22,50.21,321.39,56.44Z" className="fill-[#FAF9F6] dark:fill-[#0a0a0a]"></path>
          </svg>
        </div>
      </section>

      {/* Gallery Core Interactive Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <GalleryView initialItems={items} />
      </div>
      
    </div>
  )
}
