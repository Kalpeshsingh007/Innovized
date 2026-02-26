'use client';

import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'Process', href: '#process' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className="fixed top-0 w-full bg-background/90 backdrop-blur-xl border-b border-white/10 z-50 shadow-lg shadow-primary/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-14 sm:h-16">
          {/* Logo */}
          <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
            <Image
              src="/corevized-logo.png"
              alt="Innovized Logo"
              width={50}
              height={50}
              className="h-8 sm:h-10 w-auto"
            />
            <span className="font-bold text-lg sm:text-xl text-foreground hidden sm:block">
              Innovized
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex gap-6 lg:gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-xs lg:text-sm font-medium text-foreground/70 hover:text-primary transition-colors duration-300"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex gap-2 lg:gap-3">
            <Button
              className="border-2 border-primary text-primary hover:bg-primary/10 bg-white/50 backdrop-blur-sm rounded-full px-4 lg:px-6 text-xs lg:text-sm transition-all duration-500 ease-out"
            >
              Get Quote
            </Button>
            <Button className="bg-gradient-to-r from-primary to-accent text-white rounded-full px-4 lg:px-6 text-xs lg:text-sm hover:shadow-xl hover:shadow-primary/40 transition-all duration-500 ease-out">
              Start Project
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 hover:bg-muted rounded-lg transition-colors flex-shrink-0"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X size={20} className="text-foreground" />
            ) : (
              <Menu size={20} className="text-foreground" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden pb-3 sm:pb-4 space-y-1 border-t border-border">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="block px-4 py-2 text-xs sm:text-sm font-medium text-foreground/70 hover:text-primary hover:bg-muted rounded-lg transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <div className="px-4 pt-2 space-y-2">
              <Button
                className="w-full border-2 border-primary text-primary hover:bg-primary/10 bg-white/50 backdrop-blur-sm text-xs sm:text-sm"
              >
                Get Quote
              </Button>
              <Button className="w-full bg-gradient-to-r from-primary to-accent text-white text-xs sm:text-sm hover:shadow-lg hover:shadow-primary/40">
                Start Project
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
