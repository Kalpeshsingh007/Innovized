'use client'

import { Header } from '@/components/header'
import { Hero } from '@/components/hero'
import { Services } from '@/components/services'
import { Process } from '@/components/process'
import { WhyChooseUs } from '@/components/why-choose-us'
import { About } from '@/components/about'
import { CTA } from '@/components/cta'
import { Footer } from '@/components/footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Hero />
      <Services />
      <Process />
      <WhyChooseUs />
      <About />
      <CTA />
      <Footer />
    </main>
  )
}

// Cache invalidation
