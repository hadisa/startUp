import { Button } from '@/components/ui/button';
import { ArrowRight, Code2 } from 'lucide-react';
import heroImage from '@/assets/hero-developer.jpg';
// import heroRightImage from '@/assets/hero-right-image.jpg';
import heroRightImage from '@/assets/devs.png';
export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/95 to-background/80 z-10" />
        <img
          src={heroImage}
          alt="Professional development workspace"
          className="w-full h-full object-cover opacity-40"
        />
      </div>

      {/* Animated gradient orbs */}
      <div className="absolute right-1/4 top-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-float opacity-30 pointer-events-none hidden lg:block" />
      <div className="absolute left-1/4 bottom-1/4 w-72 h-72 bg-accent/20 rounded-full blur-3xl animate-float opacity-20 pointer-events-none hidden lg:block" style={{ animationDelay: '1s' }} />

      <div className="container mx-auto px-4 relative z-30">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8 text-center lg:text-left">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 animate-fade-in">
                <Code2 className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-foreground">Transforming Ideas into Digital Reality</span>
              </div>

              {/* Main Headline with Animation */}
              <h1 className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black leading-[1.1] tracking-tight">
                <span className="block text-foreground animate-fade-in">INNOVATIVE</span>
                <span className="block text-foreground animate-fade-in" style={{ animationDelay: '0.1s' }}>
                  SOLUTIONS
                </span>
                <span className="block text-foreground/60 font-light" style={{ animationDelay: '0.2s' }}>
                  EXCEPTIONAL
                </span>
                <span className="block text-primary text-glow animate-fade-in" style={{ animationDelay: '0.3s' }}>
                  RESULTS
                </span>
              </h1>

              {/* Subheadline */}
              <p className="text-base md:text-lg text-muted-foreground max-w-xl animate-fade-in" style={{ animationDelay: '0.4s' }}>
                Delivering cutting-edge digital solutions that drive business growth and exceed client expectations through innovative technology and expert development.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4 animate-fade-in" style={{ animationDelay: '0.5s' }}>
                <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 neon-glow font-semibold text-lg px-8">
                  Start Your Project
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button size="lg" variant="outline" className="font-semibold text-lg px-8 border-2">
                  View Case Studies
                </Button>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 pt-12 max-w-2xl animate-fade-in" style={{ animationDelay: '0.6s' }}>
                <div>
                  <div className="text-3xl md:text-4xl font-bold text-primary">200+</div>
                  <div className="text-xs md:text-sm text-muted-foreground mt-1">Projects Delivered</div>
                </div>
                <div>
                  <div className="text-3xl md:text-4xl font-bold text-primary">98%</div>
                  <div className="text-xs md:text-sm text-muted-foreground mt-1">Client Satisfaction</div>
                </div>
                <div>
                  <div className="text-3xl md:text-4xl font-bold text-primary">10+</div>
                  <div className="text-xs md:text-sm text-muted-foreground mt-1">Years Experience</div>
                </div>
              </div>
            </div>

            {/* Right side - Professional Image */}
            <div className="relative hidden lg:block animate-fade-in" style={{ animationDelay: '0.7s' }}>
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                {/* Glow effect */}
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/30 via-transparent to-accent/20 z-10" />
                
                {/* Main image with animation */}
                <img
                  src={heroRightImage}
                  alt="Professional software development team collaborating"
                  className="w-full h-auto object-cover rounded-2xl transform hover:scale-105 transition-transform duration-700"
                />
                
                {/* Floating badge */}
                <div className="absolute top-6 right-6 bg-background/90 backdrop-blur-sm px-4 py-2 rounded-full border border-primary/30 z-20 animate-fade-in" style={{ animationDelay: '1.2s' }}>
                  <span className="text-sm font-semibold text-primary">✨ Available for Projects</span>
                </div>
                
                {/* Stats overlay */}
                <div className="absolute bottom-6 left-6 right-6 bg-background/90 backdrop-blur-sm p-4 rounded-xl border border-primary/20 z-20 animate-fade-in" style={{ animationDelay: '1.4s' }}>
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <div className="text-2xl font-bold text-primary">98%</div>
                      <div className="text-xs text-muted-foreground">Success Rate</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-primary">5.0</div>
                      <div className="text-xs text-muted-foreground">Rating</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-primary">24/7</div>
                      <div className="text-xs text-muted-foreground">Support</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-20" />
    </section>
  );
};
