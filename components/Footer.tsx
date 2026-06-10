import Link from 'next/link';
import PcdLogo from '@/components/PcdLogo';

// Edit these URLs to update the social media channels for the website
const SOCIAL_LINKS = {
  instagram: 'https://instagram.com/pcd_global',
  twitter: 'https://twitter.com/pcd_global',
  facebook: 'https://facebook.com/pcd_global',
};

export default function Footer() {
  return (
    <footer className="bg-pcd-purple-dark text-white pt-16 pb-24 md:pb-12 border-t border-pcd-purple-light/20 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          {/* Column 1: Brand */}
          <div className="space-y-4">
            <Link href="/" className="inline-block">
              <PcdLogo height={44} className="text-white hover:scale-[1.02] transition-transform" />
            </Link>
            <p className="text-white/70 text-sm leading-relaxed max-w-xs font-light">
              Discovering purpose, aligning careers with divine vision, and living intentionally to impact the world.
            </p>
          </div>
          
          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-sm font-bold mb-4 text-pcd-yellow font-space tracking-widest uppercase">Quick Links</h4>
            <ul className="space-y-2.5 text-sm text-white/60 font-light">
              <li>
                <Link href="/" className="hover:text-pcd-yellow hover:translate-x-1 inline-block transition-all">Home</Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-pcd-yellow hover:translate-x-1 inline-block transition-all">About Us</Link>
              </li>
              <li>
                <Link href="/programmes" className="hover:text-pcd-yellow hover:translate-x-1 inline-block transition-all">Programmes</Link>
              </li>
              <li>
                <Link href="/teachings" className="hover:text-pcd-yellow hover:translate-x-1 inline-block transition-all">Teachings</Link>
              </li>
              <li>
                <Link href="/books" className="hover:text-pcd-yellow hover:translate-x-1 inline-block transition-all">Recommended Books</Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-pcd-yellow hover:translate-x-1 inline-block transition-all">Media Gallery</Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-pcd-yellow hover:translate-x-1 inline-block transition-all">Contact Us</Link>
              </li>
            </ul>
          </div>
          
          {/* Column 3: Connect */}
          <div>
            <h4 className="text-sm font-bold mb-4 text-pcd-yellow font-space tracking-widest uppercase">Connect</h4>
            <p className="text-sm text-white/60 mb-4 font-light leading-relaxed">
              Follow our global channels for real-time updates.
            </p>
            {/* Update the URLs inside the SOCIAL_LINKS constant at the top of this file */}
            <div className="flex space-x-3.5">
              <a 
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 border border-pcd-purple-light bg-pcd-purple text-white/80 hover:border-pcd-yellow hover:text-pcd-yellow flex items-center justify-center transition text-xs font-space font-medium rounded-none" 
                title="Follow us on Instagram"
              >
                IG
              </a>
              <a 
                href={SOCIAL_LINKS.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 border border-pcd-purple-light bg-pcd-purple text-white/80 hover:border-pcd-yellow hover:text-pcd-yellow flex items-center justify-center transition text-xs font-space font-medium rounded-none" 
                title="Follow us on Twitter"
              >
                TW
              </a>
              <a 
                href={SOCIAL_LINKS.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 border border-pcd-purple-light bg-pcd-purple text-white/80 hover:border-pcd-yellow hover:text-pcd-yellow flex items-center justify-center transition text-xs font-space font-medium rounded-none" 
                title="Follow us on Facebook"
              >
                FB
              </a>
            </div>
          </div>
 
          {/* Column 4: Newsletter */}
          <div>
            <h4 className="text-sm font-bold mb-4 text-pcd-yellow font-space tracking-widest uppercase">Newsletter</h4>
            <p className="text-sm text-white/60 mb-4 font-light leading-relaxed">
              Subscribe to stay updated with resources.
            </p>
            <form className="flex flex-col gap-2">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="px-4 py-2.5 text-white w-full focus:outline-none focus:border-pcd-yellow text-sm bg-pcd-purple border border-pcd-purple-light rounded-none"
              />
              <button 
                type="submit" 
                className="bg-pcd-yellow text-pcd-purple font-space font-bold uppercase tracking-wider text-xs px-4 py-3 hover:bg-pcd-yellow-hover hover:scale-[1.01] transition-all shadow-md rounded-none"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
        
        <div className="border-t border-pcd-purple-light/20 pt-8 text-center text-white/40 text-xs font-light tracking-wide">
          <p>&copy; {new Date().getFullYear()} Purpose and Career Definition (PCD). All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
