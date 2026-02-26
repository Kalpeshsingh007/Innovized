'use client';

import { useState } from 'react';
import { Globe, TrendingUp, Shield, Cog } from 'lucide-react';
import { Button } from '@/components/ui/button';

const services = [
  {
    id: 1,
    title: 'Website Development & Maintenance',
    description: 'Custom, responsive websites built with cutting-edge technology. Ongoing support and updates to keep your site running smoothly.',
    icon: Globe,
    features: ['Responsive Design', 'SEO Optimization', 'Fast Loading', 'Security Updates'],
    color: 'from-blue-500 to-cyan-500',
  },
  {
    id: 2,
    title: 'Google Ads & Local SEO',
    description: 'Strategic digital marketing campaigns designed to drive qualified leads and boost your online visibility.',
    icon: TrendingUp,
    features: ['PPC Campaigns', 'Keyword Research', 'Local Listings', 'Analytics Tracking'],
    color: 'from-purple-500 to-pink-500',
  },
  {
    id: 3,
    title: 'IT Support & AMC',
    description: 'Comprehensive IT support and Annual Maintenance Contracts for seamless business operations and minimal downtime.',
    icon: Shield,
    features: ['24/7 Support', 'Remote Assistance', 'On-Site Support', 'Security Monitoring'],
    color: 'from-green-500 to-emerald-500',
  },
  {
    id: 4,
    title: 'ERP & Billing Software',
    description: 'Custom ERP and billing solutions tailored for SMEs. Streamline operations and improve efficiency.',
    icon: Cog,
    features: ['Inventory Management', 'Billing System', 'Reports & Analytics', 'Cloud Integration'],
    color: 'from-orange-500 to-red-500',
  },
];

export default function Services() {
  const [hoveredService, setHoveredService] = useState<number | null>(null);

  return (
    <section id="services" className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-10 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full border border-accent/30 bg-accent/5 mb-4 sm:mb-6 text-xs sm:text-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
            <span className="font-medium text-accent">What We Offer</span>
          </div>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-foreground mb-3 sm:mb-4 text-balance gradient-text px-2 sm:px-0">
            Comprehensive Digital Services
          </h2>
          <p className="text-sm sm:text-lg text-foreground/70 max-w-2xl mx-auto text-balance px-2 sm:px-0">
            End-to-end solutions designed to transform your business and accelerate growth
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4 sm:gap-6">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.id}
                className="relative group h-full"
                onMouseEnter={() => setHoveredService(service.id)}
                onMouseLeave={() => setHoveredService(null)}
              >
                {/* Card Background with glass effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/80 to-white/40 rounded-3xl border border-white/40 backdrop-blur-sm transition-all duration-500 group-hover:border-primary/60 group-hover:shadow-2xl group-hover:shadow-primary/20" />

                {/* Gradient Overlay on Hover */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 rounded-3xl group-hover:opacity-10 transition-opacity duration-500`}
                />

                {/* Content */}
                <div className="relative p-5 sm:p-8 flex flex-col h-full">
                  {/* Icon */}
                  <div
                    className={`w-12 sm:w-14 h-12 sm:h-14 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-300 flex-shrink-0`}
                  >
                    <Icon size={24} className="text-white" />
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-lg sm:text-2xl font-bold text-foreground mb-2 sm:mb-3">
                    {service.title}
                  </h3>
                  <p className="text-sm sm:text-base text-foreground/70 mb-4 sm:mb-6 flex-grow">
                    {service.description}
                  </p>

                  {/* Features List */}
                  <div className="space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                    {service.features.map((feature, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-2 text-xs sm:text-sm text-foreground/60 group-hover:text-foreground/80 transition-colors"
                      >
                        <div className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                        <span className="line-clamp-1">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* CTA Button */}
                  <Button
                    className="w-full bg-gradient-to-r from-primary to-accent text-white group-hover:shadow-xl group-hover:shadow-primary/40 rounded-full hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-2 transition-all duration-500 ease-out"
                    onClick={() => alert(`Learn more about ${service.title}`)}
                  >
                    Learn More
                  </Button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 sm:mt-20 text-center p-6 sm:p-12 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-primary/5 to-accent/5 mx-2 sm:mx-0">
          <p className="text-lg sm:text-xl font-semibold text-foreground mb-1 sm:mb-2">
            Ready to transform your business?
          </p>
          <p className="text-sm sm:text-lg text-foreground/70 mb-6 sm:mb-8">
            Let's discuss how we can help you achieve your digital goals.
          </p>
          <Button
            size="lg"
            className="w-full sm:w-auto bg-gradient-to-r from-primary to-accent hover:shadow-2xl hover:shadow-primary/40 text-white rounded-full px-6 sm:px-10 hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-2 transition-all duration-500 ease-out text-sm sm:text-base"
          >
            Start Your Journey Today
          </Button>
        </div>
      </div>
    </section>
  );
}
