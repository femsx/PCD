import Link from 'next/link';
import { Compass, ArrowRight } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="bg-pcd-purple-dark min-h-[70vh] flex items-center justify-center px-4 py-24 text-center">
      <div className="max-w-xl">
        <div className="w-16 h-16 border border-pcd-purple-light bg-pcd-purple/40 text-pcd-yellow flex items-center justify-center mx-auto mb-8">
          <Compass size={28} />
        </div>
        <span className="text-xs font-bold text-pcd-yellow font-space uppercase tracking-widest mb-3 block">
          Error 404
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4 font-space uppercase text-white">
          Page Not Found
        </h1>
        <p className="text-white/70 font-light mb-10">
          Looks like this path isn&apos;t part of the journey. The page you&apos;re looking for may have moved or no longer exists.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/"
            className="bg-pcd-yellow text-pcd-purple font-space font-bold uppercase tracking-wider text-xs py-4 px-8 hover:bg-pcd-yellow-hover transition-all flex items-center justify-center gap-2"
          >
            Back to Home <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/contact"
            className="border border-pcd-purple-light text-white font-space font-bold uppercase tracking-wider text-xs py-4 px-8 hover:border-pcd-yellow hover:text-pcd-yellow transition-all"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
}
