import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type UserRole = 'Admin' | 'Engineering' | 'Finance' | 'Safety' | 'Operations' | 'HR';

interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string, role: UserRole) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for existing token on mount
    const token = localStorage.getItem('kmrl_token');
    const userData = localStorage.getItem('kmrl_user');
    
    if (token && userData) {
      try {
        const parsedUser = JSON.parse(userData);
        setUser(parsedUser);
      } catch (error) {
        console.error('Invalid user data in localStorage');
        localStorage.removeItem('kmrl_token');
        localStorage.removeItem('kmrl_user');
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true);
    
    // Predefined credentials for each role
    const credentials = [
      { email: 'admin@kmrl.co.in', password: 'admin123', role: 'Admin' as UserRole, name: 'Admin User' },
      { email: 'engineer@kmrl.co.in', password: 'eng123', role: 'Engineering' as UserRole, name: 'Engineering User' },
      { email: 'finance@kmrl.co.in', password: 'fin123', role: 'Finance' as UserRole, name: 'Finance User' },
      { email: 'safety@kmrl.co.in', password: 'safe123', role: 'Safety' as UserRole, name: 'Safety User' },
      { email: 'ops@kmrl.co.in', password: 'ops123', role: 'Operations' as UserRole, name: 'Operations User' },
      { email: 'hr@kmrl.co.in', password: 'hr123', role: 'HR' as UserRole, name: 'HR User' }
    ];
    
    return new Promise((resolve) => {
      setTimeout(() => {
        const validUser = credentials.find(cred => 
          cred.email === email && cred.password === password
        );
        
        if (validUser) {
          const mockUser: User = {
            id: Date.now().toString(),
            name: validUser.name,
            email: validUser.email,
            role: validUser.role
          };
          
          const token = 'mock-jwt-token-' + Date.now();
          localStorage.setItem('kmrl_token', token);
          localStorage.setItem('kmrl_user', JSON.stringify(mockUser));
          
          setUser(mockUser);
          setIsLoading(false);
          resolve(true);
        } else {
          setIsLoading(false);
          resolve(false);
        }
      }, 1000);
    });
  };

  const register = async (name: string, email: string, password: string, role: UserRole): Promise<boolean> => {
    setIsLoading(true);
    
    // Simulate console permission check
    const hasPermission = await new Promise<boolean>((resolve) => {
      setTimeout(() => {
        console.log(`Registration request for ${role} role. Type 'yes' to approve or 'no' to deny:`);
        
        // For demo purposes, auto-approve after 2 seconds
        setTimeout(() => {
          console.log('Auto-approving registration for demo...');
          resolve(true);
        }, 2000);
      }, 500);
    });
    
    if (hasPermission) {
      const mockUser: User = {
        id: Date.now().toString(),
        name,
        email,
        role
      };
      
      const token = 'mock-jwt-token-' + Date.now();
      localStorage.setItem('kmrl_token', token);
      localStorage.setItem('kmrl_user', JSON.stringify(mockUser));
      
      setUser(mockUser);
      setIsLoading(false);
      return true;
    } else {
      setIsLoading(false);
      return false;
    }
  };

  const logout = () => {
    localStorage.removeItem('kmrl_token');
    localStorage.removeItem('kmrl_user');
    setUser(null);
  };

  const value: AuthContextType = {
    user,
    login,
    register,
    logout,
    isAuthenticated: !!user,
    isLoading
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};