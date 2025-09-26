import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { 
  Bell, 
  Search, 
  Filter, 
  MoreVertical,
  AlertTriangle,
  CheckCircle,
  Clock,
  Info,
  Star,
  Archive,
  Trash2,
  Mail,
  MailOpen,
  Calendar,
  Building
} from 'lucide-react';

interface Notification {
  id: string;
  type: 'critical' | 'warning' | 'info' | 'success';
  title: string;
  message: string;
  department: string;
  timestamp: string;
  priority: 'high' | 'medium' | 'low';
  isRead: boolean;
  isStarred: boolean;
  isArchived: boolean;
  actionRequired: boolean;
  relatedDocId?: string;
}

export const NotificationsPanel = () => {
  const { user } = useAuth();
  const { t } = useTheme();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [filteredNotifications, setFilteredNotifications] = useState<Notification[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'unread' | 'starred' | 'archived'>('all');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [isLoading, setIsLoading] = useState(true);

  // Generate mock notifications based on user role
  useEffect(() => {
    const generateNotifications = () => {
      const baseNotifications: Notification[] = [
        {
          id: '1',
          type: 'critical',
          title: 'Safety Compliance Review Required',
          message: 'Emergency safety protocol update needs immediate review by Safety team. New guidelines for platform safety during peak hours.',
          department: 'Safety',
          timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), // 2 hours ago
          priority: 'high',
          isRead: false,
          isStarred: true,
          isArchived: false,
          actionRequired: true,
          relatedDocId: 'doc-001'
        },
        {
          id: '2',
          type: 'warning',
          title: 'Budget Approval Deadline Approaching',
          message: 'Phase 2 expansion budget proposal needs approval by September 25th. Finance team review required.',
          department: 'Finance',
          timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(), // 4 hours ago
          priority: 'high',
          isRead: false,
          isStarred: false,
          isArchived: false,
          actionRequired: true,
          relatedDocId: 'doc-003'
        },
        {
          id: '3',
          type: 'success',
          title: 'Monthly Reports Successfully Processed',
          message: `${Math.floor(Math.random() * 50) + 150} documents have been successfully processed and categorized for your department.`,
          department: user?.role || 'Admin',
          timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(), // 6 hours ago
          priority: 'medium',
          isRead: true,
          isStarred: false,
          isArchived: false,
          actionRequired: false
        },
        {
          id: '4',
          type: 'info',
          title: 'System Maintenance Scheduled',
          message: 'Document Express will undergo scheduled maintenance on September 20th from 2:00 AM to 4:00 AM IST.',
          department: 'IT',
          timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), // 1 day ago
          priority: 'medium',
          isRead: true,
          isStarred: false,
          isArchived: false,
          actionRequired: false
        },
        {
          id: '5',
          type: 'warning',
          title: 'Train Maintenance Schedule Update',
          message: 'October maintenance schedule has been updated. Engineering team please review the new timeline and resource allocation.',
          department: 'Engineering',
          timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), // 1 day ago
          priority: 'medium',
          isRead: false,
          isStarred: false,
          isArchived: false,
          actionRequired: true,
          relatedDocId: 'doc-002'
        },
        {
          id: '6',
          type: 'info',
          title: 'New Employee Onboarding Documents',
          message: 'HR policy updates for new employee onboarding process are now available for review.',
          department: 'HR',
          timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), // 2 days ago
          priority: 'low',
          isRead: true,
          isStarred: false,
          isArchived: false,
          actionRequired: false,
          relatedDocId: 'doc-004'
        },
        {
          id: '7',
          type: 'success',
          title: 'Operational Efficiency Report Generated',
          message: 'Weekly operational efficiency report for Aluva line has been generated and is ready for review.',
          department: 'Operations',
          timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(), // 3 days ago
          priority: 'medium',
          isRead: false,
          isStarred: true,
          isArchived: false,
          actionRequired: false,
          relatedDocId: 'doc-005'
        },
        {
          id: '8',
          type: 'critical',
          title: 'Infrastructure Upgrade Approval Needed',
          message: 'Smart ticketing system proposal requires immediate approval from Engineering and Finance departments.',
          department: 'Engineering',
          timestamp: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(), // 4 days ago
          priority: 'high',
          isRead: true,
          isStarred: true,
          isArchived: false,
          actionRequired: true,
          relatedDocId: 'doc-006'
        }
      ];

      // Filter notifications based on user role
      if (user?.role !== 'Admin') {
        return baseNotifications.filter(notif => 
          notif.department === user?.role || 
          notif.type === 'critical' ||
          notif.department === 'IT'
        );
      }

      return baseNotifications;
    };

    setTimeout(() => {
      const notifs = generateNotifications();
      setNotifications(notifs);
      setFilteredNotifications(notifs);
      setIsLoading(false);
    }, 800);
  }, [user?.role]);

  // Filter notifications
  useEffect(() => {
    let filtered = notifications;

    // Apply text search
    if (searchQuery) {
      filtered = filtered.filter(notif =>
        notif.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        notif.message.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Apply status filter
    switch (selectedFilter) {
      case 'unread':
        filtered = filtered.filter(notif => !notif.isRead);
        break;
      case 'starred':
        filtered = filtered.filter(notif => notif.isStarred);
        break;
      case 'archived':
        filtered = filtered.filter(notif => notif.isArchived);
        break;
    }

    // Apply type filter
    if (selectedType !== 'all') {
      filtered = filtered.filter(notif => notif.type === selectedType);
    }

    // Sort by timestamp (newest first)
    filtered.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

    setFilteredNotifications(filtered);
  }, [notifications, searchQuery, selectedFilter, selectedType]);

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'critical': return <AlertTriangle className="h-5 w-5 text-destructive" />;
      case 'warning': return <Clock className="h-5 w-5 text-warning" />;
      case 'success': return <CheckCircle className="h-5 w-5 text-success" />;
      case 'info': return <Info className="h-5 w-5 text-primary" />;
      default: return <Bell className="h-5 w-5 text-muted-foreground" />;
    }
  };

  const getNotificationColor = (type: string) => {
    switch (type) {
      case 'critical': return 'border-l-destructive bg-destructive/5';
      case 'warning': return 'border-l-warning bg-warning/5';
      case 'success': return 'border-l-success bg-success/5';
      case 'info': return 'border-l-primary bg-primary/5';
      default: return 'border-l-muted bg-muted/5';
    }
  };

  const formatTimestamp = (timestamp: string) => {
    const now = new Date();
    const notifDate = new Date(timestamp);
    const diffInHours = (now.getTime() - notifDate.getTime()) / (1000 * 60 * 60);

    if (diffInHours < 1) {
      const diffInMinutes = Math.floor(diffInHours * 60);
      return `${diffInMinutes} minutes ago`;
    } else if (diffInHours < 24) {
      return `${Math.floor(diffInHours)} hours ago`;
    } else {
      const diffInDays = Math.floor(diffInHours / 24);
      return `${diffInDays} days ago`;
    }
  };

  const toggleRead = (id: string) => {
    setNotifications(prev => prev.map(notif =>
      notif.id === id ? { ...notif, isRead: !notif.isRead } : notif
    ));
  };

  const toggleStar = (id: string) => {
    setNotifications(prev => prev.map(notif =>
      notif.id === id ? { ...notif, isStarred: !notif.isStarred } : notif
    ));
  };

  const archiveNotification = (id: string) => {
    setNotifications(prev => prev.map(notif =>
      notif.id === id ? { ...notif, isArchived: true } : notif
    ));
  };

  const deleteNotification = (id: string) => {
    setNotifications(prev => prev.filter(notif => notif.id !== id));
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(notif => ({ ...notif, isRead: true })));
  };

  const unreadCount = notifications.filter(n => !n.isRead && !n.isArchived).length;
  const criticalCount = notifications.filter(n => n.type === 'critical' && !n.isArchived).length;

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold">Notifications</h2>
        </div>
        <div className="space-y-4">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="bg-card rounded-xl p-6 shadow-card animate-pulse">
              <div className="flex items-start space-x-4">
                <div className="w-5 h-5 bg-muted rounded"></div>
                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-muted rounded w-3/4"></div>
                  <div className="h-3 bg-muted rounded w-full"></div>
                  <div className="h-3 bg-muted rounded w-1/2"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Notifications</h2>
          <div className="flex items-center space-x-4 mt-1">
            <span className="text-sm text-muted-foreground">
              {unreadCount} unread
            </span>
            {criticalCount > 0 && (
              <Badge variant="destructive" className="text-xs">
                {criticalCount} critical
              </Badge>
            )}
          </div>
        </div>
        
        <div className="flex space-x-2">
          <Button variant="outline" size="sm" onClick={markAllAsRead}>
            Mark all as read
          </Button>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-card rounded-xl p-4 shadow-card">
        <div className="grid md:grid-cols-4 gap-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search notifications..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Status Filter */}
          <select
            value={selectedFilter}
            onChange={(e) => setSelectedFilter(e.target.value as any)}
            className="px-3 py-2 border border-border rounded-md bg-background text-foreground"
          >
            <option value="all">All Notifications</option>
            <option value="unread">Unread</option>
            <option value="starred">Starred</option>
            <option value="archived">Archived</option>
          </select>

          {/* Type Filter */}
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="px-3 py-2 border border-border rounded-md bg-background text-foreground"
          >
            <option value="all">All Types</option>
            <option value="critical">Critical</option>
            <option value="warning">Warning</option>
            <option value="info">Info</option>
            <option value="success">Success</option>
          </select>

          {/* Quick Stats */}
          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
            <span>{filteredNotifications.length} shown</span>
          </div>
        </div>
      </div>

      {/* Notifications List */}
      <div className="space-y-3">
        {filteredNotifications.map((notification) => (
          <div
            key={notification.id}
            className={`bg-card rounded-xl p-6 shadow-card border-l-4 transition-all duration-200 hover:shadow-lg ${
              getNotificationColor(notification.type)
            } ${!notification.isRead ? 'border-r-4 border-r-primary' : ''}`}
          >
            <div className="flex items-start space-x-4">
              {/* Icon */}
              <div className="flex-shrink-0 mt-1">
                {getNotificationIcon(notification.type)}
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between mb-2">
                  <h3 className={`font-semibold text-sm ${!notification.isRead ? 'text-foreground' : 'text-muted-foreground'}`}>
                    {notification.title}
                  </h3>
                  
                  <div className="flex items-center space-x-2 ml-4">
                    {notification.actionRequired && (
                      <Badge variant="outline" className="text-xs bg-warning/10 text-warning border-warning">
                        Action Required
                      </Badge>
                    )}
                    
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => toggleStar(notification.id)}
                      className="h-6 w-6 p-0"
                    >
                      <Star className={`h-3 w-3 ${notification.isStarred ? 'fill-warning text-warning' : 'text-muted-foreground'}`} />
                    </Button>
                    
                    <div className="relative group">
                      <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                        <MoreVertical className="h-3 w-3" />
                      </Button>
                      
                      {/* Dropdown Menu */}
                      <div className="absolute right-0 top-full mt-1 bg-card border border-border rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-10 min-w-[150px]">
                        <button
                          onClick={() => toggleRead(notification.id)}
                          className="w-full px-3 py-2 text-left text-sm hover:bg-muted flex items-center space-x-2"
                        >
                          {notification.isRead ? <Mail className="h-3 w-3" /> : <MailOpen className="h-3 w-3" />}
                          <span>{notification.isRead ? 'Mark unread' : 'Mark read'}</span>
                        </button>
                        <button
                          onClick={() => archiveNotification(notification.id)}
                          className="w-full px-3 py-2 text-left text-sm hover:bg-muted flex items-center space-x-2"
                        >
                          <Archive className="h-3 w-3" />
                          <span>Archive</span>
                        </button>
                        <button
                          onClick={() => deleteNotification(notification.id)}
                          className="w-full px-3 py-2 text-left text-sm hover:bg-muted text-destructive flex items-center space-x-2"
                        >
                          <Trash2 className="h-3 w-3" />
                          <span>Delete</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                  {notification.message}
                </p>

                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-1">
                      <Building className="h-3 w-3" />
                      <span>{notification.department}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Calendar className="h-3 w-3" />
                      <span>{formatTimestamp(notification.timestamp)}</span>
                    </div>
                  </div>
                  
                  <Badge 
                    variant="outline" 
                    className={`text-xs ${
                      notification.priority === 'high' ? 'border-destructive text-destructive' :
                      notification.priority === 'medium' ? 'border-warning text-warning' :
                      'border-muted-foreground text-muted-foreground'
                    }`}
                  >
                    {notification.priority} priority
                  </Badge>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* No Results */}
      {filteredNotifications.length === 0 && (
        <div className="bg-card rounded-xl p-12 shadow-card text-center">
          <Bell className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">No notifications found</h3>
          <p className="text-muted-foreground">
            {searchQuery || selectedFilter !== 'all' || selectedType !== 'all'
              ? 'Try adjusting your filters to see more notifications.'
              : 'You\'re all caught up! No new notifications at the moment.'}
          </p>
        </div>
      )}
    </div>
  );
};