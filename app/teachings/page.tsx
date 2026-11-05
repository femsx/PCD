import type { Metadata } from 'next';
import { Youtube, Headphones, ArrowUpRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Teachings',
  description: 'Access PCD teachings on Spotify and YouTube.',
  alternates: { canonical: '/teachings' },
};

// TODO: Replace these placeholders with the real PCD channel links.
const TEACHING_CHANNELS = {
  spotify: 'https://open.spotify.com',
  youtube: 'https://www.youtube.com',
};

const channels = [
  {
    key: 'spotify',
    label: 'Listen',
    title: 'Spotify',
    description: 'Listen to our teachings on Spotify, wherever you are, whenever you need them.',
    cta: 'Access our teachings on Spotify',
    href: TEACHING_CHANNELS.spotify,
    icon: Headphones,
  },
  {
    key: 'youtube',
    label: 'Watch',
    title: 'YouTube',
    description: 'Watch our teachings on YouTube and catch up on the full series.',
    cta: 'Access our teachings on YouTube',
    href: TEACHING_CHANNELS.youtube,
    icon: Youtube,
  },
];

export default function Teachings() {
  return (
    <div className="bg-pcd-purple-dark min-h-screen text-white transition-colors duration-300 pb-16 md:pb-0">

      {/* Page Hero Banner */}
      <section className="relative bg-pcd-purple/30 text-white overflow-hidden py-24 lg:py-32 border-b border-pcd-purple-light/20">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:30px_30px]" />
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-pcd-yellow/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="inline-block bg-pcd-yellow/10 border border-pcd-yellow/20 text-pcd-yellow px-4 py-1.5 rounded-none text-xs font-bold tracking-widest uppercase mb-6 font-space">
            Spiritual Wisdom &amp; Professional Action
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white mb-6 font-space uppercase">
            Faith-Driven <span className="text-gradient-gold">Teachings</span>
          </h1>
          <p className="max-w-3xl mx-auto text-lg sm:text-xl text-white/80 leading-relaxed font-light">
            Our teachings are available on Spotify and YouTube. Choose the platform that works best for you.
          </p>
        </div>
      </section>

      {/* Channel Cards */}
      <section className="py-20 md:py-28 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="text-pcd-yellow font-bold uppercase tracking-widest text-xs font-space">Where to find us</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1 font-space uppercase">Access Our Teachings</h2>
          <div className="w-12 h-0.5 bg-gradient-gold mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {channels.map(({ key, label, title, description, cta, href, icon: Icon }) => (
            <a
              key={key}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between bg-pcd-purple/30 rounded-none p-8 lg:p-10 border border-pcd-purple-light/20 hover:border-pcd-yellow/40 hover:shadow-2xl transition-all duration-300 card-glow"
            >
              <div>
                <div className="w-14 h-14 bg-pcd-purple-dark border border-pcd-purple-light text-pcd-yellow flex items-center justify-center mb-8 group-hover:bg-pcd-yellow group-hover:text-pcd-purple group-hover:border-transparent transition-all duration-300 rounded-none">
                  <Icon size={26} />
                </div>
                <span className="text-xs font-bold text-pcd-yellow font-space uppercase tracking-widest mb-2 block">
                  {label}
                </span>
                <h3 className="text-2xl font-bold text-white mb-4 font-space group-hover:text-pcd-yellow transition-colors duration-300 uppercase tracking-wide">
                  {title}
                </h3>
                <p className="text-white/70 leading-relaxed mb-8 font-light text-sm sm:text-base">
                  {description}
                </p>
              </div>
              <div className="flex items-center gap-2 text-pcd-yellow font-space font-semibold text-xs group-hover:gap-3 transition-all duration-300 uppercase tracking-widest">
                {cta} <ArrowUpRight size={14} />
              </div>
            </a>
          ))}
        </div>
      </section>

    </div>
  );
}
