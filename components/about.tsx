'use client'

export function About() {
  return (
    <section id="about" className="py-12 md:py-20 bg-gradient-to-br from-background via-white to-primary/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-10 items-center">
          {/* Left - Content */}
          <div className="order-2 lg:order-1">
            <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold text-foreground mb-3 md:mb-4 text-balance">
              About <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Innovized Services</span>
            </h2>
            
            <p className="text-sm md:text-lg text-muted-foreground mb-4 md:mb-5 leading-relaxed">
              Innovized Services Pvt. Ltd. is a trusted digital partner for startups and small businesses looking to grow online. We specialize in creating comprehensive digital solutions that drive real business growth.
            </p>

            <p className="text-sm md:text-lg text-muted-foreground mb-6 md:mb-8 leading-relaxed">
              Our mission is to empower businesses with cutting-edge digital tools, strategic marketing, and professional support. Whether you're starting from scratch or looking to scale, we have the expertise and passion to help you succeed.
            </p>

            {/* Highlights */}
            <div className="grid grid-cols-2 gap-3 md:gap-4 mb-6 md:mb-8">
              <div className="p-3 md:p-4 bg-white rounded-lg border border-border hover:shadow-lg transition-all hover:-translate-y-1 group">
                <p className="text-2xl md:text-3xl font-bold text-primary mb-1 group-hover:scale-110 transition-transform origin-left">1+</p>
                <p className="text-xs md:text-sm text-muted-foreground">Years Experience</p>
              </div>
              <div className="p-3 md:p-4 bg-white rounded-lg border border-border hover:shadow-lg transition-all hover:-translate-y-1 group">
                <p className="text-2xl md:text-3xl font-bold text-secondary mb-1 group-hover:scale-110 transition-transform origin-left">100%</p>
                <p className="text-xs md:text-sm text-muted-foreground">Client Focused</p>
              </div>
              <div className="p-3 md:p-4 bg-white rounded-lg border border-border hover:shadow-lg transition-all hover:-translate-y-1 group">
                <p className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-1 group-hover:scale-110 transition-transform origin-left">15+</p>
                <p className="text-xs md:text-sm text-muted-foreground">Team Members</p>
              </div>
              <div className="p-3 md:p-4 bg-white rounded-lg border border-border hover:shadow-lg transition-all hover:-translate-y-1 group">
                <p className="text-2xl md:text-3xl font-bold text-accent mb-1 group-hover:scale-110 transition-transform origin-left">24/7</p>
                <p className="text-xs md:text-sm text-muted-foreground">Support Available</p>
              </div>
            </div>

            <div className="flex gap-4">
              <button className="px-6 py-3 bg-gradient-to-r from-primary to-secondary text-white rounded-lg font-semibold hover:shadow-2xl transition-all hover:scale-105 active:scale-95">
                Learn More
              </button>
              <button className="px-6 py-3 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary hover:text-white transition-all hover:shadow-lg">
                Contact Us
              </button>
            </div>
          </div>

          {/* Right - Image/Visual */}
          <div className="order-1 lg:order-2">
            <div className="relative">
              <div className="bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl p-8 border border-primary/10 min-h-96 flex flex-col justify-center">
                <div className="space-y-6">
                  <div className="bg-white rounded-lg p-4 border border-border">
                    <h4 className="font-bold text-foreground mb-2">Our Vision</h4>
                    <p className="text-sm text-muted-foreground">To be the most trusted digital partner for businesses seeking growth and innovation.</p>
                  </div>
                  <div className="bg-white rounded-lg p-4 border border-border">
                    <h4 className="font-bold text-foreground mb-2">Our Mission</h4>
                    <p className="text-sm text-muted-foreground">Empowering businesses through cutting-edge digital solutions and expert guidance.</p>
                  </div>
                  <div className="bg-white rounded-lg p-4 border border-border">
                    <h4 className="font-bold text-foreground mb-2">Our Values</h4>
                    <p className="text-sm text-muted-foreground">Excellence, integrity, innovation, and customer success drive everything we do.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
