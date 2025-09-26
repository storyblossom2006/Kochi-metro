import { FileX, Clock, AlertTriangle, Search, Users, TrendingDown } from 'lucide-react';

export const ProblemSection = () => {
  const problems = [
    {
      icon: FileX,
      title: 'Document Overload Crisis',
      description: 'KMRL departments process thousands of maintenance reports, financial invoices, safety circulars, and HR policies daily, leading to information bottlenecks.',
      stats: '2000+ documents daily'
    },
    {
      icon: Clock,
      title: 'Time-Consuming Manual Processes',
      description: 'Staff spend 60% of their time searching, sorting, and categorizing documents instead of focusing on core metro operations.',
      stats: '10+ hours weekly searching'
    },
    {
      icon: Search,
      title: 'Inefficient Document Discovery',
      description: 'Critical safety updates and operational guidelines get buried in email chains and shared folders, creating compliance risks.',
      stats: '40% documents missed'
    },
    {
      icon: AlertTriangle,
      title: 'Compliance & Safety Risks',
      description: 'Missing deadlines for regulatory reports and delayed safety protocol updates pose serious operational and legal risks.',
      stats: '23% missed deadlines'
    },
    {
      icon: Users,
      title: 'Cross-Department Silos',
      description: 'Engineering, Finance, HR, Operations, and Safety teams work in isolation, leading to duplicated efforts and miscommunication.',
      stats: '5 disconnected systems'
    },
    {
      icon: TrendingDown,
      title: 'Productivity Impact',
      description: 'Manual document management reduces overall operational efficiency and increases operational costs across all departments.',
      stats: '35% efficiency loss'
    }
  ];

  return (
    <section id="problem" className="py-20 bg-destructive/5">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-destructive">
            The Document Management Crisis at KMRL
          </h2>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto">
            Every day, KMRL departments struggle with overwhelming document volumes that impact operational efficiency, 
            compliance, and safety across Engineering, Finance, HR, Operations, and Safety teams.
          </p>
        </div>

        {/* Problems Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {problems.map((problem, index) => (
            <div
              key={index}
              className="bg-card rounded-xl p-6 shadow-card hover:shadow-elevated transition-all duration-300 border-l-4 border-destructive/30 animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 p-3 rounded-lg bg-destructive/10">
                  <problem.icon className="h-6 w-6 text-destructive" />
                </div>
                
                <div className="flex-1">
                  <h3 className="font-semibold text-lg mb-2 text-destructive">
                    {problem.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed mb-3">
                    {problem.description}
                  </p>
                  <div className="inline-block bg-destructive/10 text-destructive text-sm font-medium px-3 py-1 rounded-full">
                    {problem.stats}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Real-world Examples */}
        <div className="bg-card rounded-2xl p-8 shadow-elevated">
          <h3 className="text-2xl font-bold mb-8 text-center">Real-World Impact Examples</h3>
          
          <div className="grid md:grid-cols-2 gap-8">
            {/* Engineering Example */}
            <div className="space-y-4">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <span className="text-primary font-bold">E</span>
                </div>
                <h4 className="font-semibold text-lg">Engineering Department</h4>
              </div>
              <div className="bg-destructive/5 rounded-lg p-4 border-l-4 border-destructive/30">
                <p className="text-muted-foreground">
                  "Daily maintenance reports from 42 stations pile up in shared folders. Engineers spend 3 hours daily 
                  just finding relevant technical documents, delaying critical infrastructure maintenance decisions."
                </p>
              </div>
            </div>

            {/* Finance Example */}
            <div className="space-y-4">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center">
                  <span className="text-secondary font-bold">F</span>
                </div>
                <h4 className="font-semibold text-lg">Finance Department</h4>
              </div>
              <div className="bg-destructive/5 rounded-lg p-4 border-l-4 border-destructive/30">
                <p className="text-muted-foreground">
                  "Processing vendor invoices requires cross-referencing 15+ document types. Manual verification 
                  takes 2 weeks per invoice batch, causing payment delays and vendor relationship issues."
                </p>
              </div>
            </div>

            {/* Safety Example */}
            <div className="space-y-4">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-warning/10 rounded-full flex items-center justify-center">
                  <span className="text-warning font-bold">S</span>
                </div>
                <h4 className="font-semibold text-lg">Safety Department</h4>
              </div>
              <div className="bg-destructive/5 rounded-lg p-4 border-l-4 border-destructive/30">
                <p className="text-muted-foreground">
                  "Critical safety circulars get lost in email chains. Last month, an important safety protocol 
                  update was missed by 3 stations, creating potential passenger safety risks."
                </p>
              </div>
            </div>

            {/* Operations Example */}
            <div className="space-y-4">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <span className="text-primary font-bold">O</span>
                </div>
                <h4 className="font-semibold text-lg">Operations Department</h4>
              </div>
              <div className="bg-destructive/5 rounded-lg p-4 border-l-4 border-destructive/30">
                <p className="text-muted-foreground">
                  "Train scheduling documents, passenger complaint reports, and operational updates are scattered 
                  across 5 different systems, making real-time decision-making nearly impossible."
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Impact Summary */}
        <div className="text-center mt-12 bg-gradient-to-r from-destructive/10 to-warning/10 rounded-2xl p-8">
          <h3 className="text-2xl font-bold mb-4 text-destructive">The Cost of Inefficiency</h3>
          <div className="grid md:grid-cols-4 gap-6">
            <div>
              <div className="text-3xl font-bold text-destructive mb-2">₹2.5Cr</div>
              <div className="text-sm text-muted-foreground">Annual productivity loss</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-destructive mb-2">120hrs</div>
              <div className="text-sm text-muted-foreground">Weekly wasted time</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-destructive mb-2">45%</div>
              <div className="text-sm text-muted-foreground">Employee frustration</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-destructive mb-2">23</div>
              <div className="text-sm text-muted-foreground">Compliance violations</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};