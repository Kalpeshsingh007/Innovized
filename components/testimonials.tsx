'use client';

import { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Sarah Johnson',
    company: 'TechStart Inc.',
    role: 'CEO',
    content:
      'The team transformed our outdated website into a modern, high-converting platform. Our leads increased by 300% in just 3 months!',
    rating: 5,
    avatar: '👩‍💼',
  },
  {
    id: 2,
    name: 'Mike Chen',
    company: 'Local Retail Co.',
    role: 'Owner',
    content:
      'Their Google Ads strategy is incredible. We went from zero online visibility to the top of local search results. Highly recommended!',
    rating: 5,
    avatar: '👨‍💼',
  },
  {
    id: 3,
    name: 'Elena Rodriguez',
    company: 'Manufacturing Solutions',
    role: 'Operations Manager',
    content:
      'The ERP system they implemented streamlined our entire operation. Our efficiency improved by 40% and costs reduced significantly.',
    rating: 5,
    avatar: '👩‍💼',
  },
  {
    id: 4,
    name: 'James Wilson',
    company: 'Digital Services LLC',
    role: 'Director',
    content:
      'Their 24/7 IT support has been a lifesaver. We have peace of mind knowing experts are monitoring our systems. Professional and responsive team!',
    rating: 5,
    avatar: '👨‍💼',
  },
  {
    id: 5,
    name: 'Priya Patel',
    company: 'E-commerce Hub',
    role: 'Marketing Head',
    content:
      'From website design to SEO optimization, they handled everything. Our organic traffic grew by 250% in 6 months. Great partnership!',
    rating: 5,
    avatar: '👩‍💼',
  },
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);

  useEffect(() => {
    if (!isAutoPlay) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlay]);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    setIsAutoPlay(false);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    setIsAutoPlay(false);
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section id="testimonials" className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-10 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full border border-accent/30 bg-accent/5 mb-4 sm:mb-6 text-xs sm:text-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
            <span className="font-medium text-accent">Success Stories</span>
          </div>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-foreground mb-3 sm:mb-4 text-balance gradient-text px-2 sm:px-0">
            Trusted by Industry Leaders
          </h2>
          <p className="text-sm sm:text-lg text-foreground/70 max-w-2xl mx-auto text-balance px-2 sm:px-0">
            See how we've helped businesses transform their digital presence and achieve remarkable growth
          </p>
        </div>

        {/* Testimonial Carousel */}
        <div className="relative">
          {/* Main Testimonial */}
          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-12 min-h-auto sm:min-h-72 flex flex-col justify-between transition-all duration-500 hover:shadow-2xl hover:shadow-primary/20 mx-1 sm:mx-0">
            {/* Content */}
            <div>
              {/* Rating */}
              <div className="flex gap-1 mb-4 sm:mb-6">
                {[...Array(currentTestimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    className="fill-accent text-accent"
                  />
                ))}
              </div>

              {/* Quote */}
              <p className="text-base sm:text-xl md:text-2xl text-foreground font-medium mb-6 sm:mb-8 leading-relaxed">
                "{currentTestimonial.content}"
              </p>
            </div>

            {/* Author */}
            <div className="flex items-center gap-3 sm:gap-4">
              <div className="w-10 sm:w-12 h-10 sm:h-12 rounded-full bg-primary/20 flex items-center justify-center text-xl sm:text-2xl flex-shrink-0">
                {currentTestimonial.avatar}
              </div>
              <div className="min-w-0">
                <p className="font-bold text-foreground text-sm sm:text-base truncate">{currentTestimonial.name}</p>
                <p className="text-xs sm:text-sm text-foreground/60 line-clamp-1">
                  {currentTestimonial.role} at {currentTestimonial.company}
                </p>
              </div>
            </div>
          </div>

          {/* Navigation Buttons */}
          <div className="flex gap-3 sm:gap-4 justify-center mt-6 sm:mt-8">
            <button
              onClick={prevSlide}
              className="p-2 sm:p-3 rounded-full border border-primary/30 hover:border-primary bg-primary/5 hover:bg-primary hover:text-white text-foreground transition-all duration-300 group"
            >
              <ChevronLeft
                size={18}
              />
            </button>
            <button
              onClick={nextSlide}
              className="p-2 sm:p-3 rounded-full border border-primary/30 hover:border-primary bg-primary/5 hover:bg-primary hover:text-white text-foreground transition-all duration-300 group"
            >
              <ChevronRight
                size={18}
              />
            </button>
          </div>

          {/* Pagination Dots */}
          <div className="flex justify-center gap-1.5 sm:gap-2 mt-4 sm:mt-6">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setCurrentIndex(idx);
                  setIsAutoPlay(false);
                }}
                className={`rounded-full transition-all ${
                  idx === currentIndex
                    ? 'bg-primary w-6 sm:w-8 h-1.5 sm:h-2'
                    : 'bg-border w-1.5 sm:w-2 h-1.5 sm:h-2 hover:bg-primary/50'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 sm:gap-8 mt-10 sm:mt-16 p-6 sm:p-8 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl sm:rounded-3xl mx-1 sm:mx-0">
          <div className="text-center hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-2 transition-all duration-500 ease-out cursor-pointer">
            <div className="text-2xl sm:text-4xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent mb-1 sm:mb-2">500+</div>
            <p className="text-xs sm:text-sm text-foreground/70">Happy Clients</p>
          </div>
          <div className="text-center border-l border-r border-white/20 hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-2 transition-all duration-500 ease-out cursor-pointer">
            <div className="text-2xl sm:text-4xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent mb-1 sm:mb-2">4.9★</div>
            <p className="text-xs sm:text-sm text-foreground/70">Average Rating</p>
          </div>
          <div className="text-center hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-2 transition-all duration-500 ease-out cursor-pointer">
            <div className="text-2xl sm:text-4xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent mb-1 sm:mb-2">10+ yrs</div>
            <p className="text-xs sm:text-sm text-foreground/70">In Business</p>
          </div>
        </div>
      </div>
    </section>
  );
}
