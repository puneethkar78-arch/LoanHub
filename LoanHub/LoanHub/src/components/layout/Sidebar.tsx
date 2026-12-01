import React from 'react';
import {
  LayoutDashboard,
  PackageSearch,
  CheckCircle2,
  Calculator,
  FilePlus2,
  Clock,
  LineChart,
  Bell,
  Settings,
  ShieldAlert,
  Sparkles,
  ChevronRight,
  Home,
} from 'lucide-react';
import { UserProfile } from '../../types';

interface SidebarProps {
  currentView: string;
  onNavigate: (view: string) => void;
  profile: UserProfile;
  isOpenMobile: boolean;
  onCloseMobile: () => void;
  unreadNotificationsCount: number;
}

interface NavItem {
  id: string;
  label: string;
  icon: React.ElementType;
  adminOnly?: boolean;
  badge?: string | number;
  highlight?: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentView,
  onNavigate,
  profile,
  isOpenMobile,
  onCloseMobile,
  unreadNotificationsCount,
}) => {
  const navItems: NavItem[] = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'products', label: 'Loan Products', icon: PackageSearch },
    { id: 'eligibility', label: 'Eligibility Checker', icon: CheckCircle2, highlight: true },
    { id: 'calculator', label: 'EMI Calculator', icon: Calculator },
    { id: 'apply', label: 'Apply for Loan', icon: FilePlus2 },
    { id: 'applications', label: 'My Applications', icon: Clock },
    { id: 'analytics', label: 'Analytics', icon: LineChart },
    {
      id: 'notifications',
      label: 'Notifications',
      icon: Bell,
      badge: unreadNotificationsCount > 0 ? unreadNotificationsCount : undefined,
    },
    { id: 'settings', label: 'Settings', icon: Settings },
    { id: 'admin', label: 'Admin Dashboard', icon: ShieldAlert, adminOnly: true },
  ];

  const handleNavClick = (id: string) => {
    onNavigate(id);
    onCloseMobile();
  };

  return (
    <>
      {/* Mobile backdrop */}
      {isOpenMobile && (
        <div
          onClick={onCloseMobile}
          className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-40 lg:hidden"
        />
      )}

      {/* Sidebar container */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-40 w-64 bg-white dark:bg-slate-900 border-r border-slate-200/80 dark:border-slate-800 flex flex-col transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:h-[calc(100vh-4rem)] ${
          isOpenMobile ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Mobile Sidebar Header */}
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 lg:hidden flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white font-bold">
              LH
            </div>
            <span className="font-bold text-slate-800 dark:text-white">LoanHub</span>
          </div>
          <button
            onClick={onCloseMobile}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
          >
            &times;
          </button>
        </div>

        {/* Navigation list */}
        <div className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          <div className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
            Main Navigation
          </div>

          {navItems.map((item) => {
            if (item.adminOnly && profile.role !== 'admin') {
              return null;
            }

            const isActive = currentView === item.id;
            const Icon = item.icon;

            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all group ${
                  isActive
                    ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-500/20'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
                } ${item.adminOnly ? 'border border-purple-200 dark:border-purple-900/60' : ''}`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`p-1.5 rounded-lg transition-colors ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : item.highlight
                        ? 'bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-400'
                        : item.adminOnly
                        ? 'bg-purple-50 text-purple-600 dark:bg-purple-950/60 dark:text-purple-400'
                        : 'text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-200'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </span>
                  <span>{item.label}</span>
                </div>

                <div className="flex items-center gap-1.5">
                  {item.badge !== undefined && (
                    <span
                      className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${
                        isActive
                          ? 'bg-white text-blue-600'
                          : 'bg-rose-500 text-white'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                  {item.adminOnly && (
                    <span className="text-[9px] font-bold uppercase tracking-wide px-1.5 py-0.5 rounded-md bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-300">
                      Staff
                    </span>
                  )}
                  {isActive && <ChevronRight className="w-3.5 h-3.5 opacity-70" />}
                </div>
              </button>
            );
          })}

          <div className="pt-4 px-3 pb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
            Quick Actions
          </div>

          <button
            onClick={() => handleNavClick('landing')}
            className={`w-full flex items-center justify-between px-3.5 py-2 rounded-xl text-xs font-medium transition-all ${
              currentView === 'landing'
                ? 'bg-slate-200 dark:bg-slate-800 text-slate-900 dark:text-white'
                : 'text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            <div className="flex items-center gap-3">
              <Home className="w-4 h-4 text-slate-400" />
              <span>Public Landing Page</span>
            </div>
          </button>
        </div>

        {/* Sidebar Footer Widget: Expert System highlight badge */}
        <div className="p-3 border-t border-slate-200/80 dark:border-slate-800">
          <div className="p-3 rounded-2xl bg-gradient-to-br from-indigo-50 to-blue-50 dark:from-slate-800 dark:to-slate-800/60 border border-indigo-100 dark:border-slate-700">
            <div className="flex items-center gap-2 mb-1.5">
              <span className="p-1 rounded-md bg-indigo-600 text-white shadow-xs">
                <Sparkles className="w-3.5 h-3.5" />
              </span>
              <span className="text-xs font-bold text-slate-800 dark:text-white">
                Rule Engine Active
              </span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug">
              Instant multi-factor eligibility verification powered by transparent deterministic IF-THEN rules.
            </p>
            <button
              onClick={() => handleNavClick('eligibility')}
              className="mt-2.5 w-full py-1.5 text-center text-xs font-semibold text-indigo-700 dark:text-indigo-300 bg-white dark:bg-slate-700 rounded-xl hover:shadow-xs transition-all border border-indigo-200/60 dark:border-slate-600"
            >
              Test Eligibility &rarr;
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};
