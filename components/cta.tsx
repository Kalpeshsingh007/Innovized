'use client'

import { Phone, Mail, MessageCircle } from 'lucide-react'

export function CTA() {
  const handleWhatsApp = () => {
    window.open('https://wa.me/8055404016', '_blank')
  }

  const handleCall = () => {
    window.location.href = 'tel:8055404016'
  }

  const handleEmail = () => {
    window.location.href = 'mailto:contact@innovizedservices.com'
  }

  return (
    <section id="contact" className="py-12 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main CTA Card */}
        <div className="relative overflow-hidden bg-gradient-to-br from-primary via-primary/85 to-secondary rounded-3xl p-8 md:p-12 lg:p-16 text-white mb-12 md:mb-16 shadow-2xl shadow-primary/30">
          {/* Decorative elements */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-white/15 rounded-full blur-3xl animate-pulse" style={{animationDuration: '3s'}}></div>
            <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-white/15 rounded-full blur-3xl animate-pulse" style={{animationDuration: '4s'}}></div>
            <div className="absolute top-1/2 right-1/4 w-32 h-32 bg-secondary/20 rounded-full blur-3xl"></div>
          </div>
          <div className="relative max-w-3xl mx-auto text-center">
            <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-5 text-balance">
              Ready to Transform Your Business?
            </h2>
            <p className="text-sm md:text-lg mb-8 md:mb-10 text-white/95 leading-relaxed">
              Book your free digital consultation today and discover how we can help you achieve your business goals and drive growth.
            </p>
            
            <button 
              onClick={handleCall}
              className="px-8 sm:px-10 md:px-12 py-3.5 sm:py-4 bg-white text-primary rounded-lg font-bold text-sm sm:text-base shadow-lg hover:shadow-2xl hover:shadow-white/30 transition-all hover:scale-105 active:scale-95 inline-flex items-center gap-2 group"
            >
              <Phone size={20} className="group-hover:scale-125 group-hover:-rotate-12 transition-all" />
              Call Now: 8055404016
            </button>
          </div>
        </div>

        {/* Contact Methods */}
        <div className="mb-12 md:mb-16">
          <h3 className="text-xl md:text-3xl font-bold text-foreground text-center mb-8 md:mb-12">
            Get In Touch
          </h3>
          
          <div className="grid grid-cols-3 md:grid-cols-3 gap-4 md:gap-6">
            {/* Phone Card */}
            <div className="p-3 md:p-6 border border-border rounded-xl hover:shadow-2xl transition-all hover:-translate-y-2 text-center bg-white group">
              <div className="w-10 h-10 md:w-12 md:h-12 mx-auto mb-2 md:mb-3 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                <Phone className="text-white" size={18} />
              </div>
              <h4 className="font-bold text-foreground mb-0.5 text-xs md:text-sm">Call / WhatsApp</h4>
              <p className="text-muted-foreground mb-2 md:mb-3 text-[10px] md:text-xs">Chat with us</p>
              <button 
                onClick={handleCall}
                className="text-primary font-semibold hover:text-secondary transition-colors group-hover:underline text-[10px] md:text-xs"
              >
                8055404016
              </button>
            </div>

            {/* Email Card */}
            <div className="p-3 md:p-6 border border-border rounded-xl hover:shadow-2xl transition-all hover:-translate-y-2 text-center bg-white group">
              <div className="w-10 h-10 md:w-12 md:h-12 mx-auto mb-2 md:mb-3 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                <Mail className="text-white" size={18} />
              </div>
              <h4 className="font-bold text-foreground mb-0.5 text-xs md:text-sm">Email</h4>
              <p className="text-muted-foreground mb-2 md:mb-3 text-[10px] md:text-xs">Send email</p>
              <button 
                onClick={handleEmail}
                className="text-primary font-semibold hover:text-secondary transition-colors break-all group-hover:underline text-[10px] md:text-xs"
              >
                contact@innovizedservices.com
              </button>
            </div>

            {/* WhatsApp Card */}
            <div className="p-3 md:p-6 border border-border rounded-xl hover:shadow-2xl transition-all hover:-translate-y-2 text-center bg-white group">
              <div className="w-10 h-10 md:w-12 md:h-12 mx-auto mb-2 md:mb-3 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                <MessageCircle className="text-white" size={18} />
              </div>
              <h4 className="font-bold text-foreground mb-0.5 text-xs md:text-sm">WhatsApp</h4>
              <p className="text-muted-foreground mb-2 md:mb-3 text-[10px] md:text-xs">Quick message</p>
              <button 
                onClick={handleWhatsApp}
                className="text-primary font-semibold hover:text-secondary transition-colors group-hover:underline text-[10px] md:text-xs"
              >
                Chat on WhatsApp
              </button>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="max-w-2xl mx-auto">
          <h3 className="text-2xl md:text-3xl font-bold text-foreground text-center mb-8">
            Send us a Message
          </h3>
          
          <form className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Your Name"
                className="px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 bg-white"
              />
              <input
                type="email"
                placeholder="Your Email"
                className="px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 bg-white"
              />
            </div>
            <input
              type="text"
              placeholder="Subject"
              className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 bg-white"
            />
            <textarea
              placeholder="Your Message"
              rows={5}
              className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 bg-white resize-none"
            ></textarea>
            <button
              type="submit"
              className="w-full px-6 py-3 bg-gradient-to-r from-primary to-secondary text-white rounded-lg font-bold hover:shadow-lg transition-all hover:scale-105"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
