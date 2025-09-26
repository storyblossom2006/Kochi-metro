import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Navigate } from 'react-router-dom';

import { Navbar } from '@/components/landing/Navbar';
import { HeroSection } from '@/components/landing/HeroSection';
import { FeaturesSection } from '@/components/landing/FeaturesSection';
import { ProblemSection } from '@/components/landing/ProblemSection';
import { SolutionSection } from '@/components/landing/SolutionSection';
import { TestimonialsSection } from '@/components/landing/TestimonialsSection';
import { ContactSection } from '@/components/landing/ContactSection';
import { AuthModals } from '@/components/auth/AuthModals';

export const LandingPage = () => {
  const { isAuthenticated } = useAuth();
  
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showRegisterModal, setShowRegisterModal] = useState(false);

  // Redirect if already authenticated
  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleGetStarted = () => {
    // Scroll to register section or open register modal
    setShowRegisterModal(true);
  };

  const handleSwitchToRegister = () => {
    setShowLoginModal(false);
    setShowRegisterModal(true);
  };

  const handleSwitchToLogin = () => {
    setShowRegisterModal(false);
    setShowLoginModal(true);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <Navbar
        onLoginClick={() => setShowLoginModal(true)}
        onRegisterClick={() => setShowRegisterModal(true)}
      />

      {/* Page Sections */}
      <HeroSection onGetStarted={handleGetStarted} />
      <FeaturesSection />
      <ProblemSection />
      <SolutionSection />
      <TestimonialsSection />
      <ContactSection />

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-12">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8">
            {/* Brand Info */}
            <div className="md:col-span-2">
              <h3 className="text-xl font-bold mb-4">Document Express</h3>
              <p className="text-primary-foreground/80 mb-4 max-w-md">
                Intelligent document management system designed specifically for 
                Kochi Metro Rail Limited operations and compliance requirements.
              </p>
              <div className="text-sm text-primary-foreground/60">
                © 2024 KMRL - Kochi Metro Rail Limited. All rights reserved.
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-primary-foreground/80">
                <li><a href="#home" className="hover:text-primary-foreground transition-colors">Home</a></li>
                <li><a href="#features" className="hover:text-primary-foreground transition-colors">Features</a></li>
                <li><a href="#solution" className="hover:text-primary-foreground transition-colors">Solution</a></li>
                <li><a href="#contact" className="hover:text-primary-foreground transition-colors">Contact</a></li>
              </ul>
            </div>

            {/* Departments */}
            <div>
              <h4 className="font-semibold mb-4">Departments</h4>
              <ul className="space-y-2 text-primary-foreground/80 text-sm">
                <li>Engineering</li>
                <li>Finance</li>
                <li>Human Resources</li>
                <li>Operations</li>
                <li>Safety</li>
                <li>Administration</li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center text-primary-foreground/60">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <div>
                Built with security and compliance for government operations
              </div>
              <div className="mt-2 md:mt-0">
                Version 1.0.0 | Last Updated: January 2024
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Authentication Modals */}
      <AuthModals
        showLogin={showLoginModal}
        showRegister={showRegisterModal}
        onCloseLogin={() => setShowLoginModal(false)}
        onCloseRegister={() => setShowRegisterModal(false)}
        onSwitchToRegister={handleSwitchToRegister}
        onSwitchToLogin={handleSwitchToLogin}
      />
    </div>
  );
};