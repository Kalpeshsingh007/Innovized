'use client';

import Image from 'next/image';
import { Mail, Phone, MapPin, ArrowRight } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerSections = [
    {
      title: 'Services',
      links: [
        'Website Development',
        'Google Ads & SEO',
        'IT Support & AMC',
        'ERP Solutions',
      ],
    },
    {
      title: 'Company',
      links: ['About Us', 'Our Team', 'Careers', 'Blog'],
    },
    {
      title: 'Resources',
      links: ['Documentation', 'Case Studies', 'FAQ', 'Contact'],
    },
    {
      title: 'Legal',
      links: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Sitemap'],
    },
  ];

  return (
    <footer className="bg-gradient-to-b from-primary via-primary/95 to-primary text-white relative overflow-hidden">
      {/* Background animation */}
      <div className="absolute inset-0 -z-10 opacity-20">
        <div className="absolute top-0 left-1/3 w-96 h-96 bg-accent rounded-full blur-3xl" />
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Newsletter Signup */}
        <div className="mb-16 pb-16 border-b border-white/10">
          <div className="max-w-2xl">
            <h3 className="text-2xl font-bold mb-2">Stay Updated</h3>
            <p className="text-white/70 mb-6">
              Get the latest insights, tips, and updates delivered to your inbox weekly.
            </p>
            <div className="flex gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg bg-white/15 border border-white/30 focus:border-white focus:outline-none transition-colors text-white placeholder:text-white/60 backdrop-blur-sm"
              />
              <button className="px-6 py-3 bg-white text-primary rounded-lg font-bold hover:bg-white/90 hover:shadow-lg transition-all flex items-center gap-2 hover-lift">
                <span>Subscribe</span>
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* Footer Grid */}
        <div className="grid md:grid-cols-5 gap-8 mb-12">
          {/* Brand Section */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <Image
                src="/corevized-logo.png"
                alt="Corevized Logo"
                width={40}
                height={40}
                className="h-10 w-auto"
              />
              <span className="font-bold text-lg">Innovized</span>
            </div>
            <p className="text-white/70 text-sm mb-6">
              Transforming businesses through innovative digital solutions.
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm">
                <Phone size={16} />
                <span>+91 8055404016</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Mail size={16} />
                <span>info@innovized.com</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <MapPin size={16} />
                <span>Bhagyodaya Nagar, Ambad Road, Jalna MH</span>
              </div>
            </div>
          </div>

          {/* Footer Links */}
          {footerSections.map((section, idx) => (
            <div key={idx}>
              <h4 className="font-bold mb-6">{section.title}</h4>
              <ul className="space-y-3">
                {section.links.map((link, linkIdx) => (
                  <li key={linkIdx}>
                    <a
                      href="#"
                      className="text-white/70 hover:text-white transition-colors text-sm"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Social Links */}
        <div className="pb-8 border-b border-white/10 flex items-center gap-6">
          <span className="text-sm font-medium">Follow Us:</span>
          <div className="flex gap-4">
            {[
              { name: 'Facebook', icon: 'f' },
              { name: 'Twitter', icon: '𝕏' },
              { name: 'LinkedIn', icon: 'in' },
              { name: 'Instagram', icon: '📷' },
            ].map((social) => (
              <a
                key={social.name}
                href="#"
                className="w-10 h-10 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors text-sm font-bold"
                title={social.name}
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center text-white/70 text-sm">
          <p>© {currentYear} Corevized. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Terms of Service
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Cookie Settings
            </a>
          </div>
        </div>
      </div>

      {/* Scroll to Top Button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-8 right-8 w-12 h-12 rounded-full bg-accent text-primary flex items-center justify-center hover:scale-110 transition-transform opacity-0 hover:opacity-100 pointer-events-none hover:pointer-events-auto"
        title="Scroll to top"
      >
        <ArrowRight size={20} className="rotate-[-90deg]" />
      </button>
    </footer>
  );
}
