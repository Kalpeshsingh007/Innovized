'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const processSteps = [
  {
    number: '01',
    title: 'Discovery & Planning',
    description: 'We understand your business goals, challenges, and target audience to create a tailored strategy.',
    details: [
      'In-depth business analysis',
      'Market research and competitor analysis',
      'Goal setting and KPI definition',
      'Strategy development',
    ],
  },
  {
    number: '02',
    title: 'Design & Development',
    description: 'Our expert team designs and develops solutions that are beautiful, functional, and user-friendly.',
    details: [
      'UI/UX design creation',
      'Technology stack selection',
      'Development and coding',
      'Quality assurance and testing',
    ],
  },
  {
    number: '03',
    title: 'Launch & Optimization',
    description: 'We deploy your project and continuously optimize it for maximum performance and results.',
    details: [
      'Project deployment',
      'Performance monitoring',
      'SEO optimization',
      'Continuous improvements',
    ],
  },
  {
    number: '04',
    title: 'Support & Growth',
    description: 'Long-term partnership with ongoing support, maintenance, and strategic enhancements.',
    details: [
      '24/7 technical support',
      'Regular updates and maintenance',
      'Performance analytics',
      'Growth strategy consultation',
    ],
  },
];

export default function Process() {
  const [expandedStep, setExpandedStep] = useState<number | null>(0);

  return (
    <section id="process" className="py-20 px-4 sm:px-6 lg:px-8 bg-card/50 relative">
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            Our Proven Process
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto text-balance">
            A systematic approach to deliver exceptional results from start to finish
          </p>
        </div>

        {/* Process Steps */}
        <div className="space-y-4">
          {processSteps.map((step, index) => (
            <div
              key={index}
              className="group border border-border rounded-xl overflow-hidden bg-background transition-all duration-300 hover:border-primary/50"
            >
              {/* Step Header */}
              <button
                onClick={() => setExpandedStep(expandedStep === index ? null : index)}
                className="w-full px-6 md:px-8 py-6 flex items-start md:items-center justify-between hover:bg-muted/50 transition-colors"
              >
                <div className="flex gap-4 md:gap-8 items-start md:items-center flex-1">
                  {/* Step Number */}
                  <div className="relative">
                    <div className="text-4xl md:text-5xl font-bold text-primary/20">
                      {step.number}
                    </div>
                    <div className="absolute inset-0 text-2xl md:text-3xl font-bold text-primary group-hover:scale-110 transition-transform">
                      {step.number}
                    </div>
                  </div>

                  {/* Step Title & Description */}
                  <div className="text-left flex-1">
                    <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
                      {step.title}
                    </h3>
                    <p className="text-foreground/70 hidden md:block">
                      {step.description}
                    </p>
                  </div>
                </div>

                {/* Expand Icon */}
                <div
                  className={`w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center ml-4 transition-transform duration-300 ${
                    expandedStep === index ? 'rotate-180' : ''
                  }`}
                >
                  <ChevronDown size={20} className="text-primary" />
                </div>
              </button>

              {/* Expanded Content */}
              {expandedStep === index && (
                <div className="px-6 md:px-8 pb-6 border-t border-border/50 bg-muted/20">
                  <p className="text-foreground/70 mb-6 md:hidden">
                    {step.description}
                  </p>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {step.details.map((detail, idx) => (
                      <div
                        key={idx}
                        className="bg-background rounded-lg p-4 border border-border hover:border-primary/30 transition-colors"
                      >
                        <div className="flex items-start gap-3">
                          <div className="w-2 h-2 rounded-full bg-accent mt-1.5 flex-shrink-0" />
                          <span className="text-sm text-foreground/70">{detail}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Timeline Visualization */}
        <div className="mt-16 p-8 bg-gradient-to-r from-primary/10 to-accent/10 rounded-2xl border border-border">
          <h3 className="text-2xl font-bold text-foreground mb-6">Timeline</h3>
          <div className="flex items-center justify-between relative">
            {['Week 1-2', 'Week 3-6', 'Week 7-8', 'Ongoing'].map((phase, idx) => (
              <div key={idx} className="flex-1 text-center">
                <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-primary flex items-center justify-center text-white font-bold">
                  {idx + 1}
                </div>
                <p className="text-sm font-medium text-foreground">{phase}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
