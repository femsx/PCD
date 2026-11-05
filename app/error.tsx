"use client";

import { useEffect } from 'react';
import Link from 'next/link';
import { AlertTriangle, RotateCcw } from 'lucide-react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="bg-pcd-purple-dark min-h-[70vh] flex items-center justify-center px-4 py-24 text-center">
      <div className="max-w-xl">
        <div className="w-16 h-16 border border-red-400/40 bg-red-500/10 text-red-300 flex items-center justify-center mx-auto mb-8">
          <AlertTriangle size={28} />
        </div>
        <h1 className="text-4xl font-extrabold tracking-tight mb-4 font-space uppercase text-white">
          Something Went Wrong
        </h1>
        <p className="text-white/70 font-light mb-10">
          An unexpected error occurred while loading this page. Please try again, or head back to the homepage.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => reset()}
            className="bg-pcd-yellow text-pcd-purple font-space font-bold uppercase tracking-wider text-xs py-4 px-8 hover:bg-pcd-yellow-hover transition-all flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-4 h-4" /> Try Again
          </button>
          <Link
            href="/"
            className="border border-pcd-purple-light text-white font-space font-bold uppercase tracking-wider text-xs py-4 px-8 hover:border-pcd-yellow hover:text-pcd-yellow transition-all"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
