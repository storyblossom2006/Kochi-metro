import { useTheme } from '@/contexts/ThemeContext';
import { 
  FileText, 
  Users, 
  Bell, 
  Globe, 
  AlertTriangle, 
  Search,
  Brain,
  Shield,
  BarChart3
} from 'lucide-react';

export const FeaturesSection = () => {
  const { t } = useTheme();

  const features = [
    {
      icon: Brain,
      title: 'Smart Document Summarization',
      description: 'AI-powered document analysis that creates intelligent summaries for quick decision making.',
      color: 'text-primary'
    },
    {
      icon: Users,
      title: 'Role-based Dashboards',
      description: 'Customized interfaces for Engineering, Finance, HR, Operations, Safety, and Admin teams.',
      color: 'text-secondary'
    },
    {
      icon: Bell,
      title: 'Real-time Notifications',
      description: 'Instant alerts for deadlines, approvals, safety updates, and critical documents.',
      color: 'text-warning'
    },
    {
      icon: Globe,
      title: 'Multi-language Support',
      description: 'Seamless switching between English and Malayalam for all user interfaces.',
      color: 'text-primary'
    },
    {
      icon: AlertTriangle,
      title: 'Compliance Alerts & Deadlines',
      description: 'Automated tracking of regulatory compliance and deadline management.',
      color: 'text-destructive'
    },
    {
      icon: Search,
      title: 'Upload & Search Made Easy',
      description: 'Intuitive document upload with powerful search capabilities and smart filtering.',
      color: 'text-secondary'
    },
    {
      icon: Shield,
      title: 'Government-Grade Security',
      description: 'Enterprise-level security with role-based access control and audit trails.',
      color: 'text-primary'
    },
    {
      icon: BarChart3,
      title: 'Analytics & Insights',
      description: 'Comprehensive reporting and analytics for performance tracking and optimization.',
      color: 'text-secondary'
    },
    {
      icon: FileText,
      title: 'Document Lifecycle Management',
      description: 'Complete document workflow from creation to archival with version control.',
      color: 'text-warning'
    }
  ];

  return (
    <section id="features" className="py-20 bg-muted/30">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            {t('features.title')}
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            {t('features.subtitle')}
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group bg-card rounded-xl p-6 shadow-card hover:shadow-elevated transition-all duration-300 hover:-translate-y-2 animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-start space-x-4">
                <div className={`flex-shrink-0 p-3 rounded-lg bg-gradient-to-br ${
                  feature.color === 'text-primary' ? 'from-primary/10 to-primary/20' :
                  feature.color === 'text-secondary' ? 'from-secondary/10 to-secondary/20' :
                  feature.color === 'text-warning' ? 'from-warning/10 to-warning/20' :
                  'from-destructive/10 to-destructive/20'
                }`}>
                  <feature.icon className={`h-6 w-6 ${feature.color}`} />
                </div>
                
                <div className="flex-1">
                  <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>

              {/* Hover Effect */}
              <div className="mt-4 opacity-0 group-hover:opacity-100 transition-all duration-300">
                <div className="w-full h-1 bg-gradient-to-r from-primary/20 via-primary/50 to-primary/20 rounded-full"></div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-primary/10 via-secondary/10 to-primary/10 rounded-2xl p-8">
            <h3 className="text-2xl font-bold mb-4">Ready to Transform Your Document Management?</h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Join KMRL departments already saving hours of work daily with our intelligent document automation system.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <div className="bg-card rounded-lg p-4 shadow-card">
                <div className="text-2xl font-bold text-primary">85%</div>
                <div className="text-sm text-muted-foreground">Time Saved</div>
              </div>
              <div className="bg-card rounded-lg p-4 shadow-card">
                <div className="text-2xl font-bold text-secondary">99%</div>
                <div className="text-sm text-muted-foreground">Accuracy</div>
              </div>
              <div className="bg-card rounded-lg p-4 shadow-card">
                <div className="text-2xl font-bold text-warning">24/7</div>
                <div className="text-sm text-muted-foreground">Availability</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};