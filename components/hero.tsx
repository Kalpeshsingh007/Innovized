'use client';

import { useState, useEffect } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Hero() {
  const [mouseY, setMouseY] = useState(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMouseY(e.clientY);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section className="relative w-full pt-32 pb-20 overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-background via-background/50 to-background" />
      <div className="absolute inset-0 -z-10">
        <div
          className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-primary/20 rounded-full blur-3xl transition-transform duration-300"
          style={{ transform: `translateY(${mouseY * 0.05}px)` }}
        />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-accent/15 rounded-full blur-3xl" />
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full border border-accent/30 bg-accent/5 mb-4 sm:mb-6 hover:border-accent/50 transition-colors text-xs sm:text-sm">
            <Sparkles size={14} className="text-accent flex-shrink-0" />
            <span className="font-medium text-foreground">
              Trusted by 500+ businesses
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-4 sm:mb-6 leading-tight text-balance">
            Transform Your Business with{' '}
            <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              Digital Excellence
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-base sm:text-lg md:text-xl text-foreground/70 mb-6 sm:mb-8 max-w-2xl text-balance px-2 sm:px-0">
            Complete digital solutions for SMEs. From stunning websites and strategic marketing to robust IT support and enterprise software.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col w-full sm:w-auto sm:flex-row gap-3 sm:gap-4 mb-8 sm:mb-12 px-2 sm:px-0">
            <Button
              size="lg"
              className="bg-gradient-to-r from-primary to-accent hover:shadow-2xl hover:shadow-primary/40 text-white group hover:-translate-y-2 transition-all duration-500 ease-out rounded-full px-6 sm:px-8 text-sm sm:text-base"
              onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Explore Services
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform ml-2" />
            </Button>
            <Button
              size="lg"
              className="border-2 border-primary text-primary hover:bg-primary/10 bg-white/50 backdrop-blur-sm rounded-full px-6 sm:px-8 transition-all duration-500 ease-out text-sm sm:text-base"
            >
              Schedule Consultation
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-3 sm:gap-8 pt-6 sm:pt-12 border-t border-border/50 w-full px-1 sm:px-0">
            <div className="group cursor-pointer">
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary mb-1 sm:mb-2 group-hover:scale-110 transition-transform">
                500+
              </div>
              <p className="text-xs sm:text-sm text-foreground/60">Clients</p>
            </div>
            <div className="group cursor-pointer">
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary mb-1 sm:mb-2 group-hover:scale-110 transition-transform">
                1000+
              </div>
              <p className="text-xs sm:text-sm text-foreground/60">Projects</p>
            </div>
            <div className="group cursor-pointer">
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary mb-1 sm:mb-2 group-hover:scale-110 transition-transform">
                98%
              </div>
              <p className="text-xs sm:text-sm text-foreground/60">Satisfaction</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
