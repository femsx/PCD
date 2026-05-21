"use client";

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';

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
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="flex items-center space-x-1">
              <div className="text-3xl font-bold tracking-tight text-pcd-purple flex items-center">
                P
                <span className="relative flex items-center justify-center w-8 h-8 rounded-full border-4 border-pcd-purple mx-0.5">
                  <div className="w-2 h-2 bg-pcd-yellow rounded-full absolute z-10" />
                  <div className="absolute top-0 right-0 -mt-2 -mr-2 w-3 h-3 bg-pcd-yellow transform rotate-45 clip-polygon-[50%_0,100%_100%,0_100%]" />
                </span>
                D
              </div>
              <div className="ml-1 flex items-center justify-center w-8 h-8 rounded-full bg-pcd-yellow text-pcd-purple font-bold text-xs">
                2.0
              </div>
            </Link>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                href={link.href}
                className="text-gray-700 hover:text-pcd-purple font-medium transition-colors"
              >
                {link.name}
              </Link>
            ))}
            <Link 
              href="/join"
              className="bg-pcd-yellow text-pcd-purple font-bold py-2 px-6 rounded-full hover:bg-pcd-yellow-hover transition-colors shadow-sm"
            >
              Join the Programme
            </Link>
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={toggleMenu}
              className="text-pcd-purple hover:text-pcd-purple/80 focus:outline-none"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-lg absolute w-full">
          <div className="px-4 pt-2 pb-6 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-pcd-purple hover:bg-gray-50"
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
