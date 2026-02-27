'use client'

import { Globe, TrendingUp, Palette, Code, Headphones, Zap } from 'lucide-react'

export function Services() {
  const services = [
    {
      icon: Globe,
      title: 'Website Development',
      description: 'Professional, fast-loading websites designed to convert visitors into customers.',
      color: 'from-primary to-primary/60',
    },
    {
      icon: TrendingUp,
      title: 'Digital Marketing',
      description: 'SEO, Google Ads, and Social Media strategies to boost your online visibility.',
      color: 'from-secondary to-secondary/60',
    },
    {
      icon: Palette,
      title: 'Branding & Creatives',
      description: 'Stunning brand identity and creative assets that make you stand out.',
      color: 'from-accent to-accent/60',
    },
    {
      icon: Code,
      title: 'ERP/Software Solutions',
      description: 'Custom software and ERP systems to streamline your business operations.',
      color: 'from-primary to-secondary',
    },
    {
      icon: Headphones,
      title: 'IT Support & AMC',
      description: 'Reliable 24/7 IT support and Annual Maintenance Contracts for peace of mind.',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: Zap,
      title: 'Performance Optimization',
      description: 'Speed up your website and applications for better user experience and conversions.',
      color: 'from-amber-500 to-amber-600',
    },
  ]

  return (
    <section id="services" className="py-12 md:py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold text-foreground mb-3 text-balance">
            Our <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Services</span>
          </h2>
          <p className="text-sm md:text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive digital solutions to help your business succeed online
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <div
                key={index}
                className="group p-4 md:p-6 bg-gradient-to-br from-white to-primary/5 border border-border rounded-xl hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/20 transition-all duration-300 hover:-translate-y-2 relative overflow-hidden"
              >
                {/* Background accent */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/0 via-transparent to-secondary/0 opacity-0 group-hover:opacity-10 transition-opacity" />
                
                <div className="relative">
                  {/* Icon Background */}
                  <div className={`w-10 h-10 md:w-14 md:h-14 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-3 md:mb-4 group-hover:scale-110 group-hover:-rotate-6 transition-transform duration-300 shadow-lg`}>
                    <Icon className="w-5 h-5 md:w-7 md:h-7 text-white" />
                  </div>

                  {/* Title */}
                  <h3 className="text-sm md:text-lg font-bold text-foreground mb-2 md:mb-3 group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-muted-foreground text-xs md:text-sm leading-relaxed mb-3 md:mb-4">
                    {service.description}
                  </p>

                  {/* Learn More Link */}
                  <div className="flex items-center gap-2 text-primary font-semibold text-xs md:text-sm opacity-70 group-hover:opacity-100 transition-all group-hover:translate-x-1">
                    <span>Learn more</span>
                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
