import { useState, Suspense, lazy } from 'react';
import { useAuth, UserRole } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';
import { Navigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { 
  LayoutDashboard, 
  FileText, 
  Upload, 
  Bell, 
  Settings, 
  User,
  LogOut,
  Menu,
  X,
  Search,
  Filter,
  MoreVertical,
  AlertTriangle,
  CheckCircle,
  Clock,
  Loader2
} from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import { ErrorBoundary, LoadingError, NetworkStatus } from '@/components/dashboard/ErrorBoundary';
import { DocumentChart } from '@/components/dashboard/DocumentChart';

// Lazy load components for better performance
const DocumentLibrary = lazy(() => import('@/components/dashboard/DocumentLibrary').then(module => ({ default: module.DocumentLibrary })));
const UploadSection = lazy(() => import('@/components/dashboard/UploadSection').then(module => ({ default: module.UploadSection })));
const NotificationsPanel = lazy(() => import('@/components/dashboard/NotificationsPanel').then(module => ({ default: module.NotificationsPanel })));
const SettingsPanel = lazy(() => import('@/components/dashboard/SettingsPanel').then(module => ({ default: module.SettingsPanel })));

export const Dashboard = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const { theme, language, toggleTheme, toggleLanguage, t } = useTheme();
  
  const [activeSection, setActiveSection] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Redirect if not authenticated
  if (!isAuthenticated || !user) {
    return <Navigate to="/" replace />;
  }

  const handleLogout = () => {
    logout();
    toast({
      title: 'Logged out successfully',
      description: 'Thank you for using Document Express',
    });
  };

  const navigationItems = [
    { key: 'dashboard', icon: LayoutDashboard, label: t('dashboard') },
    { key: 'documents', icon: FileText, label: t('documents') },
    { key: 'upload', icon: Upload, label: t('upload') },
    { key: 'notifications', icon: Bell, label: t('notifications') },
    { key: 'settings', icon: Settings, label: t('settings') },
  ];

  // Mock data based on user role
  const getDashboardData = (role: UserRole) => {
    const baseData = {
      documentsToday: Math.floor(Math.random() * 100) + 50,
      documentsTotal: Math.floor(Math.random() * 5000) + 2000,
      completionRate: Math.floor(Math.random() * 30) + 70,
      pendingTasks: Math.floor(Math.random() * 20) + 5
    };

    const roleSpecificData = {
      Admin: { 
        ...baseData, 
        specialMetric: 'System Uptime', 
        specialValue: '99.9%',
        color: 'text-primary'
      },
      Engineering: { 
        ...baseData, 
        specialMetric: 'Maintenance Reports', 
        specialValue: baseData.documentsToday + ' Processed',
        color: 'text-primary'
      },
      Finance: { 
        ...baseData, 
        specialMetric: 'Invoice Processing', 
        specialValue: '₹2.4Cr Processed',
        color: 'text-secondary'
      },
      Safety: { 
        ...baseData, 
        specialMetric: 'Safety Alerts', 
        specialValue: '3 Active',
        color: 'text-warning'
      },
      Operations: { 
        ...baseData, 
        specialMetric: 'Train Status', 
        specialValue: '42 Operational',
        color: 'text-success'
      },
      HR: { 
        ...baseData, 
        specialMetric: 'Employee Records', 
        specialValue: '1,247 Updated',
        color: 'text-secondary'
      }
    };

    return roleSpecificData[role];
  };

  const dashboardData = getDashboardData(user.role);

  const recentNotifications = [
    {
      id: 1,
      type: 'warning',
      title: 'Safety Protocol Update Required',
      message: 'New safety guidelines need review by Safety team',
      time: '2 hours ago',
      priority: 'high'
    },
    {
      id: 2,
      type: 'success',
      title: 'Documents Processed Successfully',
      message: `${dashboardData.documentsToday} documents processed today`,
      time: '4 hours ago',
      priority: 'medium'
    },
    {
      id: 3,
      type: 'info',
      title: 'Weekly Report Available',
      message: 'Department performance report is ready for review',
      time: '1 day ago',
      priority: 'low'
    }
  ];

  const moreNotifications = [
    {
      id: 4,
      type: 'info',
      title: 'System Maintenance Scheduled',
      message: 'Planned maintenance window this weekend',
      time: '2 days ago',
      priority: 'medium'
    },
    {
      id: 5,
      type: 'success',
      title: 'Backup Completed',
      message: 'Daily backup completed successfully',
      time: '3 days ago',
      priority: 'low'
    },
    {
      id: 6,
      type: 'warning',
      title: 'Storage Usage Alert',
      message: 'Storage is 85% full, consider cleanup',
      time: '4 days ago',
      priority: 'medium'
    },
    {
      id: 7,
      type: 'info',
      title: 'New Features Available',
      message: 'Check out the latest updates in Document Express',
      time: '1 week ago',
      priority: 'low'
    }
  ];

  const renderDashboardContent = () => (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="bg-gradient-to-r from-primary/10 via-secondary/10 to-primary/10 rounded-xl p-6">
        <h1 className="text-2xl font-bold mb-2">
          {t('dashboard.welcome')}, {user.name}!
        </h1>
        <p className="text-muted-foreground">
          {user.role} {t('dashboard.dept_dashboard')} - {new Date().toLocaleDateString()}
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid md:grid-cols-4 gap-6">
        <div className="bg-card rounded-xl p-6 shadow-card">
          <div className="flex items-center justify-between mb-2">
            <FileText className="h-8 w-8 text-primary" />
            <MoreVertical className="h-4 w-4 text-muted-foreground" />
          </div>
          <div className="text-2xl font-bold text-primary">{dashboardData.documentsToday}</div>
          <div className="text-sm text-muted-foreground">{t('dashboard.documents_today')}</div>
        </div>

        <div className="bg-card rounded-xl p-6 shadow-card">
          <div className="flex items-center justify-between mb-2">
            <CheckCircle className="h-8 w-8 text-success" />
            <MoreVertical className="h-4 w-4 text-muted-foreground" />
          </div>
          <div className="text-2xl font-bold text-success">{dashboardData.completionRate}%</div>
          <div className="text-sm text-muted-foreground">{t('dashboard.completion_rate')}</div>
        </div>

        <div className="bg-card rounded-xl p-6 shadow-card">
          <div className="flex items-center justify-between mb-2">
            <Clock className="h-8 w-8 text-warning" />
            <MoreVertical className="h-4 w-4 text-muted-foreground" />
          </div>
          <div className="text-2xl font-bold text-warning">{dashboardData.pendingTasks}</div>
          <div className="text-sm text-muted-foreground">{t('dashboard.pending_tasks')}</div>
        </div>

        <div className="bg-card rounded-xl p-6 shadow-card">
          <div className="flex items-center justify-between mb-2">
            <LayoutDashboard className={`h-8 w-8 ${dashboardData.color}`} />
            <MoreVertical className="h-4 w-4 text-muted-foreground" />
          </div>
          <div className={`text-2xl font-bold ${dashboardData.color}`}>{dashboardData.specialValue}</div>
          <div className="text-sm text-muted-foreground">{dashboardData.specialMetric}</div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-card rounded-xl p-6 shadow-card mb-6">
        <h3 className="text-lg font-semibold mb-4">{t('dashboard.quick_actions')}</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <Button variant="outline" className="justify-start" onClick={() => setActiveSection('upload')}>
            <Upload className="h-4 w-4 mr-2" />
            {t('dashboard.upload_new')}
          </Button>
          <Button variant="outline" className="justify-start" onClick={() => setActiveSection('documents')}>
            <Search className="h-4 w-4 mr-2" />
            {t('dashboard.search_docs')}
          </Button>
          <Button variant="outline" className="justify-start">
            <Filter className="h-4 w-4 mr-2" />
            {t('dashboard.filter_dept')}
          </Button>
          <Button variant="outline" className="justify-start" onClick={() => setActiveSection('notifications')}>
            <Bell className="h-4 w-4 mr-2" />
            {t('dashboard.view_all_notifications')}
          </Button>
        </div>
      </div>

      {/* Chart and Notifications */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Document Distribution Chart */}
        <DocumentChart />

        {/* More Notifications */}
        <div className="bg-card rounded-xl p-6 shadow-card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold flex items-center">
              <Bell className="h-5 w-5 mr-2" />
              {t('dashboard.more_notifications')}
            </h3>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => setActiveSection('notifications')}
              className="text-primary hover:text-primary-foreground hover:bg-primary"
            >
              {t('common.more')}
            </Button>
          </div>
          <div className="space-y-3 max-h-80 overflow-y-auto">
            {[...recentNotifications.slice(0, 2), ...moreNotifications.slice(0, 4)].map((notification) => (
              <div key={notification.id} className="flex items-start space-x-3 p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
                <div className={`flex-shrink-0 w-2 h-2 rounded-full mt-2 ${
                  notification.type === 'warning' ? 'bg-warning' :
                  notification.type === 'success' ? 'bg-success' : 'bg-primary'
                }`} />
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-sm">{notification.title}</div>
                  <div className="text-xs text-muted-foreground mt-1">{notification.message}</div>
                  <div className="text-xs text-muted-foreground mt-1">{notification.time}</div>
                </div>
                {notification.priority === 'high' && (
                  <AlertTriangle className="h-4 w-4 text-warning" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const LoadingFallback = () => (
    <div className="flex items-center justify-center p-8">
      <Loader2 className="h-8 w-8 animate-spin text-primary" />
      <span className="ml-2 text-muted-foreground">Loading...</span>
    </div>
  );

  const renderContent = () => {
    const content = (() => {
      switch (activeSection) {
        case 'documents':
          return <DocumentLibrary />;
        case 'upload':
          return <UploadSection />;
        case 'notifications':
          return <NotificationsPanel />;
        case 'settings':
          return <SettingsPanel />;
        default:
          return renderDashboardContent();
      }
    })();

    if (activeSection === 'dashboard') {
      return content; // Dashboard content doesn't need Suspense
    }

    return (
      <ErrorBoundary fallback={<LoadingError onRetry={() => window.location.reload()} />}>
        <Suspense fallback={<LoadingFallback />}>
          {content}
        </Suspense>
      </ErrorBoundary>
    );
  };

  return (
    <ErrorBoundary>
      <NetworkStatus />
      <div className="min-h-screen bg-background">
        {/* Top Navigation */}
      <nav className="bg-card border-b border-border">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Left Side */}
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                className="lg:hidden"
              >
                {isSidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </Button>
              <div>
                <h1 className="text-xl font-bold text-primary">Document Express</h1>
                <p className="text-sm text-muted-foreground">{user.role} Dashboard</p>
              </div>
            </div>

            {/* Right Side */}
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" onClick={toggleLanguage}>
                {language === 'en' ? 'മലയാളം' : 'English'}
              </Button>
              
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground text-sm font-bold">
                  {user.name.charAt(0)}
                </div>
                <span className="hidden md:block text-sm">{user.name}</span>
              </div>

              <Button variant="ghost" size="sm" onClick={handleLogout}>
                <LogOut className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <div className="flex">
        {/* Sidebar */}
        <aside className={`${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0 fixed lg:relative z-40 lg:z-0 w-64 h-screen lg:h-auto bg-card border-r border-border transition-transform duration-300`}>
          <div className="p-6">
            <nav className="space-y-2">
              {navigationItems.map((item) => (
                <Button
                  key={item.key}
                  variant={activeSection === item.key ? 'secondary' : 'ghost'}
                  className="w-full justify-start"
                  onClick={() => {
                    setActiveSection(item.key);
                    setIsSidebarOpen(false);
                  }}
                >
                  <item.icon className="h-4 w-4 mr-2" />
                  {item.label}
                </Button>
              ))}
            </nav>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          {renderContent()}
        </main>
      </div>

      {/* Sidebar Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
      </div>
    </ErrorBoundary>
  );
};