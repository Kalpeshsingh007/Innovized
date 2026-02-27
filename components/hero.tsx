'use client'

import { ChevronRight, Sparkles } from 'lucide-react'
import Image from 'next/image'

export function Hero() {
  const handleConsultation = () => {
    window.location.href = 'tel:8055404016'
  }

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-background via-background to-primary/5">
      {/* Logo background overlay */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 right-0 transform -translate-y-1/2 w-96 h-96 md:w-[600px] md:h-[600px] opacity-[0.09] z-0">
          <Image
            src="/logo.png"
            alt="Background Logo"
            fill
            sizes="(max-width: 768px) 384px, 600px"
            className="object-contain"
            priority={false}
          />
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden z-0">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl animate-pulse" style={{animationDuration: '4s'}}></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-secondary/10 rounded-full blur-3xl animate-pulse" style={{animationDuration: '6s'}}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-accent/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 items-center">
          {/* Left content */}
          <div className="space-y-4 md:space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-primary/15 to-secondary/15 rounded-full border border-primary/30 backdrop-blur-sm hover:border-primary/50 transition-all">
              <Sparkles size={16} className="text-primary animate-pulse" />
              <span className="text-xs md:text-sm bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent font-semibold">Digital Growth Solutions</span>
            </div>

            <div>
              <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight text-balance">
                Grow Your Business <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Online</span>
              </h1>
            </div>

            <p className="text-base md:text-lg text-muted-foreground max-w-xl">
              We help startups and small businesses generate more leads and sales through professional websites and digital marketing strategies.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button 
                onClick={handleConsultation}
                className="px-6 sm:px-8 py-3 sm:py-3.5 bg-gradient-to-r from-primary via-primary to-secondary text-white rounded-lg font-semibold text-sm sm:text-base hover:shadow-2xl hover:shadow-primary/50 transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-2 group w-full sm:w-auto relative overflow-hidden"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Get Free Consultation
                  <ChevronRight size={16} className="hidden sm:block group-hover:translate-x-2 transition-transform" />
                </span>
              </button>
              <button 
                onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-6 sm:px-8 py-3 sm:py-3.5 border-2 border-primary text-primary rounded-lg font-semibold text-sm sm:text-base bg-white/50 backdrop-blur-sm hover:bg-primary hover:text-white transition-all hover:shadow-lg hover:shadow-primary/30 hover:border-secondary w-full sm:w-auto"
              >
                Explore Services
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-3 pt-6 md:pt-8 border-t border-border">
              <div>
                <p className="text-xl md:text-3xl font-bold text-primary">100+</p>
                <p className="text-xs md:text-sm text-muted-foreground">Projects</p>
              </div>
              <div>
                <p className="text-xl md:text-3xl font-bold text-primary">95%</p>
                <p className="text-xs md:text-sm text-muted-foreground">Satisfaction</p>
              </div>
              <div>
                <p className="text-xl md:text-3xl font-bold text-primary">50+</p>
                <p className="text-xs md:text-sm text-muted-foreground">Clients</p>
              </div>
            </div>
          </div>

          {/* Right side - Visual */}
          <div className="relative hidden md:block">
            <div className="relative w-full h-96 md:h-full">
              {/* Large gradient box */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl border border-primary/10"></div>
              
              {/* Floating cards */}
              <div className="absolute top-8 left-8 p-4 bg-white rounded-xl shadow-lg border border-border">
                <div className="text-xs font-semibold text-primary">✓ Web Development</div>
              </div>
              <div className="absolute top-32 right-8 p-4 bg-white rounded-xl shadow-lg border border-border">
                <div className="text-xs font-semibold text-secondary">✓ Digital Marketing</div>
              </div>
              <div className="absolute bottom-8 left-12 p-4 bg-white rounded-xl shadow-lg border border-border">
                <div className="text-xs font-semibold text-primary">✓ Branding</div>
              </div>
              <div className="absolute bottom-24 right-12 p-4 bg-white rounded-xl shadow-lg border border-border">
                <div className="text-xs font-semibold text-secondary">✓ IT Support</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
