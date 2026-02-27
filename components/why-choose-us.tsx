'use client'

import { Check } from 'lucide-react'

export function WhyChooseUs() {
  const reasons = [
    {
      title: 'Result-Oriented Approach',
      description: 'We focus on measurable outcomes and ROI for your business.',
    },
    {
      title: 'Affordable Pricing',
      description: 'Premium services without breaking your budget.',
    },
    {
      title: 'Fast Delivery',
      description: 'Quick turnaround times without compromising quality.',
    },
    {
      title: 'Dedicated Support',
      description: '24/7 support to ensure your business runs smoothly.',
    },
    {
      title: 'Scalable Solutions',
      description: 'Solutions that grow with your business.',
    },
    {
      title: 'Expert Team',
      description: 'Experienced professionals with proven track record.',
    },
  ]

  return (
    <section className="py-12 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-10 items-center">
          {/* Left - Image/Visual */}
          <div className="relative hidden lg:block">
            <div className="relative w-full">
              <div className="bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl p-8 border border-primary/10 min-h-96">
                <div className="grid grid-cols-2 gap-4 h-full place-content-center">
                  <div className="bg-gradient-to-br from-white to-primary/5 rounded-lg p-5 shadow-md border border-border/50 text-center hover:shadow-xl hover:border-primary/30 hover:-translate-y-2 transition-all group cursor-pointer">
                    <div className="text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-2 group-hover:scale-110 transition-transform">100%</div>
                    <p className="text-sm text-muted-foreground">Commitment</p>
                  </div>
                  <div className="bg-gradient-to-br from-white to-secondary/5 rounded-lg p-5 shadow-md border border-border/50 text-center hover:shadow-xl hover:border-secondary/30 hover:-translate-y-2 transition-all group cursor-pointer">
                    <div className="text-4xl font-bold bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent mb-2 group-hover:scale-110 transition-transform">5+</div>
                    <p className="text-sm text-muted-foreground">Clients</p>
                  </div>
                  <div className="bg-gradient-to-br from-white to-accent/5 rounded-lg p-5 shadow-md border border-border/50 text-center col-span-2 hover:shadow-xl hover:border-accent/30 hover:-translate-y-2 transition-all group cursor-pointer">
                    <div className="text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-2 group-hover:scale-110 transition-transform">95%</div>
                    <p className="text-sm text-muted-foreground">Satisfaction Rate</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Content */}
          <div>
            <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold text-foreground mb-3 text-balance">
              Why Choose <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Innovized</span>
            </h2>
            <p className="text-sm md:text-lg text-muted-foreground mb-6 md:mb-8">
              We're not just another agency. We're your growth partner dedicated to your success.
            </p>

            {/* Reasons Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
              {reasons.map((reason, index) => (
                <div key={index} className="flex gap-3 group p-4 rounded-lg bg-white/40 backdrop-blur-sm hover:bg-primary/10 hover:border-primary/30 border border-transparent transition-all duration-300">
                  <div className="flex-shrink-0 pt-1">
                    <div className="flex items-center justify-center h-6 w-6 rounded-full bg-gradient-to-br from-primary to-secondary group-hover:scale-125 group-hover:shadow-lg transition-all duration-300 shadow-md">
                      <Check className="h-3.5 w-3.5 text-white" />
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1 text-sm group-hover:text-primary transition-colors">{reason.title}</h4>
                    <p className="text-xs text-muted-foreground leading-relaxed">{reason.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
