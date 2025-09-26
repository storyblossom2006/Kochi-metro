import { Button } from '@/components/ui/button';
import { useTheme } from '@/contexts/ThemeContext';
import { ArrowRight, Play } from 'lucide-react';
import { useState, useEffect } from 'react';
import heroImage from '@/assets/hero-image.jpg';
import wavePattern from '@/assets/wave-pattern.jpg';

interface HeroSectionProps {
  onGetStarted: () => void;
}

export const HeroSection = ({ onGetStarted }: HeroSectionProps) => {
  const { t, language } = useTheme();
  const [counters, setCounters] = useState({ departments: 0, documents: 0, uptime: 0 });

  // Animate counters on component mount
  useEffect(() => {
    const animateCounter = (target: number, key: keyof typeof counters, duration: number = 2000) => {
      const steps = 60;
      const increment = target / steps;
      let current = 0;
      
      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          current = target;
          clearInterval(timer);
        }
        
        setCounters(prev => ({
          ...prev,
          [key]: key === 'uptime' ? parseFloat(current.toFixed(1)) : Math.floor(current)
        }));
      }, duration / steps);
    };

    // Start animations with different delays
    setTimeout(() => animateCounter(50, 'departments'), 500);
    setTimeout(() => animateCounter(10000, 'documents'), 700);
    setTimeout(() => animateCounter(99.9, 'uptime'), 900);
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-secondary/20"
          style={{
            backgroundImage: `url(${wavePattern})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundBlendMode: 'overlay'
          }}
        />
        <div className="absolute inset-0 bg-background/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/30 to-background/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left space-y-8 animate-fade-in">
            {/* Text overlay for better readability */}
            <div className="relative bg-background/80 backdrop-blur-sm rounded-2xl p-8 shadow-floating">
              <div className="space-y-4">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-foreground drop-shadow-lg">
                  {t('hero.title')}
                </h1>
                
                <p className="text-lg md:text-xl text-foreground/80 max-w-2xl mx-auto lg:mx-0 drop-shadow-sm">
                  {t('hero.subtitle')}
                </p>
              </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button
                size="lg"
                onClick={onGetStarted}
                className="hero-gradient text-white hover:opacity-90 transition-all duration-300 transform hover:scale-105 shadow-floating"
              >
                {t('hero.cta')}
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              
              <Button
                variant="outline"
                size="lg"
                className="group border-primary text-primary hover:bg-primary hover:text-primary-foreground"
              >
                <Play className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
                Watch Demo
              </Button>
            </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 pt-8">
                <div className="text-center lg:text-left">
                  <div className="text-2xl font-bold text-primary drop-shadow-sm">
                    {counters.departments}+
                  </div>
                  <div className="text-sm text-foreground/70">
                    {t('hero.stats.departments')}
                  </div>
                </div>
                <div className="text-center lg:text-left">
                  <div className="text-2xl font-bold text-secondary drop-shadow-sm">
                    {(counters.documents / 1000).toFixed(0)}k+
                  </div>
                  <div className="text-sm text-foreground/70">
                    {t('hero.stats.documents')}
                  </div>
                </div>
                <div className="text-center lg:text-left">
                  <div className="text-2xl font-bold text-primary drop-shadow-sm">
                    {counters.uptime}%
                  </div>
                  <div className="text-sm text-foreground/70">
                    {t('hero.stats.uptime')}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Content - Hero Image */}
          <div className="relative animate-slide-up">
            <div className="relative rounded-2xl overflow-hidden shadow-floating">
              <img
                src={heroImage}
                alt="KMRL Document Management System"
                className="w-full h-auto object-cover"
              />
              
              {/* Floating Cards */}
              <div className="absolute top-4 left-4 bg-card/90 backdrop-blur-sm rounded-lg p-3 shadow-card animate-scale-in">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-success rounded-full"></div>
                  <span className="text-sm font-medium">System Online</span>
                </div>
              </div>
              
              <div className="absolute bottom-4 right-4 bg-card/90 backdrop-blur-sm rounded-lg p-3 shadow-card animate-scale-in">
                <div className="text-right">
                  <div className="text-lg font-bold text-primary">2,847</div>
                  <div className="text-xs text-muted-foreground">Documents Processed Today</div>
                </div>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -top-4 -right-4 w-20 h-20 bg-primary/10 rounded-full blur-xl"></div>
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-secondary/10 rounded-full blur-xl"></div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};