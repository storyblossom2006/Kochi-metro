import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const TestimonialsSection = () => {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const testimonials = [
    {
      name: 'Rajesh Kumar',
      role: 'Chief Engineer',
      department: 'Engineering Department',
      image: '/api/placeholder/80/80',
      rating: 5,
      quote: 'Document Express has transformed our daily operations. We now process maintenance reports 10x faster, and critical safety documents never get missed. The AI summarization feature is a game-changer for our engineering team.',
      impact: '10+ hours saved weekly',
      color: 'text-primary'
    },
    {
      name: 'Priya Nair',
      role: 'Finance Manager',
      department: 'Finance Department', 
      image: '/api/placeholder/80/80',
      rating: 5,
      quote: 'The automated invoice processing and deadline tracking has eliminated our payment delays. The system\'s compliance reporting features ensure we never miss regulatory deadlines again.',
      impact: '95% reduction in processing time',
      color: 'text-secondary'
    },
    {
      name: 'Dr. Suresh Menon',
      role: 'Safety Officer',
      department: 'Safety Department',
      image: '/api/placeholder/80/80', 
      rating: 5,
      quote: 'Safety protocols are now distributed instantly across all stations. The priority-based notification system ensures critical safety updates reach the right personnel immediately.',
      impact: '100% compliance achieved',
      color: 'text-warning'
    },
    {
      name: 'Anitha Joseph',
      role: 'HR Director',
      department: 'Human Resources',
      image: '/api/placeholder/80/80',
      rating: 5,
      quote: 'Managing employee documents and policy updates across 42 stations is now seamless. The multi-language support has been particularly valuable for our diverse workforce.',
      impact: '80% faster document distribution',
      color: 'text-primary'
    },
    {
      name: 'Vijay Krishnan',
      role: 'Operations Head',
      department: 'Operations Department',
      image: '/api/placeholder/80/80',
      rating: 5,
      quote: 'Real-time access to operational documents and instant notifications have significantly improved our response time to passenger complaints and service disruptions.',
      impact: '60% improvement in response time',
      color: 'text-secondary'
    }
  ];

  const nextTestimonial = () => {
    setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  // Auto-rotate testimonials
  useEffect(() => {
    const interval = setInterval(nextTestimonial, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="testimonials" className="py-20 bg-muted/30">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Trusted by KMRL Departments
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            See how Document Express is transforming productivity and efficiency across all KMRL departments
          </p>
        </div>

        {/* Main Testimonial */}
        <div className="max-w-4xl mx-auto mb-12">
          <div className="bg-card rounded-2xl p-8 shadow-elevated relative overflow-hidden">
            {/* Background Quote */}
            <Quote className="absolute top-4 right-4 h-16 w-16 text-primary/10" />
            
            <div className="relative z-10">
              {/* Rating */}
              <div className="flex items-center justify-center mb-6">
                {[...Array(testimonials[activeTestimonial].rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-warning fill-warning" />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="text-xl md:text-2xl text-center leading-relaxed mb-8 text-foreground">
                "{testimonials[activeTestimonial].quote}"
              </blockquote>

              {/* Author Info */}
              <div className="flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-6">
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center text-white font-bold text-xl">
                    {testimonials[activeTestimonial].name.charAt(0)}
                  </div>
                  <div className="text-center md:text-left">
                    <div className="font-semibold text-lg">{testimonials[activeTestimonial].name}</div>
                    <div className="text-muted-foreground">{testimonials[activeTestimonial].role}</div>
                    <div className={`text-sm font-medium ${testimonials[activeTestimonial].color}`}>
                      {testimonials[activeTestimonial].department}
                    </div>
                  </div>
                </div>

                {/* Impact Badge */}
                <div className="bg-gradient-to-r from-success/10 to-success/20 text-success px-4 py-2 rounded-full border border-success/20">
                  <div className="text-sm font-medium">{testimonials[activeTestimonial].impact}</div>
                </div>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-center space-x-4 mt-8">
              <Button
                variant="outline"
                size="sm"
                onClick={prevTestimonial}
                className="rounded-full"
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              
              {/* Dots Indicator */}
              <div className="flex space-x-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveTestimonial(index)}
                    className={`w-3 h-3 rounded-full transition-colors ${
                      index === activeTestimonial ? 'bg-primary' : 'bg-muted'
                    }`}
                  />
                ))}
              </div>
              
              <Button
                variant="outline"
                size="sm"
                onClick={nextTestimonial}
                className="rounded-full"
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Department Cards */}
        <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className={`cursor-pointer transition-all duration-300 transform hover:scale-105 ${
                index === activeTestimonial 
                  ? 'bg-primary/10 border-primary shadow-elevated' 
                  : 'bg-card border-border hover:border-primary/30'
              } border rounded-xl p-4 text-center`}
              onClick={() => setActiveTestimonial(index)}
            >
              <div className="w-12 h-12 mx-auto mb-3 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center text-white font-bold">
                {testimonial.name.charAt(0)}
              </div>
              <h4 className="font-semibold text-sm mb-1">{testimonial.name}</h4>
              <p className="text-xs text-muted-foreground mb-2">{testimonial.role}</p>
              <div className={`text-xs font-medium ${testimonial.color}`}>
                {testimonial.department}
              </div>
            </div>
          ))}
        </div>

        {/* Stats Summary */}
        <div className="mt-16 bg-gradient-to-r from-primary/10 via-secondary/10 to-primary/10 rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-bold mb-8">Collective Impact Across KMRL</h3>
          
          <div className="grid md:grid-cols-4 gap-6">
            <div>
              <div className="text-3xl font-bold text-primary mb-2">50+</div>
              <div className="text-sm text-muted-foreground">Hours Saved Weekly</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-secondary mb-2">10,000+</div>
              <div className="text-sm text-muted-foreground">Documents Processed</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-success mb-2">99.8%</div>
              <div className="text-sm text-muted-foreground">User Satisfaction</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-warning mb-2">Zero</div>
              <div className="text-sm text-muted-foreground">Missed Deadlines</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};