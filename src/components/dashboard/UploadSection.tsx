import { useState, useRef, useCallback } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { toast } from '@/hooks/use-toast';
import { 
  Upload, 
  FileText, 
  Image, 
  FileCheck, 
  X, 
  Cloud,
  AlertCircle,
  CheckCircle,
  Clock,
  Tag,
  Building2
} from 'lucide-react';

interface UploadFile {
  id: string;
  file: File;
  progress: number;
  status: 'uploading' | 'success' | 'error' | 'pending';
  message?: string;
}

interface UploadForm {
  title: string;
  description: string;
  department: string;
  type: string;
  tags: string[];
  priority: 'high' | 'medium' | 'low';
}

export const UploadSection = () => {
  const { user } = useAuth();
  const { t } = useTheme();
  const [uploadFiles, setUploadFiles] = useState<UploadFile[]>([]);
  const [isDragOver, setIsDragOver] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [form, setForm] = useState<UploadForm>({
    title: '',
    description: '',
    department: user?.role || '',
    type: '',
    tags: [],
    priority: 'medium'
  });
  const [tagInput, setTagInput] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const supportedFormats = [
    { ext: '.pdf', icon: FileText, color: 'text-red-500', name: 'PDF Documents' },
    { ext: '.docx', icon: FileText, color: 'text-blue-500', name: 'Word Documents' },
    { ext: '.doc', icon: FileText, color: 'text-blue-500', name: 'Word Documents' },
    { ext: '.xlsx', icon: FileText, color: 'text-green-500', name: 'Excel Spreadsheets' },
    { ext: '.xls', icon: FileText, color: 'text-green-500', name: 'Excel Spreadsheets' },
    { ext: '.jpg', icon: Image, color: 'text-purple-500', name: 'JPEG Images' },
    { ext: '.jpeg', icon: Image, color: 'text-purple-500', name: 'JPEG Images' },
    { ext: '.png', icon: Image, color: 'text-purple-500', name: 'PNG Images' },
    { ext: '.gif', icon: Image, color: 'text-purple-500', name: 'GIF Images' }
  ];

  const documentTypes = [
    'Maintenance Report',
    'Financial Document',
    'Safety Protocol',
    'Engineering Drawing',
    'HR Policy',
    'Operational Manual',
    'Compliance Certificate',
    'Training Material',
    'Meeting Minutes',
    'Other'
  ];

  const isValidFileType = (file: File) => {
    const fileName = file.name.toLowerCase();
    return supportedFormats.some(format => fileName.endsWith(format.ext));
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    
    const droppedFiles = Array.from(e.dataTransfer.files);
    handleFiles(droppedFiles);
  }, []);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const selectedFiles = Array.from(e.target.files);
      handleFiles(selectedFiles);
    }
  };

  const handleFiles = (files: File[]) => {
    const newUploadFiles: UploadFile[] = [];
    
    files.forEach(file => {
      if (!isValidFileType(file)) {
        toast({
          title: 'Invalid file type',
          description: `${file.name} is not a supported format`,
          variant: 'destructive'
        });
        return;
      }

      if (file.size > 50 * 1024 * 1024) { // 50MB limit
        toast({
          title: 'File too large',
          description: `${file.name} exceeds 50MB limit`,
          variant: 'destructive'
        });
        return;
      }

      newUploadFiles.push({
        id: Date.now().toString() + Math.random(),
        file,
        progress: 0,
        status: 'pending'
      });
    });

    setUploadFiles(prev => [...prev, ...newUploadFiles]);
  };

  const removeFile = (id: string) => {
    setUploadFiles(prev => prev.filter(f => f.id !== id));
  };

  const addTag = () => {
    if (tagInput.trim() && !form.tags.includes(tagInput.trim())) {
      setForm(prev => ({
        ...prev,
        tags: [...prev.tags, tagInput.trim()]
      }));
      setTagInput('');
    }
  };

  const removeTag = (tag: string) => {
    setForm(prev => ({
      ...prev,
      tags: prev.tags.filter(t => t !== tag)
    }));
  };

  const simulateUpload = async () => {
    if (uploadFiles.length === 0) {
      toast({
        title: 'No files selected',
        description: 'Please select files to upload',
        variant: 'destructive'
      });
      return;
    }

    if (!form.title.trim()) {
      toast({
        title: 'Title required',
        description: 'Please provide a title for your upload',
        variant: 'destructive'
      });
      return;
    }

    setIsUploading(true);

    // Simulate upload progress for each file
    for (const uploadFile of uploadFiles) {
      setUploadFiles(prev => prev.map(f => 
        f.id === uploadFile.id 
          ? { ...f, status: 'uploading' as const, progress: 0 }
          : f
      ));

      // Simulate progress
      for (let progress = 0; progress <= 100; progress += 10) {
        await new Promise(resolve => setTimeout(resolve, 100));
        setUploadFiles(prev => prev.map(f => 
          f.id === uploadFile.id 
            ? { ...f, progress }
            : f
        ));
      }

      // Simulate final status
      const isSuccess = Math.random() > 0.1; // 90% success rate
      setUploadFiles(prev => prev.map(f => 
        f.id === uploadFile.id 
          ? { 
              ...f, 
              status: isSuccess ? 'success' : 'error',
              message: isSuccess 
                ? 'Upload completed successfully' 
                : 'Upload failed - please try again'
            }
          : f
      ));
    }

    setIsUploading(false);
    
    const successCount = uploadFiles.filter(f => Math.random() > 0.1).length;
    
    toast({
      title: 'Upload completed',
      description: `${successCount} of ${uploadFiles.length} files uploaded successfully`,
    });

    // Reset form after successful upload
    setTimeout(() => {
      setUploadFiles([]);
      setForm({
        title: '',
        description: '',
        department: user?.role || '',
        type: '',
        tags: [],
        priority: 'medium'
      });
    }, 3000);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Upload Documents</h2>
        <Badge variant="outline" className="text-sm">
          Max 50MB per file
        </Badge>
      </div>

      {/* Upload Form */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* File Upload Area */}
        <div className="space-y-6">
          <div
            className={`relative border-2 border-dashed rounded-xl p-8 text-center transition-all duration-300 ${
              isDragOver 
                ? 'border-primary bg-primary/5 scale-[1.02]' 
                : 'border-border hover:border-primary/50 hover:bg-muted/50'
            } ${isUploading ? 'pointer-events-none opacity-50' : ''}`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            <input
              ref={fileInputRef}
              type="file"
              multiple
              onChange={handleFileSelect}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              accept=".pdf,.docx,.doc,.xlsx,.xls,.jpg,.jpeg,.png,.gif"
              disabled={isUploading}
            />
            
            <div className="space-y-4">
              <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                <Cloud className="h-8 w-8 text-primary" />
              </div>
              
              <div>
                <h3 className="text-lg font-semibold mb-2">
                  Drop files here or click to browse
                </h3>
                <p className="text-muted-foreground text-sm">
                  Support for PDF, Word, Excel, and image files up to 50MB each
                </p>
              </div>

              <Button 
                variant="outline" 
                onClick={() => fileInputRef.current?.click()}
                disabled={isUploading}
              >
                <Upload className="h-4 w-4 mr-2" />
                Choose Files
              </Button>
            </div>
          </div>

          {/* Supported Formats */}
          <div className="bg-card rounded-xl p-4 shadow-card">
            <h4 className="font-medium mb-3">Supported Formats</h4>
            <div className="grid grid-cols-2 gap-2">
              {supportedFormats.slice(0, 6).map((format) => (
                <div key={format.ext} className="flex items-center space-x-2 text-sm">
                  <format.icon className={`h-4 w-4 ${format.color}`} />
                  <span>{format.ext.toUpperCase()}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Document Details Form */}
        <div className="bg-card rounded-xl p-6 shadow-card">
          <h3 className="text-lg font-semibold mb-4">Document Details</h3>
          
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Title *</label>
              <Input
                placeholder="Enter document title..."
                value={form.title}
                onChange={(e) => setForm(prev => ({ ...prev, title: e.target.value }))}
              />
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">Description</label>
              <Textarea
                placeholder="Brief description of the document..."
                value={form.description}
                onChange={(e) => setForm(prev => ({ ...prev, description: e.target.value }))}
                rows={3}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Department</label>
                <select
                  value={form.department}
                  onChange={(e) => setForm(prev => ({ ...prev, department: e.target.value }))}
                  className="w-full px-3 py-2 border border-border rounded-md bg-background"
                >
                  <option value="">Select Department</option>
                  <option value="Engineering">Engineering</option>
                  <option value="Finance">Finance</option>
                  <option value="Safety">Safety</option>
                  <option value="Operations">Operations</option>
                  <option value="HR">HR</option>
                  <option value="Admin">Admin</option>
                </select>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Document Type</label>
                <select
                  value={form.type}
                  onChange={(e) => setForm(prev => ({ ...prev, type: e.target.value }))}
                  className="w-full px-3 py-2 border border-border rounded-md bg-background"
                >
                  <option value="">Select Type</option>
                  {documentTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">Priority</label>
              <div className="flex space-x-3">
                {['high', 'medium', 'low'].map(priority => (
                  <label key={priority} className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="radio"
                      name="priority"
                      value={priority}
                      checked={form.priority === priority}
                      onChange={(e) => setForm(prev => ({ ...prev, priority: e.target.value as any }))}
                      className="text-primary"
                    />
                    <span className="capitalize text-sm">{priority}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">Tags</label>
              <div className="flex space-x-2 mb-2">
                <Input
                  placeholder="Add tags..."
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
                />
                <Button variant="outline" size="sm" onClick={addTag}>
                  <Tag className="h-4 w-4" />
                </Button>
              </div>
              <div className="flex flex-wrap gap-1">
                {form.tags.map(tag => (
                  <Badge key={tag} variant="secondary" className="text-xs">
                    {tag}
                    <X 
                      className="h-3 w-3 ml-1 cursor-pointer hover:text-destructive" 
                      onClick={() => removeTag(tag)}
                    />
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* File List */}
      {uploadFiles.length > 0 && (
        <div className="bg-card rounded-xl p-6 shadow-card">
          <h3 className="text-lg font-semibold mb-4">Files to Upload ({uploadFiles.length})</h3>
          
          <div className="space-y-3">
            {uploadFiles.map((uploadFile) => (
              <div key={uploadFile.id} className="border border-border rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-3">
                    <FileText className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="font-medium text-sm">{uploadFile.file.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {formatFileSize(uploadFile.file.size)}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    {uploadFile.status === 'uploading' && (
                      <Clock className="h-4 w-4 text-warning animate-spin" />
                    )}
                    {uploadFile.status === 'success' && (
                      <CheckCircle className="h-4 w-4 text-success" />
                    )}
                    {uploadFile.status === 'error' && (
                      <AlertCircle className="h-4 w-4 text-destructive" />
                    )}
                    {uploadFile.status === 'pending' && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeFile(uploadFile.id)}
                        disabled={isUploading}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                </div>
                
                {uploadFile.status === 'uploading' && (
                  <Progress value={uploadFile.progress} className="mb-2" />
                )}
                
                {uploadFile.message && (
                  <p className={`text-xs ${
                    uploadFile.status === 'success' ? 'text-success' : 'text-destructive'
                  }`}>
                    {uploadFile.message}
                  </p>
                )}
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between mt-6 pt-4 border-t border-border">
            <div className="text-sm text-muted-foreground">
              {uploadFiles.filter(f => f.status === 'success').length} completed, {' '}
              {uploadFiles.filter(f => f.status === 'error').length} failed, {' '}
              {uploadFiles.filter(f => f.status === 'pending').length} pending
            </div>
            
            <div className="flex space-x-2">
              <Button
                variant="outline"
                onClick={() => setUploadFiles([])}
                disabled={isUploading}
              >
                Clear All
              </Button>
              <Button
                onClick={simulateUpload}
                disabled={isUploading || uploadFiles.length === 0}
              >
                {isUploading ? (
                  <>
                    <Clock className="h-4 w-4 mr-2 animate-spin" />
                    Uploading...
                  </>
                ) : (
                  <>
                    <Upload className="h-4 w-4 mr-2" />
                    Upload Files
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};