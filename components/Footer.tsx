import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-pcd-purple dark:bg-neutral-950 text-white pt-16 pb-12 border-t border-pcd-purple-light/25 dark:border-neutral-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          {/* Column 1: Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold flex items-center">
              PCD <span className="ml-2 w-6 h-6 bg-pcd-yellow text-pcd-purple rounded-full text-xs flex items-center justify-center font-extrabold">2.0</span>
            </h3>
            <p className="text-pcd-white/80 text-sm leading-relaxed max-w-xs font-light">
              Discovering purpose, aligning careers with divine vision, and living intentionally to impact the world.
            </p>
          </div>
          
          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-base font-bold mb-4 text-pcd-yellow tracking-wider uppercase">Quick Links</h4>
            <ul className="space-y-2.5 text-sm text-pcd-white/70 font-light">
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
                <Link href="/blog" className="hover:text-pcd-yellow hover:translate-x-1 inline-block transition-all">Blog / Articles</Link>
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
            <h4 className="text-base font-bold mb-4 text-pcd-yellow tracking-wider uppercase">Connect</h4>
            <p className="text-sm text-pcd-white/70 mb-4 font-light leading-relaxed">
              Follow our global channels for real-time updates.
            </p>
            {/* [REPLACE WITH REAL SOCIAL LINKS] */}
            {/* Update the links below with the official social media URLs for the brand */}
            <div className="flex space-x-3.5">
              <div className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center hover:bg-pcd-yellow hover:text-pcd-purple transition cursor-pointer text-xs font-bold shadow-sm" title="[REPLACE WITH REAL SOCIAL LINKS]">
                Ig
              </div>
              <div className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center hover:bg-pcd-yellow hover:text-pcd-purple transition cursor-pointer text-xs font-bold shadow-sm" title="[REPLACE WITH REAL SOCIAL LINKS]">
                Tw
              </div>
              <div className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center hover:bg-pcd-yellow hover:text-pcd-purple transition cursor-pointer text-xs font-bold shadow-sm" title="[REPLACE WITH REAL SOCIAL LINKS]">
                Fb
              </div>
            </div>
          </div>

          {/* Column 4: Newsletter */}
          <div>
            <h4 className="text-base font-bold mb-4 text-pcd-yellow tracking-wider uppercase">Newsletter</h4>
            <p className="text-sm text-pcd-white/70 mb-4 font-light leading-relaxed">
              Subscribe to stay updated with resources.
            </p>
            <form className="flex flex-col gap-2">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="px-4 py-2.5 rounded-xl text-gray-900 dark:text-neutral-100 w-full focus:outline-none focus:ring-2 focus:ring-pcd-yellow text-sm bg-white dark:bg-neutral-900 border border-transparent dark:border-neutral-800"
              />
              <button 
                type="submit" 
                className="bg-pcd-yellow text-pcd-purple font-extrabold px-4 py-2.5 rounded-xl hover:bg-pcd-yellow-hover transition-colors text-sm shadow-md"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-8 text-center text-pcd-white/40 text-xs font-light tracking-wide">
          <p>&copy; {new Date().getFullYear()} Purpose and Career Development (PCD). All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
