import { getGalleryCollectionBySlug } from '@/sanity/lib/client'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ChevronRight, Calendar, Image as ImageIcon } from 'lucide-react'
import CollectionView from './CollectionView'

interface CollectionDetailPageProps {
  params: {
    slug: string
  }
}

export const revalidate = 60 // Revalidate page every 60 seconds

export async function generateMetadata({ params }: CollectionDetailPageProps): Promise<import('next').Metadata> {
  const collection = await getGalleryCollectionBySlug(params.slug)
  if (!collection) {
    return { title: 'Gallery Not Found' }
  }
  return {
    title: collection.title,
    description: `Photos from ${collection.title} - a PCD gallery collection.`,
    alternates: { canonical: `/gallery/${params.slug}` },
    openGraph: collection.coverImageUrl ? { images: [collection.coverImageUrl] } : undefined,
  }
}

export default async function CollectionDetailPage({ params }: CollectionDetailPageProps) {
  const collection = await getGalleryCollectionBySlug(params.slug)

  if (!collection) {
    notFound()
  }

  return (
    <div className="bg-pcd-purple-dark min-h-screen pb-20 transition-colors duration-300">
      {/* Hero Header Section */}
      <section className="relative bg-pcd-purple/30 text-white px-4 py-16 md:py-20 text-center overflow-hidden border-b border-pcd-purple-light/20">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
        <div className="absolute top-1/2 left-1/4 w-72 h-72 rounded-full bg-pcd-yellow/5 blur-[80px] pointer-events-none" />

        <div className="relative max-w-4xl mx-auto z-10 text-left md:text-center">
          {/* Breadcrumbs */}
          <div className="flex items-center gap-1.5 text-xs text-white/50 mb-6 font-medium tracking-wider uppercase font-space">
            <Link href="/gallery" className="hover:text-pcd-yellow transition-colors">
              Gallery
            </Link>
            <ChevronRight size={12} className="text-white/30" />
            <span className="text-pcd-yellow">{collection.title}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-4 font-space uppercase">
            {collection.title}
          </h1>

          <div className="flex flex-wrap items-center md:justify-center gap-4 text-sm text-white/60">
            <div className="flex items-center gap-1.5 font-medium">
              <Calendar size={14} className="text-pcd-yellow" />
              <span>
                {new Date(collection.date).toLocaleDateString('default', {
                  month: 'long',
                  year: 'numeric',
                })}
              </span>
            </div>
            <div className="w-1.5 h-1.5 rounded-full bg-white/20 hidden sm:block" />
            <div className="flex items-center gap-1.5 font-medium">
              <ImageIcon size={14} className="text-pcd-yellow" />
              <span>
                {collection.images.length} {collection.images.length === 1 ? 'Photo' : 'Photos'}
              </span>
            </div>
          </div>
        </div>

        {/* Waves divider */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0] translate-y-[1px]">
          <svg className="relative block w-full h-[30px]" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V0C26.9,8.75,57.05,18.3,87.43,26.24,143,40.83,203.22,50.21,321.39,56.44Z" className="fill-pcd-purple-dark"></path>
          </svg>
        </div>
      </section>

      {/* Album Interactive Image Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <CollectionView images={collection.images} albumTitle={collection.title} />
      </div>
    </div>
  )
}
