import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Search, 
  Filter, 
  Download, 
  Eye, 
  MoreVertical,
  Calendar,
  User,
  Building,
  FileText,
  AlertTriangle,
  CheckCircle,
  Clock,
  Star,
  Archive
} from 'lucide-react';

interface Document {
  id: string;
  title: string;
  type: 'Maintenance' | 'Financial' | 'Safety' | 'Engineering' | 'HR' | 'Operations';
  author: string;
  department: string;
  size: string;
  summary: string;
  tags: string[];
  status: 'critical' | 'alert' | 'new' | 'completed' | 'archived';
  uploadDate: string;
  deadline?: string;
  priority: 'high' | 'medium' | 'low';
  readStatus: 'unread' | 'read' | 'starred';
}

export const DocumentLibrary = () => {
  const { user } = useAuth();
  const { t } = useTheme();
  const [documents, setDocuments] = useState<Document[]>([]);
  const [filteredDocs, setFilteredDocs] = useState<Document[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [selectedDepartment, setSelectedDepartment] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('date');
  const [isLoading, setIsLoading] = useState(true);

  // Mock document data based on user role
  useEffect(() => {
    const generateMockDocs = () => {
      const mockDocs: Document[] = [
        {
          id: '1',
          title: 'Monthly Safety Compliance Report - Q3 2024',
          type: 'Safety',
          author: 'Safety Inspector Kumar',
          department: 'Safety',
          size: '2.4 MB',
          summary: 'Comprehensive safety audit covering all metro stations, identifying 3 critical issues requiring immediate attention.',
          tags: ['safety', 'compliance', 'audit', 'quarterly'],
          status: 'critical',
          uploadDate: '2024-09-12',
          deadline: '2024-09-20',
          priority: 'high',
          readStatus: 'unread'
        },
        {
          id: '2',
          title: 'Train Maintenance Schedule - October 2024',
          type: 'Engineering',
          author: 'Maintenance Engineer Raj',
          department: 'Engineering',
          size: '1.8 MB',
          summary: 'Detailed maintenance schedule for all metro trains including preventive and corrective maintenance tasks.',
          tags: ['maintenance', 'schedule', 'trains', 'engineering'],
          status: 'new',
          uploadDate: '2024-09-14',
          priority: 'medium',
          readStatus: 'read'
        },
        {
          id: '3',
          title: 'Budget Allocation Report - Metro Expansion Phase 2',
          type: 'Financial',
          author: 'Finance Manager Priya',
          department: 'Finance',
          size: '5.2 MB',
          summary: 'Financial breakdown for Phase 2 expansion covering Kakkanad to InfoPark route with cost projections.',
          tags: ['budget', 'expansion', 'finance', 'phase2'],
          status: 'alert',
          uploadDate: '2024-09-10',
          deadline: '2024-09-25',
          priority: 'high',
          readStatus: 'starred'
        },
        {
          id: '4',
          title: 'Employee Performance Reviews - September 2024',
          type: 'HR',
          author: 'HR Manager Sunitha',
          department: 'HR',
          size: '3.1 MB',
          summary: 'Monthly performance evaluation reports for all departments with recommendations for promotions.',
          tags: ['hr', 'performance', 'evaluation', 'monthly'],
          status: 'completed',
          uploadDate: '2024-09-08',
          priority: 'medium',
          readStatus: 'read'
        },
        {
          id: '5',
          title: 'Operational Efficiency Analysis - Aluva Line',
          type: 'Operations',
          author: 'Operations Chief Nair',
          department: 'Operations',
          size: '4.3 MB',
          summary: 'Analysis of passenger flow, timing efficiency, and operational bottlenecks on the Aluva line.',
          tags: ['operations', 'efficiency', 'aluva', 'analysis'],
          status: 'new',
          uploadDate: '2024-09-13',
          priority: 'medium',
          readStatus: 'unread'
        },
        {
          id: '6',
          title: 'Infrastructure Upgrade Proposal - Smart Ticketing',
          type: 'Engineering',
          author: 'Tech Lead Vishnu',
          department: 'Engineering',
          size: '6.7 MB',
          summary: 'Comprehensive proposal for implementing QR code-based smart ticketing system across all stations.',
          tags: ['infrastructure', 'smart-ticketing', 'upgrade', 'technology'],
          status: 'alert',
          uploadDate: '2024-09-11',
          deadline: '2024-09-30',
          priority: 'high',
          readStatus: 'starred'
        }
      ];

      // Filter documents based on user role
      if (user?.role !== 'Admin') {
        return mockDocs.filter(doc => 
          doc.department === user?.role || 
          doc.type === user?.role ||
          doc.status === 'critical'
        );
      }
      
      return mockDocs;
    };

    setTimeout(() => {
      const docs = generateMockDocs();
      setDocuments(docs);
      setFilteredDocs(docs);
      setIsLoading(false);
    }, 1000);
  }, [user?.role]);

  // Filter and search functionality
  useEffect(() => {
    let filtered = documents;

    if (searchQuery) {
      filtered = filtered.filter(doc =>
        doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        doc.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
        doc.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }

    if (selectedType !== 'all') {
      filtered = filtered.filter(doc => doc.type === selectedType);
    }

    if (selectedDepartment !== 'all') {
      filtered = filtered.filter(doc => doc.department === selectedDepartment);
    }

    // Sort documents
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'date':
          return new Date(b.uploadDate).getTime() - new Date(a.uploadDate).getTime();
        case 'priority':
          const priorityOrder = { high: 3, medium: 2, low: 1 };
          return priorityOrder[b.priority] - priorityOrder[a.priority];
        case 'title':
          return a.title.localeCompare(b.title);
        default:
          return 0;
      }
    });

    setFilteredDocs(filtered);
  }, [documents, searchQuery, selectedType, selectedDepartment, sortBy]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'critical': return 'bg-destructive text-destructive-foreground';
      case 'alert': return 'bg-warning text-warning-foreground';
      case 'new': return 'bg-success text-success-foreground';
      case 'completed': return 'bg-primary text-primary-foreground';
      case 'archived': return 'bg-muted text-muted-foreground';
      default: return 'bg-secondary text-secondary-foreground';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'critical': return <AlertTriangle className="h-4 w-4" />;
      case 'alert': return <Clock className="h-4 w-4" />;
      case 'new': return <CheckCircle className="h-4 w-4" />;
      case 'completed': return <CheckCircle className="h-4 w-4" />;
      case 'archived': return <Archive className="h-4 w-4" />;
      default: return <FileText className="h-4 w-4" />;
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold">Document Library</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="bg-card rounded-xl p-6 shadow-card animate-pulse">
              <div className="h-4 bg-muted rounded mb-4"></div>
              <div className="h-3 bg-muted rounded mb-2"></div>
              <div className="h-3 bg-muted rounded mb-4"></div>
              <div className="flex space-x-2">
                <div className="h-6 w-16 bg-muted rounded"></div>
                <div className="h-6 w-20 bg-muted rounded"></div>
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
        <h2 className="text-2xl font-bold">Document Library</h2>
        <div className="text-sm text-muted-foreground">
          {filteredDocs.length} of {documents.length} documents
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-card rounded-xl p-6 shadow-card">
        <div className="grid md:grid-cols-4 gap-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search documents..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Type Filter */}
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="px-3 py-2 border border-border rounded-md bg-background text-foreground"
          >
            <option value="all">All Types</option>
            <option value="Safety">Safety</option>
            <option value="Engineering">Engineering</option>
            <option value="Financial">Financial</option>
            <option value="HR">HR</option>
            <option value="Operations">Operations</option>
            <option value="Maintenance">Maintenance</option>
          </select>

          {/* Department Filter */}
          <select
            value={selectedDepartment}
            onChange={(e) => setSelectedDepartment(e.target.value)}
            className="px-3 py-2 border border-border rounded-md bg-background text-foreground"
          >
            <option value="all">All Departments</option>
            <option value="Safety">Safety</option>
            <option value="Engineering">Engineering</option>
            <option value="Finance">Finance</option>
            <option value="HR">HR</option>
            <option value="Operations">Operations</option>
          </select>

          {/* Sort */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-3 py-2 border border-border rounded-md bg-background text-foreground"
          >
            <option value="date">Sort by Date</option>
            <option value="priority">Sort by Priority</option>
            <option value="title">Sort by Title</option>
          </select>
        </div>
      </div>

      {/* Document Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDocs.map((doc) => (
          <div key={doc.id} className="bg-card rounded-xl p-6 shadow-card hover:shadow-lg transition-all duration-300 group">
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-2">
                {getStatusIcon(doc.status)}
                <Badge className={`${getStatusColor(doc.status)} text-xs`}>
                  {doc.status.toUpperCase()}
                </Badge>
              </div>
              <div className="flex items-center space-x-1">
                {doc.readStatus === 'starred' && (
                  <Star className="h-4 w-4 text-warning fill-warning" />
                )}
                <Button variant="ghost" size="sm">
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Title */}
            <h3 className="font-semibold text-sm mb-3 line-clamp-2 group-hover:text-primary transition-colors">
              {doc.title}
            </h3>

            {/* Meta Info */}
            <div className="space-y-2 mb-4 text-xs text-muted-foreground">
              <div className="flex items-center space-x-2">
                <User className="h-3 w-3" />
                <span>{doc.author}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Building className="h-3 w-3" />
                <span>{doc.department}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Calendar className="h-3 w-3" />
                <span>{new Date(doc.uploadDate).toLocaleDateString()}</span>
              </div>
              {doc.deadline && (
                <div className="flex items-center space-x-2 text-warning">
                  <Clock className="h-3 w-3" />
                  <span>Due: {new Date(doc.deadline).toLocaleDateString()}</span>
                </div>
              )}
            </div>

            {/* Summary */}
            <p className="text-xs text-muted-foreground mb-4 line-clamp-3">
              {doc.summary}
            </p>

            {/* Tags */}
            <div className="flex flex-wrap gap-1 mb-4">
              {doc.tags.slice(0, 3).map((tag) => (
                <Badge key={tag} variant="outline" className="text-xs">
                  {tag}
                </Badge>
              ))}
              {doc.tags.length > 3 && (
                <Badge variant="outline" className="text-xs">
                  +{doc.tags.length - 3}
                </Badge>
              )}
            </div>

            {/* Actions */}
            <div className="flex items-center justify-between pt-4 border-t border-border">
              <span className="text-xs text-muted-foreground">{doc.size}</span>
              <div className="flex items-center space-x-2">
                <Button variant="ghost" size="sm">
                  <Eye className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="sm">
                  <Download className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* No Results */}
      {filteredDocs.length === 0 && (
        <div className="bg-card rounded-xl p-12 shadow-card text-center">
          <FileText className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">No documents found</h3>
          <p className="text-muted-foreground">
            Try adjusting your search criteria or filters to find what you're looking for.
          </p>
        </div>
      )}
    </div>
  );
};