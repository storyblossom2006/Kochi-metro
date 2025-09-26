import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { toast } from '@/hooks/use-toast';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  Send,
  Facebook,
  Twitter,
  Linkedin,
  Youtube
} from 'lucide-react';

export const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    department: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.message) {
      toast({
        title: 'Error',
        description: 'Please fill in all required fields',
        variant: 'destructive'
      });
      return;
    }

    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      toast({
        title: 'Message Sent!',
        description: 'Thank you for contacting us. We\'ll get back to you within 24 hours.',
      });
      setFormData({ name: '', email: '', department: '', message: '' });
      setIsSubmitting(false);
    }, 1000);
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Address',
      details: ['KMRL Head Office', 'Palarivattom, Kochi', 'Kerala - 682025'],
      color: 'text-primary'
    },
    {
      icon: Phone,
      title: 'Phone',
      details: ['+91 484 2345678', '+91 484 2345679', 'Toll Free: 1800-123-5678'],
      color: 'text-secondary'
    },
    {
      icon: Mail,
      title: 'Email',
      details: ['support@documentexpress.kmrl.co.in', 'admin@kmrl.co.in', 'tech@kmrl.co.in'],
      color: 'text-primary'
    },
    {
      icon: Clock,
      title: 'Office Hours',
      details: ['Monday - Friday: 9:00 AM - 6:00 PM', 'Saturday: 9:00 AM - 1:00 PM', 'Sunday: Closed'],
      color: 'text-secondary'
    }
  ];

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' }, 
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Youtube, href: '#', label: 'YouTube' }
  ];

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-primary/5 via-background to-secondary/5">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Get in Touch
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Have questions about Document Express? Need technical support or want to schedule a demo? 
            Our team is here to help you transform your document management experience.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-card rounded-2xl p-8 shadow-elevated">
            <h3 className="text-2xl font-bold mb-6">Send us a Message</h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="contact-name">Full Name *</Label>
                  <Input
                    id="contact-name"
                    type="text"
                    placeholder="Your full name"
                    value={formData.name}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="contact-email">Email Address *</Label>
                  <Input
                    id="contact-email"
                    type="email"
                    placeholder="your.email@kmrl.co.in"
                    value={formData.email}
                    onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                    required
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="contact-department">Department (Optional)</Label>
                <Input
                  id="contact-department"
                  type="text"
                  placeholder="Engineering, Finance, HR, Operations, Safety, Admin"
                  value={formData.department}
                  onChange={(e) => setFormData(prev => ({ ...prev, department: e.target.value }))}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="contact-message">Message *</Label>
                <Textarea
                  id="contact-message"
                  placeholder="Describe your requirements, questions, or technical issues..."
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                  required
                />
              </div>

              <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? (
                  'Sending...'
                ) : (
                  <>
                    Send Message
                    <Send className="ml-2 h-5 w-5" />
                  </>
                )}
              </Button>
            </form>
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            {/* Contact Details */}
            <div className="grid gap-6">
              {contactInfo.map((info, index) => (
                <div
                  key={index}
                  className="bg-card rounded-xl p-6 shadow-card hover:shadow-elevated transition-all duration-300 animate-slide-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex items-start space-x-4">
                    <div className={`flex-shrink-0 p-3 rounded-lg bg-gradient-to-br ${
                      info.color === 'text-primary' ? 'from-primary/10 to-primary/20' : 'from-secondary/10 to-secondary/20'
                    }`}>
                      <info.icon className={`h-6 w-6 ${info.color}`} />
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-lg mb-2">{info.title}</h4>
                      <div className="space-y-1">
                        {info.details.map((detail, idx) => (
                          <p key={idx} className="text-muted-foreground">
                            {detail}
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Emergency Support */}
            <div className="bg-gradient-to-r from-warning/10 to-destructive/10 rounded-xl p-6 border border-warning/20">
              <h4 className="font-semibold text-lg mb-2 text-warning">Emergency Technical Support</h4>
              <p className="text-muted-foreground mb-3">
                For critical system issues affecting metro operations:
              </p>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Phone className="h-4 w-4 text-destructive" />
                  <span className="font-medium text-destructive">Emergency Hotline: +91 484 911-TECH</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="h-4 w-4 text-warning" />
                  <span className="text-sm text-muted-foreground">Available 24/7 for critical issues</span>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div className="bg-card rounded-xl p-6 shadow-card">
              <h4 className="font-semibold text-lg mb-4">Follow KMRL</h4>
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    aria-label={social.label}
                    className="w-10 h-10 rounded-full bg-primary/10 hover:bg-primary hover:text-primary-foreground flex items-center justify-center transition-colors"
                  >
                    <social.icon className="h-5 w-5" />
                  </a>
                ))}
              </div>
              <p className="text-sm text-muted-foreground mt-3">
                Stay updated with the latest KMRL announcements and Document Express features
              </p>
            </div>
          </div>
        </div>

        {/* Map or Additional Info */}
        <div className="mt-16 bg-card rounded-2xl p-8 shadow-elevated text-center">
          <h3 className="text-2xl font-bold mb-4">Visit Our Office</h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Schedule an in-person consultation or demo at our Kochi headquarters. 
            Our technical team is available to provide hands-on training and implementation support.
          </p>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-primary/10 rounded-lg p-4">
              <h4 className="font-semibold text-primary mb-2">Book a Demo</h4>
              <p className="text-sm text-muted-foreground">Live system demonstration</p>
            </div>
            <div className="bg-secondary/10 rounded-lg p-4">
              <h4 className="font-semibold text-secondary mb-2">Training Session</h4>
              <p className="text-sm text-muted-foreground">Department-specific training</p>
            </div>
            <div className="bg-warning/10 rounded-lg p-4">
              <h4 className="font-semibold text-warning mb-2">Technical Support</h4>
              <p className="text-sm text-muted-foreground">Installation & configuration</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};