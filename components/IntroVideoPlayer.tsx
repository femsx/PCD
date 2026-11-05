"use client";

import { useState } from 'react';
import { Play } from 'lucide-react';

/** Extracts a YouTube video ID from watch, share, shorts or embed URLs. */
function getYouTubeId(url: string): string | null {
  try {
    const u = new URL(url);
    if (u.hostname === 'youtu.be') return u.pathname.slice(1) || null;
    if (u.hostname.endsWith('youtube.com')) {
      if (u.pathname === '/watch') return u.searchParams.get('v');
      const m = u.pathname.match(/^\/(embed|shorts|live)\/([^/?]+)/);
      if (m) return m[2];
    }
  } catch {
    // fall through
  }
  return null;
}

export default function IntroVideoPlayer({ videoUrl }: { videoUrl?: string }) {
  const [playing, setPlaying] = useState(false);
  const videoId = videoUrl ? getYouTubeId(videoUrl) : null;

  return (
    <div className="group relative rounded-none overflow-hidden aspect-video shadow-2xl bg-pcd-purple border border-pcd-purple-light/30">
      {playing && videoId ? (
        <iframe
          className="absolute inset-0 w-full h-full"
          src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
          title="What is PCD?"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <>
          <div className="absolute inset-0 bg-gradient-to-tr from-pcd-purple-dark via-pcd-purple/90 to-pcd-purple-dark opacity-90 group-hover:opacity-85 transition-opacity duration-300" />
          <div className="absolute inset-0 bg-[radial-gradient(#ffffff03_1px,transparent_1px)] bg-[size:20px_20px]" />

          <div className="absolute top-6 left-6 text-lg font-space font-bold tracking-widest text-white/20 uppercase">
            PCD 2.0
          </div>

          <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
            {videoId ? (
              <>
                <button
                  onClick={() => setPlaying(true)}
                  aria-label="Play video"
                  className="w-20 h-20 rounded-none bg-pcd-yellow text-pcd-purple flex items-center justify-center shadow-lg hover:scale-105 active:scale-95 transition-all duration-300 relative border border-pcd-yellow/20"
                >
                  <Play size={24} className="ml-1 relative fill-current" />
                </button>
                <span className="mt-6 text-xs font-space font-semibold tracking-widest text-white/70 uppercase">
                  Click to Watch Introduction
                </span>
              </>
            ) : (
              <>
                <div className="w-20 h-20 bg-pcd-purple-dark/60 text-white/40 border border-pcd-purple-light/30 flex items-center justify-center">
                  <Play size={24} className="ml-1 fill-current" />
                </div>
                <span className="mt-6 text-xs font-space font-semibold tracking-widest text-white/50 uppercase">
                  Introduction Video Coming Soon
                </span>
              </>
            )}
          </div>
        </>
      )}
    </div>
  );
}
