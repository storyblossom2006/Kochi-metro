import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type Theme = 'light' | 'dark';
type Language = 'en' | 'ml';

interface ThemeContextType {
  theme: Theme;
  language: Language;
  toggleTheme: () => void;
  toggleLanguage: () => void;
  t: (key: string) => string;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

// Translation dictionary
const translations = {
  en: {
    'hero.title': 'Smart Document Management for Smarter Metro Operations',
    'hero.subtitle': 'Streamline Engineering, Finance, HR, Operations, and Safety documents with intelligent automation',
    'hero.cta': 'Get Started',
    'hero.stats.departments': 'Departments',
    'hero.stats.documents': 'Documents',
    'hero.stats.uptime': 'Uptime',
    'nav.home': 'Home',
    'nav.features': 'Features',
    'nav.problem': 'Problem',
    'nav.solution': 'Solution',
    'nav.testimonials': 'Testimonials',
    'nav.contact': 'Contact',
    'nav.login': 'Login',
    'nav.register': 'Register',
    'features.title': 'Key Features',
    'features.subtitle': 'Powerful tools designed for metro operations',
    'login.title': 'Login to Document Express',
    'register.title': 'Register for Document Express',
    'dashboard': 'Dashboard',
    'documents': 'Documents',
    'upload': 'Upload',
    'notifications': 'Notifications',
    'settings': 'Settings',
    'profile': 'Profile',
    'dashboard.welcome': 'Welcome back',
    'dashboard.dept_dashboard': 'Department Dashboard',
    'dashboard.documents_today': 'Documents Today',
    'dashboard.completion_rate': 'Completion Rate',
    'dashboard.pending_tasks': 'Pending Tasks',
    'dashboard.recent_notifications': 'Recent Notifications',
    'dashboard.quick_actions': 'Quick Actions',
    'dashboard.upload_new': 'Upload New Document',
    'dashboard.search_docs': 'Search Documents',
    'dashboard.filter_dept': 'Filter by Department',
    'dashboard.view_all_notifications': 'View All Notifications',
    'dashboard.more_notifications': 'More Notifications',
    'dashboard.document_distribution': 'Document Distribution by Type',
    'dashboard.maintenance_reports': 'Maintenance Reports',
    'dashboard.financial_docs': 'Financial Documents',
    'dashboard.safety_reports': 'Safety Reports',
    'dashboard.engineering_drawings': 'Engineering Drawings',
    'dashboard.hr_documents': 'HR Documents',
    'dashboard.legal_contracts': 'Legal Contracts',
    'common.more': 'More...',
    'common.loading': 'Loading...',
  },
  ml: {
    'hero.title': 'സ്മാർട്ട് മെട്രോ പ്രവർത്തനങ്ങൾക്കായി സ്മാർട്ട് ഡോക്യുമെന്റ് മാനേജ്മെന്റ്',
    'hero.subtitle': 'ഇൻജിനീയറിംഗ്, ഫിനാൻസ്, എച്ച്ആർ, ഓപ്പറേഷൻസ്, സേഫ്റ്റി ഡോക്യുമെന്റുകൾ ബുദ്ധിപരമായ ഓട്ടോമേഷൻ ഉപയോഗിച്ച് സുഗമമാക്കുക',
    'hero.cta': 'ആരംഭിക്കുക',
    'hero.stats.departments': 'വകുപ്പുകൾ',
    'hero.stats.documents': 'ഡോക്യുമെന്റുകൾ',
    'hero.stats.uptime': 'അപ്ടൈം',
    'nav.home': 'ഹോം',
    'nav.features': 'സവിശേഷതകൾ',
    'nav.problem': 'പ്രശ്നം',
    'nav.solution': 'പരിഹാരം',
    'nav.testimonials': 'അഭിപ്രായങ്ങൾ',
    'nav.contact': 'ബന്ധപ്പെടുക',
    'nav.login': 'ലോഗിൻ',
    'nav.register': 'രജിസ്റ്റർ',
    'features.title': 'പ്രധാന സവിശേഷതകൾ',
    'features.subtitle': 'മെട്രോ പ്രവർത്തനങ്ങൾക്കായി രൂപകൽപ്പന ചെയ്ത ശക്തമായ ഉപകരണങ്ങൾ',
    'login.title': 'ഡോക്യുമെന്റ് എക്സ്പ്രസിലേക്ക് ലോഗിൻ ചെയ്യുക',
    'register.title': 'ഡോക്യുമെന്റ് എക്സ്പ്രസിനായി രജിസ്റ്റർ ചെയ്യുക',
    'dashboard': 'ഡാഷ്ബോർഡ്',
    'documents': 'ഡോക്യുമെന്റുകൾ',
    'upload': 'അപ്ലോഡ്',
    'notifications': 'അറിയിപ്പുകൾ',
    'settings': 'ക്രമീകരണങ്ങൾ',
    'profile': 'പ്രൊഫൈൽ',
    'dashboard.welcome': 'തിരികെ സ്വാഗതം',
    'dashboard.dept_dashboard': 'വകുപ്പ് ഡാഷ്ബോർഡ്',
    'dashboard.documents_today': 'ഇന്നത്തെ ഡോക്യുമെന്റുകൾ',
    'dashboard.completion_rate': 'പൂർത്തീകരണ നിരക്ക്',
    'dashboard.pending_tasks': 'പെൻഡിംഗ് ടാസ്കുകൾ',
    'dashboard.recent_notifications': 'സമീപകാല അറിയിപ്പുകൾ',
    'dashboard.quick_actions': 'ദ്രുത പ്രവർത്തനങ്ങൾ',
    'dashboard.upload_new': 'പുതിയ ഡോക്യുമെന്റ് അപ്ലോഡ് ചെയ്യുക',
    'dashboard.search_docs': 'ഡോക്യുമെന്റുകൾ തിരയുക',
    'dashboard.filter_dept': 'വകുപ്പ് അനുസരിച്ച് ഫിൽട്ടർ ചെയ്യുക',
    'dashboard.view_all_notifications': 'എല്ലാ അറിയിപ്പുകളും കാണുക',
    'dashboard.more_notifications': 'കൂടുതൽ അറിയിപ്പുകൾ',
    'dashboard.document_distribution': 'തരം അനുസരിച്ച് ഡോക്യുമെന്റ് വിതരണം',
    'dashboard.maintenance_reports': 'മെയിന്റനൻസ് റിപ്പോർട്ടുകൾ',
    'dashboard.financial_docs': 'സാമ്പത്തിക ഡോക്യുമെന്റുകൾ',
    'dashboard.safety_reports': 'സുരക്ഷാ റിപ്പോർട്ടുകൾ',
    'dashboard.engineering_drawings': 'എഞ്ചിനീയറിംഗ് ഡ്രോയിംഗുകൾ',
    'dashboard.hr_documents': 'എച്ച്ആർ ഡോക്യുമെന്റുകൾ',
    'dashboard.legal_contracts': 'നിയമപരമായ കരാറുകൾ',
    'common.more': 'കൂടുതൽ...',
    'common.loading': 'ലോഡിംഗ്...',
  }
};

interface ThemeProviderProps {
  children: ReactNode;
}

export const ThemeProvider = ({ children }: ThemeProviderProps) => {
  const [theme, setTheme] = useState<Theme>('light');
  const [language, setLanguage] = useState<Language>('en');

  useEffect(() => {
    const savedTheme = localStorage.getItem('kmrl_theme') as Theme;
    const savedLanguage = localStorage.getItem('kmrl_language') as Language;
    
    if (savedTheme) {
      setTheme(savedTheme);
    }
    
    if (savedLanguage) {
      setLanguage(savedLanguage);
    }
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('kmrl_theme', newTheme);
  };

  const toggleLanguage = () => {
    const newLanguage = language === 'en' ? 'ml' : 'en';
    setLanguage(newLanguage);
    localStorage.setItem('kmrl_language', newLanguage);
  };

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations.en] || key;
  };

  const value: ThemeContextType = {
    theme,
    language,
    toggleTheme,
    toggleLanguage,
    t
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};