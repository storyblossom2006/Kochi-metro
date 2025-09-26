import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { toast } from '@/hooks/use-toast';
import { 
  Settings, 
  User, 
  Shield, 
  Bell, 
  Palette, 
  Globe, 
  Save,
  RefreshCw,
  Download,
  Upload,
  Key,
  Lock,
  Eye,
  EyeOff,
  Smartphone,
  Mail,
  Calendar,
  Building2
} from 'lucide-react';

interface UserProfile {
  name: string;
  email: string;
  phone: string;
  department: string;
  joinDate: string;
  employeeId: string;
}

interface NotificationSettings {
  emailNotifications: boolean;
  pushNotifications: boolean;
  documentAlerts: boolean;
  deadlineReminders: boolean;
  weeklyReports: boolean;
  safetyAlerts: boolean;
}

interface SecuritySettings {
  twoFactorAuth: boolean;
  sessionTimeout: number;
  passwordExpiry: number;
  loginAlerts: boolean;
}

interface AppearanceSettings {
  theme: 'light' | 'dark' | 'system';
  language: 'en' | 'ml';
  compactView: boolean;
  showProfilePicture: boolean;
  animationsEnabled: boolean;
}

export const SettingsPanel = () => {
  const { user, logout } = useAuth();
  const { theme, language, toggleTheme, toggleLanguage } = useTheme();
  
  const [activeTab, setActiveTab] = useState<'profile' | 'notifications' | 'security' | 'appearance' | 'data'>('profile');
  const [isLoading, setSaving] = useState(false);
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);

  // Settings state
  const [profile, setProfile] = useState<UserProfile>({
    name: user?.name || '',
    email: user?.email || '',
    phone: '+91 9876543210',
    department: user?.role || '',
    joinDate: '2023-01-15',
    employeeId: 'KMRL' + Math.floor(Math.random() * 10000).toString().padStart(4, '0')
  });

  const [notifications, setNotifications] = useState<NotificationSettings>({
    emailNotifications: true,
    pushNotifications: true,
    documentAlerts: true,
    deadlineReminders: true,
    weeklyReports: false,
    safetyAlerts: true
  });

  const [security, setSecurity] = useState<SecuritySettings>({
    twoFactorAuth: false,
    sessionTimeout: 30,
    passwordExpiry: 90,
    loginAlerts: true
  });

  const [appearance, setAppearance] = useState<AppearanceSettings>({
    theme: theme as 'light' | 'dark' | 'system',
    language: language as 'en' | 'ml',
    compactView: false,
    showProfilePicture: true,
    animationsEnabled: true
  });

  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const settingsTabs = [
    { key: 'profile', label: 'Profile', icon: User },
    { key: 'notifications', label: 'Notifications', icon: Bell },
    { key: 'security', label: 'Security', icon: Shield },
    { key: 'appearance', label: 'Appearance', icon: Palette },
    { key: 'data', label: 'Data & Privacy', icon: Download }
  ];

  const handleSave = async (section: string) => {
    setSaving(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    toast({
      title: 'Settings saved',
      description: `${section} settings have been updated successfully.`,
    });
    
    setSaving(false);
  };

  const handlePasswordChange = async () => {
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      toast({
        title: 'Password mismatch',
        description: 'New password and confirm password do not match.',
        variant: 'destructive'
      });
      return;
    }

    if (passwordForm.newPassword.length < 8) {
      toast({
        title: 'Password too short',
        description: 'Password must be at least 8 characters long.',
        variant: 'destructive'
      });
      return;
    }

    setSaving(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    toast({
      title: 'Password updated',
      description: 'Your password has been changed successfully.',
    });
    
    setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
    setSaving(false);
  };

  const exportData = () => {
    const data = {
      profile,
      settings: { notifications, security, appearance },
      exportDate: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `document-express-settings-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    toast({
      title: 'Data exported',
      description: 'Your settings have been exported successfully.',
    });
  };

  const renderProfileSettings = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold mb-4">Profile Information</h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="text-sm font-medium mb-2 block">Full Name</label>
            <Input
              value={profile.name}
              onChange={(e) => setProfile(prev => ({ ...prev, name: e.target.value }))}
              placeholder="Enter your full name"
            />
          </div>
          
          <div>
            <label className="text-sm font-medium mb-2 block">Email Address</label>
            <Input
              value={profile.email}
              onChange={(e) => setProfile(prev => ({ ...prev, email: e.target.value }))}
              placeholder="Enter your email"
              type="email"
            />
          </div>
          
          <div>
            <label className="text-sm font-medium mb-2 block">Phone Number</label>
            <Input
              value={profile.phone}
              onChange={(e) => setProfile(prev => ({ ...prev, phone: e.target.value }))}
              placeholder="Enter your phone number"
            />
          </div>
          
          <div>
            <label className="text-sm font-medium mb-2 block">Department</label>
            <Input
              value={profile.department}
              readOnly
              className="bg-muted"
            />
          </div>
          
          <div>
            <label className="text-sm font-medium mb-2 block">Employee ID</label>
            <Input
              value={profile.employeeId}
              readOnly
              className="bg-muted"
            />
          </div>
          
          <div>
            <label className="text-sm font-medium mb-2 block">Join Date</label>
            <Input
              value={profile.joinDate}
              readOnly
              className="bg-muted"
            />
          </div>
        </div>
        
        <div className="flex justify-end mt-6">
          <Button onClick={() => handleSave('Profile')} disabled={isLoading}>
            {isLoading ? <RefreshCw className="h-4 w-4 mr-2 animate-spin" /> : <Save className="h-4 w-4 mr-2" />}
            Save Changes
          </Button>
        </div>
      </div>
    </div>
  );

  const renderNotificationSettings = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold mb-4">Notification Preferences</h3>
        <div className="space-y-4">
          {Object.entries(notifications).map(([key, value]) => (
            <div key={key} className="flex items-center justify-between py-3 border-b border-border last:border-b-0">
              <div>
                <h4 className="font-medium capitalize">
                  {key.replace(/([A-Z])/g, ' $1').trim()}
                </h4>
                <p className="text-sm text-muted-foreground">
                  {key === 'emailNotifications' && 'Receive notifications via email'}
                  {key === 'pushNotifications' && 'Receive push notifications in browser'}
                  {key === 'documentAlerts' && 'Get notified about new documents'}
                  {key === 'deadlineReminders' && 'Receive deadline and due date reminders'}
                  {key === 'weeklyReports' && 'Get weekly summary reports'}
                  {key === 'safetyAlerts' && 'Receive critical safety alerts'}
                </p>
              </div>
              <Switch
                checked={value}
                onCheckedChange={(checked) => 
                  setNotifications(prev => ({ ...prev, [key]: checked }))
                }
              />
            </div>
          ))}
        </div>
        
        <div className="flex justify-end mt-6">
          <Button onClick={() => handleSave('Notifications')} disabled={isLoading}>
            {isLoading ? <RefreshCw className="h-4 w-4 mr-2 animate-spin" /> : <Save className="h-4 w-4 mr-2" />}
            Save Changes
          </Button>
        </div>
      </div>
    </div>
  );

  const renderSecuritySettings = () => (
    <div className="space-y-6">
      {/* Security Options */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Security Settings</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between py-3 border-b border-border">
            <div>
              <h4 className="font-medium">Two-Factor Authentication</h4>
              <p className="text-sm text-muted-foreground">Add an extra layer of security to your account</p>
            </div>
            <Switch
              checked={security.twoFactorAuth}
              onCheckedChange={(checked) => 
                setSecurity(prev => ({ ...prev, twoFactorAuth: checked }))
              }
            />
          </div>
          
          <div className="flex items-center justify-between py-3 border-b border-border">
            <div>
              <h4 className="font-medium">Login Alerts</h4>
              <p className="text-sm text-muted-foreground">Get notified of new login attempts</p>
            </div>
            <Switch
              checked={security.loginAlerts}
              onCheckedChange={(checked) => 
                setSecurity(prev => ({ ...prev, loginAlerts: checked }))
              }
            />
          </div>
          
          <div className="py-3 border-b border-border">
            <h4 className="font-medium mb-2">Session Timeout</h4>
            <p className="text-sm text-muted-foreground mb-3">Automatically log out after period of inactivity</p>
            <select
              value={security.sessionTimeout}
              onChange={(e) => setSecurity(prev => ({ ...prev, sessionTimeout: Number(e.target.value) }))}
              className="px-3 py-2 border border-border rounded-md bg-background"
            >
              <option value={15}>15 minutes</option>
              <option value={30}>30 minutes</option>
              <option value={60}>1 hour</option>
              <option value={120}>2 hours</option>
              <option value={240}>4 hours</option>
            </select>
          </div>
        </div>
      </div>

      {/* Password Change */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Change Password</h3>
        <div className="space-y-4 max-w-md">
          <div>
            <label className="text-sm font-medium mb-2 block">Current Password</label>
            <div className="relative">
              <Input
                type={showCurrentPassword ? 'text' : 'password'}
                value={passwordForm.currentPassword}
                onChange={(e) => setPasswordForm(prev => ({ ...prev, currentPassword: e.target.value }))}
                placeholder="Enter current password"
              />
              <Button
                variant="ghost"
                size="sm"
                type="button"
                className="absolute right-2 top-1/2 transform -translate-y-1/2 h-auto p-1"
                onClick={() => setShowCurrentPassword(!showCurrentPassword)}
              >
                {showCurrentPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </Button>
            </div>
          </div>
          
          <div>
            <label className="text-sm font-medium mb-2 block">New Password</label>
            <div className="relative">
              <Input
                type={showNewPassword ? 'text' : 'password'}
                value={passwordForm.newPassword}
                onChange={(e) => setPasswordForm(prev => ({ ...prev, newPassword: e.target.value }))}
                placeholder="Enter new password"
              />
              <Button
                variant="ghost"
                size="sm"
                type="button"
                className="absolute right-2 top-1/2 transform -translate-y-1/2 h-auto p-1"
                onClick={() => setShowNewPassword(!showNewPassword)}
              >
                {showNewPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </Button>
            </div>
          </div>
          
          <div>
            <label className="text-sm font-medium mb-2 block">Confirm New Password</label>
            <Input
              type="password"
              value={passwordForm.confirmPassword}
              onChange={(e) => setPasswordForm(prev => ({ ...prev, confirmPassword: e.target.value }))}
              placeholder="Confirm new password"
            />
          </div>
          
          <Button onClick={handlePasswordChange} disabled={isLoading}>
            {isLoading ? <RefreshCw className="h-4 w-4 mr-2 animate-spin" /> : <Key className="h-4 w-4 mr-2" />}
            Update Password
          </Button>
        </div>
      </div>
    </div>
  );

  const renderAppearanceSettings = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold mb-4">Appearance & Language</h3>
        <div className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-medium mb-3">Theme</h4>
              <div className="space-y-2">
                {['light', 'dark', 'system'].map((themeOption) => (
                  <label key={themeOption} className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="radio"
                      name="theme"
                      value={themeOption}
                      checked={appearance.theme === themeOption}
                      onChange={(e) => {
                        setAppearance(prev => ({ ...prev, theme: e.target.value as any }));
                        if (themeOption !== 'system') {
                          toggleTheme();
                        }
                      }}
                      className="text-primary"
                    />
                    <span className="capitalize">{themeOption}</span>
                  </label>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="font-medium mb-3">Language</h4>
              <div className="space-y-2">
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="radio"
                    name="language"
                    value="en"
                    checked={appearance.language === 'en'}
                    onChange={() => {
                      setAppearance(prev => ({ ...prev, language: 'en' }));
                      if (language !== 'en') toggleLanguage();
                    }}
                    className="text-primary"
                  />
                  <span>English</span>
                </label>
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="radio"
                    name="language"
                    value="ml"
                    checked={appearance.language === 'ml'}
                    onChange={() => {
                      setAppearance(prev => ({ ...prev, language: 'ml' }));
                      if (language !== 'ml') toggleLanguage();
                    }}
                    className="text-primary"
                  />
                  <span>മലയാളം (Malayalam)</span>
                </label>
              </div>
            </div>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between py-3 border-b border-border">
              <div>
                <h4 className="font-medium">Compact View</h4>
                <p className="text-sm text-muted-foreground">Use smaller spacing for more content</p>
              </div>
              <Switch
                checked={appearance.compactView}
                onCheckedChange={(checked) => 
                  setAppearance(prev => ({ ...prev, compactView: checked }))
                }
              />
            </div>
            
            <div className="flex items-center justify-between py-3 border-b border-border">
              <div>
                <h4 className="font-medium">Show Profile Picture</h4>
                <p className="text-sm text-muted-foreground">Display profile avatar in navigation</p>
              </div>
              <Switch
                checked={appearance.showProfilePicture}
                onCheckedChange={(checked) => 
                  setAppearance(prev => ({ ...prev, showProfilePicture: checked }))
                }
              />
            </div>
            
            <div className="flex items-center justify-between py-3">
              <div>
                <h4 className="font-medium">Animations</h4>
                <p className="text-sm text-muted-foreground">Enable smooth transitions and animations</p>
              </div>
              <Switch
                checked={appearance.animationsEnabled}
                onCheckedChange={(checked) => 
                  setAppearance(prev => ({ ...prev, animationsEnabled: checked }))
                }
              />
            </div>
          </div>
        </div>
        
        <div className="flex justify-end mt-6">
          <Button onClick={() => handleSave('Appearance')} disabled={isLoading}>
            {isLoading ? <RefreshCw className="h-4 w-4 mr-2 animate-spin" /> : <Save className="h-4 w-4 mr-2" />}
            Save Changes
          </Button>
        </div>
      </div>
    </div>
  );

  const renderDataSettings = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold mb-4">Data & Privacy</h3>
        
        <div className="space-y-6">
          <div className="bg-muted/50 rounded-lg p-4">
            <h4 className="font-medium mb-2">Export Your Data</h4>
            <p className="text-sm text-muted-foreground mb-4">
              Download a copy of your profile information and settings.
            </p>
            <Button variant="outline" onClick={exportData}>
              <Download className="h-4 w-4 mr-2" />
              Export Data
            </Button>
          </div>
          
          <div className="bg-muted/50 rounded-lg p-4">
            <h4 className="font-medium mb-2">Data Usage</h4>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>• Documents uploaded: <strong>24 files</strong></p>
              <p>• Storage used: <strong>145.7 MB</strong></p>
              <p>• Account created: <strong>{profile.joinDate}</strong></p>
              <p>• Last login: <strong>Today, 9:30 AM</strong></p>
            </div>
          </div>
          
          <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4">
            <h4 className="font-medium text-destructive mb-2">Danger Zone</h4>
            <p className="text-sm text-muted-foreground mb-4">
              These actions cannot be undone. Please proceed with caution.
            </p>
            <div className="space-y-2">
              <Button variant="outline" className="text-destructive border-destructive hover:bg-destructive hover:text-destructive-foreground">
                Clear All Documents
              </Button>
              <Button variant="outline" className="text-destructive border-destructive hover:bg-destructive hover:text-destructive-foreground">
                Delete Account
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Settings</h2>
        <Badge variant="outline">{user?.role} Account</Badge>
      </div>

      <div className="grid lg:grid-cols-4 gap-6">
        {/* Settings Navigation */}
        <div className="lg:col-span-1">
          <div className="bg-card rounded-xl shadow-card overflow-hidden">
            <nav className="space-y-1">
              {settingsTabs.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key as any)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 text-left text-sm font-medium transition-colors
                    ${activeTab === tab.key 
                      ? 'bg-primary text-primary-foreground' 
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                    }`}
                >
                  <tab.icon className="h-4 w-4" />
                  <span>{tab.label}</span>
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Settings Content */}
        <div className="lg:col-span-3">
          <div className="bg-card rounded-xl p-6 shadow-card">
            {activeTab === 'profile' && renderProfileSettings()}
            {activeTab === 'notifications' && renderNotificationSettings()}
            {activeTab === 'security' && renderSecuritySettings()}
            {activeTab === 'appearance' && renderAppearanceSettings()}
            {activeTab === 'data' && renderDataSettings()}
          </div>
        </div>
      </div>
    </div>
  );
};