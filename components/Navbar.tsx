"use client";

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  Menu, 
  X, 
  Home, 
  Award, 
  Briefcase, 
  BookOpen, 
  Compass, 
  Mail,
  Book,
  GraduationCap
} from 'lucide-react';
import PcdLogo from '@/components/PcdLogo';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const navLinks = [
    { name: 'Home', href: '/', icon: Home },
    { name: 'About', href: '/about', icon: Award },
    { name: 'Programmes', href: '/programmes', icon: Briefcase },
    { name: 'Career Studio', href: '/career-studio', icon: Compass },
    { name: 'Teachings', href: '/teachings', icon: GraduationCap },
    { name: 'Books', href: '/books', icon: Book },
    { name: 'Gallery', href: '/gallery', icon: Compass },
    { name: 'Contact', href: '/contact', icon: Mail },
  ];

  return (
    <>
      <nav className="sticky top-0 z-50 bg-pcd-purple-dark/85 backdrop-blur-xl border-b border-pcd-purple-light/20 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex-shrink-0 flex items-center">
              <Link href="/" className="flex items-center">
                <PcdLogo className="text-white hover:scale-[1.02] transition-transform" />
              </Link>
            </div>
            
            <div className="hidden md:flex items-center space-x-4 lg:space-x-6">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link 
                    key={link.name} 
                    href={link.href}
                    className={`font-space uppercase tracking-widest text-[12px] lg:text-[13px] transition-colors duration-200 ${
                      isActive ? 'text-pcd-yellow font-semibold' : 'text-white/80 hover:text-pcd-yellow'
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
              
              <div className="flex items-center space-x-4 border-l border-pcd-purple-light/20 pl-4 lg:pl-6">
                <Link 
                  href="/join"
                  className="bg-pcd-yellow text-pcd-purple font-space font-bold uppercase tracking-wider text-xs py-2.5 px-4 lg:px-6 rounded-none hover:bg-pcd-yellow-hover hover:scale-[1.02] active:scale-[0.98] transition-all shadow-md shadow-pcd-purple-dark/20 border border-pcd-yellow/20"
                >
                  Join the Movement
                </Link>
              </div>
            </div>

            <div className="md:hidden flex items-center space-x-4 text-white">
              <button
                onClick={toggleMenu}
                className="text-white/80 hover:text-pcd-yellow focus:outline-none transition-colors"
                aria-label="Toggle menu"
              >
                {isOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile slide-down menu */}
        {isOpen && (
          <div className="md:hidden bg-pcd-purple-dark border-b border-pcd-purple-light/20 shadow-2xl absolute w-full left-0">
            <div className="px-4 pt-2 pb-6 space-y-1 sm:px-3">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`block px-3 py-2.5 rounded-none text-xs font-space uppercase tracking-widest transition-colors ${
                      isActive ? 'text-pcd-yellow font-semibold bg-pcd-purple-light/10' : 'text-white/80 hover:text-pcd-yellow hover:bg-pcd-purple-light/10'
                    }`}
                    onClick={() => setIsOpen(false)}
                  >
                    {link.name}
                  </Link>
                );
              })}
              <div className="mt-4 px-3">
                <Link
                  href="/join"
                  className="block w-full text-center bg-pcd-yellow text-pcd-purple font-space font-bold uppercase tracking-wider text-xs py-3 px-4 rounded-none shadow-md"
                  onClick={() => setIsOpen(false)}
                >
                  Join the Movement
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Floating Mobile Bottom Navigation Bar (app-like layout from AfroTalks) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 h-16 bg-pcd-purple-dark/95 backdrop-blur-xl border-t border-pcd-purple-light/20 flex items-center justify-around px-2 pb-safe shadow-[0_-8px_30px_rgb(0,0,0,0.3)]">
        {navLinks
          .filter((link) => ['Home', 'Programmes', 'Teachings', 'Books', 'Contact'].includes(link.name))
          .map((link) => {
            const Icon = link.icon;
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`relative flex flex-col items-center justify-center flex-1 h-full py-1 text-center transition-colors duration-200 ${
                  isActive ? 'text-pcd-yellow' : 'text-white/60 hover:text-pcd-yellow'
                }`}
              >
                {isActive && (
                  <div className="absolute inset-x-4 top-0 h-0.5 bg-pcd-yellow rounded-full shadow-sm shadow-pcd-yellow/50" />
                )}
                <Icon size={18} />
                <span className="text-[9px] font-space font-medium uppercase tracking-widest mt-1">
                  {link.name}
                </span>
              </Link>
            );
          })}
      </div>
    </>
  );
}
