'use client';

import React from "react"

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function CTA() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      message: '',
    });
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="contact" className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background animation */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/3 w-64 sm:w-96 h-64 sm:h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-64 sm:w-96 h-64 sm:h-96 bg-accent/10 rounded-full blur-3xl" />
      </div>
      
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-10 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full border border-accent/30 bg-accent/5 mb-4 sm:mb-6 text-xs sm:text-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse flex-shrink-0" />
            <span className="font-medium text-accent">Get In Touch</span>
          </div>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-foreground mb-3 sm:mb-4 text-balance gradient-text px-2 sm:px-0">
            Ready to Transform Your Business?
          </h2>
          <p className="text-sm sm:text-lg text-foreground/70 max-w-2xl mx-auto text-balance px-2 sm:px-0">
            Get in touch with us today for a free consultation and let's discuss how we can help you achieve your goals.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 items-start md:items-center">
          {/* Contact Info */}
          <div className="space-y-6 sm:space-y-8">
            {/* Contact Items */}
            {[
              {
                icon: Phone,
                title: 'Call Us',
                value: '+91 8055404016',
                desc: 'Mon - Fri, 9 AM - 6 PM',
              },
              {
                icon: Mail,
                title: 'Email Us',
                value: 'info@innovized.com',
                desc: 'We respond within 24 hours',
              },
              {
                icon: MapPin,
                title: 'Visit Us',
                value: 'Bhagyodaya Nagar',
                desc: 'Jalna, India 431203',
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="flex gap-4 group cursor-pointer hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-2 transition-all duration-500 ease-out"
                >
                  <div className="w-12 sm:w-14 h-12 sm:h-14 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center group-hover:shadow-xl group-hover:shadow-primary/30 transition-all flex-shrink-0">
                    <Icon size={20} className="text-white" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-bold text-foreground mb-0.5 sm:mb-1 text-sm sm:text-base">
                      {item.title}
                    </h3>
                    <p className="text-foreground/70 text-xs sm:text-sm truncate">{item.value}</p>
                    <p className="text-foreground/50 text-xs">{item.desc}</p>
                  </div>
                </div>
              );
            })}

            {/* Social Links */}
            <div className="pt-6 sm:pt-8 border-t border-white/10">
              <p className="text-xs sm:text-sm font-medium text-foreground mb-3 sm:mb-4">Follow Us</p>
              <div className="flex gap-2 sm:gap-3">
                {['Facebook', 'Twitter', 'LinkedIn', 'Instagram'].map((social) => (
                  <button
                    key={social}
                    className="w-10 sm:w-12 h-10 sm:h-12 rounded-full bg-gradient-to-br from-primary to-accent text-white hover:shadow-lg hover:shadow-primary/40 transition-all font-bold text-xs sm:text-sm hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-2 duration-500 ease-out"
                  >
                    {social[0]}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-10">
            <h3 className="text-lg sm:text-2xl font-bold text-foreground mb-4 sm:mb-6">
              Send us a Message
            </h3>

            {submitted ? (
              <div className="bg-green-500/20 border border-green-500/50 rounded-xl p-4 text-center backdrop-blur-sm">
                <p className="text-green-600 font-semibold text-sm sm:text-base">
                  ✓ Thank you! We'll be in touch soon.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
                {/* Name Row */}
                <div className="grid grid-cols-2 gap-3 sm:gap-4">
                  <input
                    type="text"
                    name="firstName"
                    placeholder="First Name"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                    className="px-3 sm:px-4 py-2 sm:py-3 rounded-lg sm:rounded-xl border border-white/20 bg-white/5 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all backdrop-blur-sm text-sm sm:text-base"
                  />
                  <input
                    type="text"
                    name="lastName"
                    placeholder="Last Name"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                    className="px-3 sm:px-4 py-2 sm:py-3 rounded-lg sm:rounded-xl border border-white/20 bg-white/5 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all backdrop-blur-sm text-sm sm:text-base"
                  />
                </div>

                {/* Email */}
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg sm:rounded-xl border border-white/20 bg-white/5 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all backdrop-blur-sm text-sm sm:text-base"
                />

                {/* Phone */}
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg sm:rounded-xl border border-white/20 bg-white/5 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all backdrop-blur-sm text-sm sm:text-base"
                />

                {/* Message */}
                <textarea
                  name="message"
                  placeholder="Tell us about your project..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={3}
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg sm:rounded-xl border border-white/20 bg-white/5 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all backdrop-blur-sm resize-none text-sm sm:text-base"
                />

                {/* Submit Button */}
                <Button
                  type="submit"
                  className="w-full bg-gradient-to-r from-primary to-accent hover:shadow-2xl hover:shadow-primary/40 text-white rounded-lg sm:rounded-full px-6 sm:px-10 hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-2 transition-all duration-500 ease-out text-sm sm:text-base"
                >
                  Start Your Journey Today
                </Button>

                <p className="text-xs text-foreground/50 text-center">
                  We respect your privacy. Your information will be kept confidential.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
