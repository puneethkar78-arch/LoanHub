import React, { useState, useEffect } from 'react';
import { Navbar } from './components/layout/Navbar';
import { Sidebar } from './components/layout/Sidebar';
import { DemoNotice } from './components/common/DemoNotice';
import { NotificationDrawer } from './components/layout/NotificationDrawer';

// Pages
import { LandingPage } from './components/landing/LandingPage';
import { UserDashboardPage } from './components/dashboard/UserDashboardPage';
import { LoanProductsPage } from './components/products/LoanProductsPage';
import { EligibilityCheckerPage } from './components/eligibility/EligibilityCheckerPage';
import { EMICalculatorPage } from './components/calculator/EMICalculatorPage';
import { LoanApplicationWizard } from './components/application/LoanApplicationWizard';
import { ApplicationTrackingPage } from './components/tracking/ApplicationTrackingPage';
import { AnalyticsPage } from './components/analytics/AnalyticsPage';
import { AdminDashboardPage } from './components/admin/AdminDashboardPage';
import { SettingsPage } from './components/settings/SettingsPage';
import { NotificationsPage } from './components/notifications/NotificationsPage';

import { storageService } from './services/storageService';
import { LoanApplication, NotificationItem, UserProfile, LoanType, ApplicationStatus } from './types';

