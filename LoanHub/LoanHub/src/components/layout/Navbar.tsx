import React, { useState } from 'react';
import {
  Menu,
  Moon,
  Sun,
  Bell,
  Search,
  Shield,
  User,
  ExternalLink,
  ChevronDown,
} from 'lucide-react';
import { UserProfile, NotificationItem } from '../../types';

interface NavbarProps {
  currentView: string;
  onNavigate: (view: string) => void;
  profile: UserProfile;
  onToggleRole: () => void;
  onToggleDarkMode: () => void;
  notifications: NotificationItem[];
  onOpenNotifications: () => void;
  onToggleMobileMenu: () => void;
  onSearch?: (query: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  onNavigate,
  profile,
  onToggleRole,
  onToggleDarkMode,
  notifications,
  onOpenNotifications,
  onToggleMobileMenu,
  onSearch,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim() && onSearch) {
      onSearch(searchQuery.trim());
    }
  };

  const getPageTitle = (view: string) => {
    switch (view) {
      case 'dashboard':
        return 'Overview Dashboard';
      case 'products':
        return 'Loan Products Catalogue';
      case 'eligibility':
        return 'Rule-Based Eligibility Checker';
      case 'calculator':
        return 'Interactive EMI Calculator';
      case 'apply':
        return 'Multi-Step Loan Application';
      case 'applications':
        return 'Application Tracking & History';
      case 'analytics':
        return 'Financial & Risk Analytics';
      case 'admin':
        return 'Administrative Underwriting Console';
      case 'settings':
        return 'Platform & User Settings';
      case 'landing':
        return 'Welcome to LoanHub';
      default:
        return 'Dashboard';
    }
  };

  return (
    <header className="sticky top-0 z-30 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800 transition-colors">
      <div className="px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Left: Mobile menu toggle + Brand & Current Title */}
        <div className="flex items-center gap-3">
          <button
            onClick={onToggleMobileMenu}
            className="lg:hidden p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            aria-label="Toggle Navigation"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2.5">
            <button
              onClick={() => onNavigate('dashboard')}
              className="flex items-center gap-2 group text-left"
            >
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-purple-600 flex items-center justify-center text-white shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform">
                <Shield className="w-5 h-5" />
              </div>
              <div className="hidden sm:block">
                <span className="text-lg font-bold tracking-tight bg-gradient-to-r from-blue-700 via-indigo-700 to-purple-700 dark:from-blue-400 dark:via-indigo-300 dark:to-purple-300 bg-clip-text text-transparent">
                  LoanHub
                </span>
                <span className="block text-[10px] uppercase font-semibold tracking-wider text-slate-400 -mt-1">
                  Fintech Platform
                </span>
              </div>
            </button>

            <span className="hidden md:inline-block text-slate-300 dark:text-slate-700">|</span>

            <span className="hidden md:inline-block text-sm font-semibold text-slate-700 dark:text-slate-200">
              {getPageTitle(currentView)}
            </span>
          </div>
        </div>

        {/* Center: Search input */}
        <div className="hidden md:flex flex-1 max-w-md mx-4">
          <form onSubmit={handleSearchSubmit} className="relative w-full">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by Application ID (e.g., LH-2026) or applicant..."
              className="w-full pl-9 pr-4 py-1.5 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 text-slate-800 dark:text-slate-200 placeholder-slate-400 transition-all"
            />
          </form>
        </div>

        {/* Right: Actions (Landing link, Role Toggle, Theme, Notifications, Profile) */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Landing Page link */}
          <button
            onClick={() => onNavigate(currentView === 'landing' ? 'dashboard' : 'landing')}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/60 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 rounded-xl border border-indigo-200 dark:border-indigo-800 transition-colors"
          >
            {currentView === 'landing' ? 'Open Dashboard' : 'Landing Page'}
            <ExternalLink className="w-3 h-3" />
          </button>

          {/* Role switcher pill (Applicant vs Admin) */}
          <button
            onClick={onToggleRole}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-xs font-semibold border transition-all ${
              profile.role === 'admin'
                ? 'bg-purple-100 text-purple-800 border-purple-300 dark:bg-purple-950/80 dark:text-purple-300 dark:border-purple-800 shadow-xs'
                : 'bg-emerald-50 text-emerald-800 border-emerald-300 dark:bg-emerald-950/80 dark:text-emerald-300 dark:border-emerald-800 shadow-xs'
            }`}
            title="Click to toggle between Applicant and Admin simulation roles"
          >
            <span className={`w-2 h-2 rounded-full ${profile.role === 'admin' ? 'bg-purple-600 animate-pulse' : 'bg-emerald-600'}`} />
            <span className="hidden sm:inline">{profile.role === 'admin' ? 'Admin Role' : 'Applicant Role'}</span>
            <span className="sm:hidden">{profile.role === 'admin' ? 'Admin' : 'User'}</span>
          </button>

          {/* Theme switcher */}
          <button
            onClick={onToggleDarkMode}
            className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-transparent hover:border-slate-200 dark:hover:border-slate-700 transition-all"
            aria-label="Toggle dark mode"
          >
            {profile.darkMode ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 text-slate-600" />
            )}
          </button>

          {/* Notification bell */}
          <button
            onClick={onOpenNotifications}
            className="relative p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-transparent hover:border-slate-200 dark:hover:border-slate-700 transition-all"
            aria-label="Notifications"
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-white dark:ring-slate-900 animate-bounce">
                {unreadCount > 9 ? '9+' : unreadCount}
              </span>
            )}
          </button>

          {/* User profile dropdown trigger */}
          <div className="relative">
            <button
              onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
              className="flex items-center gap-2 p-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 border border-transparent hover:border-slate-200 dark:hover:border-slate-700 transition-all"
            >
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 text-white font-bold text-xs flex items-center justify-center shadow-xs">
                {profile.avatarInitials}
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 hidden sm:block" />
            </button>

            {profileDropdownOpen && (
              <div className="absolute right-0 mt-2 w-56 rounded-2xl bg-white dark:bg-slate-800 shadow-xl border border-slate-200 dark:border-slate-700 py-2 z-50 animate-in fade-in slide-in-from-top-2">
                <div className="px-4 py-2 border-b border-slate-100 dark:border-slate-700">
                  <p className="text-xs font-semibold text-slate-900 dark:text-white leading-tight">
                    {profile.name}
                  </p>
                  <p className="text-[11px] text-slate-400 truncate">{profile.email}</p>
                  <span className="inline-block mt-1 text-[10px] px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300 font-semibold uppercase">
                    {profile.role}
                  </span>
                </div>

                <div className="py-1">
                  <button
                    onClick={() => {
                      onNavigate('settings');
                      setProfileDropdownOpen(false);
                    }}
                    className="w-full px-4 py-2 text-left text-xs text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 flex items-center gap-2"
                  >
                    <User className="w-3.5 h-3.5 text-slate-400" />
                    Profile & Preferences
                  </button>
                  <button
                    onClick={() => {
                      onToggleRole();
                      setProfileDropdownOpen(false);
                    }}
                    className="w-full px-4 py-2 text-left text-xs text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 flex items-center gap-2"
                  >
                    <Shield className="w-3.5 h-3.5 text-purple-500" />
                    Switch to {profile.role === 'admin' ? 'Applicant Mode' : 'Admin Underwriter'}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
