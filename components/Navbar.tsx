"use client";

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import PcdLogo from '@/components/PcdLogo';
import ThemeToggle from '@/components/ThemeToggle';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Programmes', href: '/programmes' },
    { name: 'Blog', href: '/blog' },
    { name: 'Gallery', href: '/gallery' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-pcd-purple dark:bg-neutral-950/90 backdrop-blur-md shadow-md border-b border-pcd-purple-light/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="flex items-center">
              <PcdLogo height={42} className="text-white hover:scale-105 transition-transform" />
            </Link>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                href={link.href}
                className="text-white/80 hover:text-pcd-yellow font-medium transition-colors"
              >
                {link.name}
              </Link>
            ))}
            
            <div className="flex items-center space-x-4 border-l border-white/20 pl-6 text-white">
              <ThemeToggle />
              <Link 
                href="/join"
                className="bg-pcd-yellow text-pcd-purple font-bold py-2 px-6 rounded-full hover:bg-pcd-yellow-hover transition-colors shadow-sm"
              >
                Join the Programme
              </Link>
            </div>
          </div>

          <div className="md:hidden flex items-center space-x-4 text-white">
            <ThemeToggle />
            <button
              onClick={toggleMenu}
              className="text-white hover:text-pcd-yellow focus:outline-none"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-pcd-purple dark:bg-neutral-950 shadow-lg absolute w-full left-0 border-b border-pcd-purple-light/20">
          <div className="px-4 pt-2 pb-6 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="block px-3 py-2 rounded-md text-base font-medium text-white/80 hover:text-pcd-yellow hover:bg-pcd-purple-dark/50"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <div className="mt-4 px-3">
              <Link
                href="/join"
                className="block w-full text-center bg-pcd-yellow text-pcd-purple font-bold py-3 px-4 rounded-full hover:bg-pcd-yellow-hover transition-colors shadow-sm"
                onClick={() => setIsOpen(false)}
              >
                Join the Programme
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