export function App() {
  const [currentView, setCurrentView] = useState<string>('landing');
  const [profile, setProfile] = useState<UserProfile>(() => storageService.getProfile());
  const [applications, setApplications] = useState<LoanApplication[]>(() =>
    storageService.getApplications()
  );
  const [notifications, setNotifications] = useState<NotificationItem[]>(() =>
    storageService.getNotifications()
  );

  const [selectedLoanType, setSelectedLoanType] = useState<LoanType>('personal');
  const [isNotificationDrawerOpen, setIsNotificationDrawerOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Synchronize Dark Mode with document element
  useEffect(() => {
    if (profile.darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [profile.darkMode]);

  // Navigate handler
  const handleNavigate = (view: string, preselectLoanType?: LoanType) => {
    if (preselectLoanType) {
      setSelectedLoanType(preselectLoanType);
    }
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Toggle simulation role between applicant and admin
  const handleToggleRole = () => {
    const newRole = profile.role === 'admin' ? 'applicant' : 'admin';
    const updated = storageService.updateProfile({ role: newRole });
    setProfile(updated);

    if (newRole === 'admin' && currentView !== 'admin') {
      setCurrentView('admin');
    }
  };

  // Toggle Dark Mode
  const handleToggleDarkMode = () => {
    const updated = storageService.updateProfile({ darkMode: !profile.darkMode });
    setProfile(updated);
  };

  // Mark single notification read
  const handleMarkNotificationRead = (id: string) => {
    storageService.markNotificationAsRead(id);
    setNotifications(storageService.getNotifications());
  };

  // Mark all notifications read
  const handleMarkAllNotificationsRead = () => {
    storageService.markAllNotificationsAsRead();
    setNotifications(storageService.getNotifications());
  };

  // Application created
  const handleApplicationCreated = (newApp: LoanApplication) => {
    setApplications(storageService.getApplications());
    setNotifications(storageService.getNotifications());
  };

  // Update application status (Admin)
  const handleUpdateStatus = (id: string, newStatus: ApplicationStatus, note?: string) => {
    storageService.updateApplicationStatus(id, newStatus, note);
    setApplications(storageService.getApplications());
    setNotifications(storageService.getNotifications());
  };

  // Update User Profile
  const handleUpdateProfile = (partial: Partial<UserProfile>) => {
    const updated = storageService.updateProfile(partial);
    setProfile(updated);
  };

  // Reset Demo Data
  const handleResetDemoData = () => {
    storageService.resetAllDemoData();
    setProfile(storageService.getProfile());
    setApplications(storageService.getApplications());
    setNotifications(storageService.getNotifications());
    setCurrentView('dashboard');
  };

  // Global search submitted from Navbar
  const handleGlobalSearch = (query: string) => {
    setSearchQuery(query);
    setCurrentView('applications');
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 flex flex-col transition-colors selection:bg-blue-600 selection:text-white">
      {/* Top Banner Disclaimer */}
      <DemoNotice />

      {/* Primary Sticky Top Navbar */}
      <Navbar
        currentView={currentView}
        onNavigate={handleNavigate}
        profile={profile}
        onToggleRole={handleToggleRole}
        onToggleDarkMode={handleToggleDarkMode}
        notifications={notifications}
        onOpenNotifications={() => setIsNotificationDrawerOpen(true)}
        onToggleMobileMenu={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        onSearch={handleGlobalSearch}
      />

      {/* Main Body Layout */}
      {currentView === 'landing' ? (
        <main className="flex-1">
          <LandingPage onNavigate={handleNavigate} />
        </main>
      ) : (
        <div className="flex-1 flex max-w-[1600px] w-full mx-auto">
          {/* Sidebar Navigation */}
          <Sidebar
            currentView={currentView}
            onNavigate={handleNavigate}
            profile={profile}
            isOpenMobile={isMobileMenuOpen}
            onCloseMobile={() => setIsMobileMenuOpen(false)}
            unreadNotificationsCount={unreadCount}
          />

          {/* Active View Container */}
          <main className="flex-1 p-4 sm:p-6 lg:p-8 min-w-0 overflow-y-auto max-h-[calc(100vh-4rem)]">
            {currentView === 'dashboard' && (
              <UserDashboardPage
                applications={applications}
                profile={profile}
                onNavigate={handleNavigate}
              />
            )}

            {currentView === 'products' && (
              <LoanProductsPage
                onNavigate={handleNavigate}
                selectedCategory={selectedLoanType}
              />
            )}

            {currentView === 'eligibility' && (
              <EligibilityCheckerPage
                initialLoanType={selectedLoanType}
                onNavigate={handleNavigate}
                onApplyWithValues={() => handleNavigate('apply')}
              />
            )}

            {currentView === 'calculator' && (
              <EMICalculatorPage
                onNavigate={handleNavigate}
                onApplyWithValues={() => handleNavigate('apply')}
              />
            )}

            {currentView === 'apply' && (
              <LoanApplicationWizard
                initialLoanType={selectedLoanType}
                onApplicationCreated={handleApplicationCreated}
                onNavigate={handleNavigate}
              />
            )}

            {currentView === 'applications' && (
              <ApplicationTrackingPage
                applications={applications}
                onNavigate={handleNavigate}
                initialSearchQuery={searchQuery}
              />
            )}

            {currentView === 'analytics' && (
              <AnalyticsPage applications={applications} />
            )}

            {currentView === 'admin' && (
              <AdminDashboardPage
                applications={applications}
                profile={profile}
                onToggleRole={handleToggleRole}
                onUpdateStatus={handleUpdateStatus}
                onNavigate={handleNavigate}
              />
            )}

            {currentView === 'settings' && (
              <SettingsPage
                profile={profile}
                onUpdateProfile={handleUpdateProfile}
                onResetDemoData={handleResetDemoData}
                onToggleDarkMode={handleToggleDarkMode}
              />
            )}

            {currentView === 'notifications' && (
              <NotificationsPage
                notifications={notifications}
                onMarkAsRead={handleMarkNotificationRead}
                onMarkAllAsRead={handleMarkAllNotificationsRead}
                onNavigate={handleNavigate}
              />
            )}
          </main>
        </div>
      )}

      {/* Notifications Drawer Slide-over */}
      <NotificationDrawer
        isOpen={isNotificationDrawerOpen}
        onClose={() => setIsNotificationDrawerOpen(false)}
        notifications={notifications}
        onMarkAsRead={handleMarkNotificationRead}
        onMarkAllAsRead={handleMarkAllNotificationsRead}
        onNavigate={handleNavigate}
      />
    </div>
  );
}

export default App;
