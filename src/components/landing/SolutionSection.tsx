import { useState } from 'react';
import { 
  CheckCircle, 
  ArrowRight, 
  Bot, 
  LayoutDashboard, 
  Bell, 
  Shield,
  Zap,
  Users,
  BarChart3,
  FileCheck
} from 'lucide-react';
import { Button } from '@/components/ui/button';

export const SolutionSection = () => {
  const [activeTab, setActiveTab] = useState(0);

  const solutions = [
    {
      icon: Bot,
      title: 'AI-Powered Document Intelligence',
      description: 'Smart summarization and contextual analysis',
      details: 'Our AI engine reads, categorizes, and summarizes documents automatically, extracting key insights and action items for each department.',
      benefits: ['90% faster document processing', 'Automatic categorization', 'Key insights extraction', 'Multi-language support']
    },
    {
      icon: LayoutDashboard,
      title: 'Role-Based Smart Dashboards',
      description: 'Customized interfaces for each department',
      details: 'Each department gets a tailored dashboard showing relevant documents, deadlines, and metrics specific to their operational needs.',
      benefits: ['Department-specific views', 'Real-time updates', 'Customizable widgets', 'Performance metrics']
    },
    {
      icon: Bell,
      title: 'Intelligent Notification System',
      description: 'Proactive alerts and deadline management',
      details: 'Never miss critical deadlines or important updates with smart notifications that prioritize based on urgency and relevance.',
      benefits: ['Priority-based alerts', 'Deadline tracking', 'Escalation workflows', 'Mobile notifications']
    },
    {
      icon: Shield,
      title: 'Enterprise Security & Compliance',
      description: 'Government-grade security standards',
      details: 'Built with security-first principles, ensuring all sensitive KMRL documents are protected with enterprise-level encryption and access controls.',
      benefits: ['Role-based access', 'Audit trails', 'Data encryption', 'Compliance reporting']
    }
  ];

  const processSteps = [
    {
      step: 1,
      title: 'Smart Upload',
      description: 'Documents are automatically categorized and tagged using AI',
      icon: FileCheck
    },
    {
      step: 2,
      title: 'Intelligent Analysis',
      description: 'AI extracts key information, deadlines, and action items',
      icon: Bot
    },
    {
      step: 3,
      title: 'Department Routing',
      description: 'Documents are routed to relevant departments and stakeholders',
      icon: Users
    },
    {
      step: 4,
      title: 'Real-time Insights',
      description: 'Dashboards update with processed information and analytics',
      icon: BarChart3
    }
  ];

  return (
    <section id="solution" className="py-20 bg-gradient-to-br from-primary/5 via-background to-secondary/5">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Intelligent Document Express Solution
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto">
            Transform chaotic document management into streamlined, intelligent workflows that save time, 
            ensure compliance, and boost productivity across all KMRL departments.
          </p>
        </div>

        {/* Solution Features */}
        <div className="grid lg:grid-cols-2 gap-12 mb-20">
          {/* Left: Feature List */}
          <div className="space-y-6">
            {solutions.map((solution, index) => (
              <div
                key={index}
                className={`cursor-pointer transition-all duration-300 ${
                  activeTab === index 
                    ? 'bg-primary/10 border-primary shadow-elevated' 
                    : 'bg-card hover:bg-card-hover border-border'
                } border rounded-xl p-6`}
                onClick={() => setActiveTab(index)}
              >
                <div className="flex items-start space-x-4">
                  <div className={`flex-shrink-0 p-3 rounded-lg ${
                    activeTab === index 
                      ? 'bg-primary text-primary-foreground' 
                      : 'bg-primary/10 text-primary'
                  }`}>
                    <solution.icon className="h-6 w-6" />
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg mb-2">{solution.title}</h3>
                    <p className="text-muted-foreground">{solution.description}</p>
                    
                    {activeTab === index && (
                      <div className="mt-4 animate-fade-in">
                        <p className="text-foreground mb-4">{solution.details}</p>
                        <div className="grid grid-cols-2 gap-2">
                          {solution.benefits.map((benefit, idx) => (
                            <div key={idx} className="flex items-center space-x-2">
                              <CheckCircle className="h-4 w-4 text-success" />
                              <span className="text-sm">{benefit}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Right: Visual Mockup */}
          <div className="relative">
            <div className="bg-card rounded-2xl p-6 shadow-floating border">
              <div className="space-y-4">
                {/* Mock Dashboard Header */}
                <div className="flex items-center justify-between pb-4 border-b">
                  <h4 className="font-semibold">Engineering Dashboard</h4>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-success rounded-full"></div>
                    <span className="text-sm text-muted-foreground">Live</span>
                  </div>
                </div>

                {/* Mock Notifications */}
                <div className="space-y-3">
                  <div className="flex items-center space-x-3 p-3 bg-warning/10 rounded-lg border-l-4 border-warning">
                    <Bell className="h-5 w-5 text-warning" />
                    <div className="flex-1">
                      <div className="font-medium text-sm">Safety Protocol Update</div>
                      <div className="text-xs text-muted-foreground">Due in 2 hours</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3 p-3 bg-primary/10 rounded-lg border-l-4 border-primary">
                    <FileCheck className="h-5 w-5 text-primary" />
                    <div className="flex-1">
                      <div className="font-medium text-sm">Maintenance Reports Processed</div>
                      <div className="text-xs text-muted-foreground">42 documents analyzed</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3 p-3 bg-success/10 rounded-lg border-l-4 border-success">
                    <CheckCircle className="h-5 w-5 text-success" />
                    <div className="flex-1">
                      <div className="font-medium text-sm">Compliance Check Complete</div>
                      <div className="text-xs text-muted-foreground">All systems operational</div>
                    </div>
                  </div>
                </div>

                {/* Mock Stats */}
                <div className="grid grid-cols-3 gap-4 pt-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">247</div>
                    <div className="text-xs text-muted-foreground">Today's Docs</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-secondary">98%</div>
                    <div className="text-xs text-muted-foreground">Processed</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-warning">3</div>
                    <div className="text-xs text-muted-foreground">Pending</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 bg-success text-success-foreground rounded-full p-3 shadow-floating animate-pulse">
              <Zap className="h-6 w-6" />
            </div>
          </div>
        </div>

        {/* Process Flow */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-center mb-12">How It Works</h3>
          
          <div className="relative">
            {/* Connection Lines */}
            <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-primary via-secondary to-primary"></div>
            
            <div className="grid lg:grid-cols-4 gap-8">
              {processSteps.map((step, index) => (
                <div key={index} className="relative text-center">
                  <div className="relative z-10 bg-background">
                    <div className="mx-auto w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center text-white font-bold text-lg mb-4 shadow-elevated">
                      <step.icon className="h-8 w-8" />
                    </div>
                    <h4 className="font-semibold mb-2">{step.title}</h4>
                    <p className="text-muted-foreground text-sm">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Results & Benefits */}
        <div className="bg-gradient-to-r from-primary/10 via-secondary/10 to-primary/10 rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-bold mb-8">Expected Outcomes</h3>
          
          <div className="grid md:grid-cols-4 gap-6 mb-8">
            <div className="bg-card rounded-lg p-6 shadow-card">
              <div className="text-3xl font-bold text-success mb-2">85%</div>
              <div className="text-sm text-muted-foreground">Time Reduction</div>
              <div className="text-xs text-muted-foreground mt-1">In document processing</div>
            </div>
            <div className="bg-card rounded-lg p-6 shadow-card">
              <div className="text-3xl font-bold text-primary mb-2">99%</div>
              <div className="text-sm text-muted-foreground">Accuracy Rate</div>
              <div className="text-xs text-muted-foreground mt-1">In categorization</div>
            </div>
            <div className="bg-card rounded-lg p-6 shadow-card">
              <div className="text-3xl font-bold text-secondary mb-2">100%</div>
              <div className="text-sm text-muted-foreground">Compliance</div>
              <div className="text-xs text-muted-foreground mt-1">Deadline tracking</div>
            </div>
            <div className="bg-card rounded-lg p-6 shadow-card">
              <div className="text-3xl font-bold text-warning mb-2">24/7</div>
              <div className="text-sm text-muted-foreground">Availability</div>
              <div className="text-xs text-muted-foreground mt-1">System uptime</div>
            </div>
          </div>

          <Button size="lg" className="hero-gradient text-white">
            See Live Demo
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
};