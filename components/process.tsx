'use client'

import { Target, Lightbulb, Rocket, TrendingUp } from 'lucide-react'

export function Process() {
  const steps = [
    {
      number: '01',
      title: 'Understand Goals',
      description: 'We dive deep into understanding your business, goals, and target audience.',
      icon: Target,
    },
    {
      number: '02',
      title: 'Create Growth Plan',
      description: 'We craft a customized digital strategy to achieve your business objectives.',
      icon: Lightbulb,
    },
    {
      number: '03',
      title: 'Launch Digital Assets',
      description: 'We build and deploy professional digital solutions for your business.',
      icon: Rocket,
    },
    {
      number: '04',
      title: 'Optimize & Grow',
      description: 'We continuously monitor, optimize, and scale your digital presence.',
      icon: TrendingUp,
    },
  ]

  return (
    <section id="process" className="py-12 md:py-20 bg-gradient-to-br from-background via-white to-primary/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold text-foreground mb-3 text-balance">
            How We <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Work</span>
          </h2>
          <p className="text-sm md:text-lg text-muted-foreground max-w-2xl mx-auto">
            A proven process designed to deliver exceptional results
          </p>
        </div>

        {/* Process Steps */}
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <div key={index} className="relative">
                {/* Connector Line - Desktop Only */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-12 -right-4 w-8 h-0.5 bg-gradient-to-r from-primary/50 to-primary/0"></div>
                )}

                <div className="bg-gradient-to-br from-white to-primary/5 rounded-xl p-4 md:p-6 border border-border hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/20 transition-all hover:-translate-y-2 h-full group relative overflow-hidden">
                  {/* Background accent */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/0 via-transparent to-secondary/0 opacity-0 group-hover:opacity-10 transition-opacity" />
                  
                  <div className="relative">
                    {/* Step Number Badge - Top Right */}
                    <div className="absolute -top-2 -right-2 z-10">
                      <div className="w-6 h-6 md:w-10 md:h-10 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center text-white font-bold text-[8px] md:text-xs shadow-lg group-hover:scale-110 transition-transform duration-300">
                        {step.number}
                      </div>
                    </div>

                    {/* Icon */}
                    <div className="mb-4 md:mb-5 mt-0 md:mt-1 group-hover:scale-110 group-hover:-rotate-6 transition-transform duration-300">
                      <Icon className="w-9 h-9 md:w-12 md:h-12 text-primary" />
                    </div>

                    {/* Title */}
                    <h3 className="text-sm md:text-lg font-bold text-foreground mb-2 md:mb-3 group-hover:text-primary transition-colors">
                      {step.title}
                    </h3>

                    {/* Description */}
                    <p className="text-muted-foreground text-xs md:text-sm leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Timeline for mobile - Hidden since we use 2 column grid */}
      </div>
    </section>
  )
}
