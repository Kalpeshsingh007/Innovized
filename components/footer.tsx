'use client'

import { Facebook, Linkedin, Twitter, Mail, Phone, MapPin } from 'lucide-react'
import Image from 'next/image'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gradient-to-br from-foreground via-foreground/95 to-primary/30 text-white relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-secondary/10 rounded-full blur-3xl"></div>
      </div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        {/* Footer Content */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 mb-8 md:mb-12">
          {/* Company Info - Mobile: Col 1 | Desktop: Col 1 */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="relative w-12 h-12 md:w-16 md:h-16 flex-shrink-0">
                <Image
                  src="/logo.png"
                  alt="Innovized Services Logo"
                  fill
                  sizes="(max-width: 768px) 48px, 64px"
                  className="object-contain"
                />
              </div>
              <div>
                <p className="font-bold text-xs md:text-sm">Innovized</p>
                <p className="text-[10px] md:text-xs text-white/60">Services</p>
              </div>
            </div>
            <p className="text-xs md:text-sm text-white/70 leading-relaxed hidden md:block">
              Your trusted partner for digital growth and business transformation.
            </p>
          </div>

          {/* Services - Mobile: Col 2 | Desktop: Col 2 */}
          <div>
            <h4 className="font-bold mb-3 text-xs md:text-sm">Services</h4>
            <ul className="space-y-2 text-xs md:text-sm text-white/70">
              <li>
                <a href="#services" className="hover:text-white transition-colors flex items-start gap-1.5">
                  <span className="text-primary mt-0.5">•</span>
                  <span>Web Dev</span>
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors flex items-start gap-1.5">
                  <span className="text-primary mt-0.5">•</span>
                  <span>Marketing</span>
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors flex items-start gap-1.5">
                  <span className="text-primary mt-0.5">•</span>
                  <span>Branding</span>
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors flex items-start gap-1.5">
                  <span className="text-primary mt-0.5">•</span>
                  <span>IT Support</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Quick Links - Mobile: Row 2 Col 1 | Desktop: Col 3 */}
          <div>
            <h4 className="font-bold mb-3 text-xs md:text-sm">Quick Links</h4>
            <ul className="space-y-2 text-xs md:text-sm text-white/70">
              <li>
                <a href="#services" className="hover:text-white transition-colors">Services</a>
              </li>
              <li>
                <a href="#process" className="hover:text-white transition-colors">How We Work</a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">About Us</a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">Contact</a>
              </li>
            </ul>
          </div>

          {/* Contact Info - Mobile: Row 2 Col 2 | Desktop: Col 4 */}
          <div>
            <h4 className="font-bold mb-3 text-xs md:text-sm">Contact</h4>
            <div className="space-y-2">
              <a href="tel:8055404016" className="flex items-start gap-2 text-xs md:text-sm text-white/70 hover:text-white transition-colors">
                <Phone size={14} className="flex-shrink-0 mt-0.5 text-primary" />
                <span>8055404016</span>
              </a>
              <a href="mailto:contact@innovizedservices.com" className="flex items-start gap-2 text-xs md:text-sm text-white/70 hover:text-white transition-colors break-all">
                <Mail size={14} className="flex-shrink-0 mt-0.5 text-primary" />
                <span className="text-[10px] md:text-sm">contact@innovizedservices.com</span>
              </a>
              <div className="flex items-start gap-2 text-xs md:text-sm text-white/70">
                <MapPin size={14} className="flex-shrink-0 mt-0.5 text-primary" />
                <span>Innovized</span>
              </div>
            </div>
          </div>
        </div>

        {/* Social Links */}
        <div className="border-t border-white/10 pt-8 mb-8">
          <div className="flex justify-center gap-6">
            <a href="#" className="w-10 h-10 rounded-lg bg-white/10 hover:bg-primary hover:scale-110 flex items-center justify-center transition-all duration-300 group">
              <Facebook size={20} className="group-hover:-rotate-12 transition-transform" />
            </a>
            <a href="#" className="w-10 h-10 rounded-lg bg-white/10 hover:bg-secondary hover:scale-110 flex items-center justify-center transition-all duration-300 group">
              <Linkedin size={20} className="group-hover:-rotate-12 transition-transform" />
            </a>
            <a href="#" className="w-10 h-10 rounded-lg bg-white/10 hover:bg-accent hover:scale-110 flex items-center justify-center transition-all duration-300 group">
              <Twitter size={20} className="group-hover:-rotate-12 transition-transform" />
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-white/10 pt-8 text-center text-sm text-white/60">
          <p>© {currentYear} Innovized Services Pvt. Ltd. All rights reserved.</p>
          <div className="flex justify-center gap-4 mt-4 text-xs">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <span>•</span>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <span>•</span>
            <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
