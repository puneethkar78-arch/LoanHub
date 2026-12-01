import React, { useState } from 'react';
import {
  User,
  Moon,
  Sun,
  Bell,
  Shield,
  RotateCcw,
  Check,
  AlertTriangle,
  Save,
  Lock,
  Sparkles,
} from 'lucide-react';
import { UserProfile } from '../../types';

interface SettingsPageProps {
  profile: UserProfile;
  onUpdateProfile: (updated: Partial<UserProfile>) => void;
  onResetDemoData: () => void;
  onToggleDarkMode: () => void;
}

export const SettingsPage: React.FC<SettingsPageProps> = ({
  profile,
  onUpdateProfile,
  onResetDemoData,
  onToggleDarkMode,
}) => {
  const [formData, setFormData] = useState({
    name: profile.name,
    email: profile.email,
    role: profile.role,
    emailNotifications: profile.emailNotifications,
    inAppNotifications: profile.inAppNotifications,
    soundAlerts: profile.soundAlerts,
  });

  const [savedNotice, setSavedNotice] = useState(false);
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile(formData);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  const handleConfirmReset = () => {
    onResetDemoData();
    setShowResetConfirm(false);
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto pb-16">
      {/* Header Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-blue-700 via-indigo-700 to-purple-800 text-white p-6 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="relative z-10 max-w-xl space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-xs font-semibold">
            <User className="w-3.5 h-3.5 text-blue-200" />
            Account & Environment Controls
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Settings & Preferences
          </h1>
          <p className="text-xs sm:text-sm text-blue-100 leading-relaxed">
            Configure your simulated user identity, toggle theme preferences, adjust notification channels, and manage demo sandbox data.
          </p>
        </div>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* 1. Profile Information */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-5">
          <div className="pb-3 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                Simulated User Identity
              </h2>
              <p className="text-xs text-slate-400">
                Manage your borrower profile and administrative simulation role.
              </p>
            </div>
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white font-bold text-sm flex items-center justify-center shadow-xs">
              {profile.avatarInitials}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Display Name
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500/20 text-slate-800 dark:text-slate-100"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Email Address
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500/20 text-slate-800 dark:text-slate-100"
              />
            </div>

            <div className="sm:col-span-2 space-y-1">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Simulation Role
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, role: 'applicant' })}
                  className={`p-3 rounded-2xl border text-left transition-all ${
                    formData.role === 'applicant'
                      ? 'border-blue-500 bg-blue-50/60 dark:bg-blue-950/60 shadow-xs'
                      : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  <span className="text-xs font-bold block text-slate-900 dark:text-white">
                    Applicant Role
                  </span>
                  <span className="text-[11px] text-slate-400 block mt-0.5">
                    Browse loans, test eligibility & submit personal applications
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, role: 'admin' })}
                  className={`p-3 rounded-2xl border text-left transition-all ${
                    formData.role === 'admin'
                      ? 'border-purple-500 bg-purple-50/60 dark:bg-purple-950/60 shadow-xs'
                      : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  <span className="text-xs font-bold block text-slate-900 dark:text-white flex items-center gap-1.5">
                    <Shield className="w-3 h-3 text-purple-600" />
                    Admin Underwriter Role
                  </span>
                  <span className="text-[11px] text-slate-400 block mt-0.5">
                    Manage underwriting pipelines & override demo determinations
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 2. Theme & Appearance */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
          <div className="pb-3 border-b border-slate-100 dark:border-slate-800">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Visual Appearance & Theme
            </h2>
            <p className="text-xs text-slate-400">
              Customize contrast and color palette modes.
            </p>
          </div>

          <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60">
            <div className="flex items-center gap-3">
              <span className="p-2 rounded-xl bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200">
                {profile.darkMode ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4 text-amber-500" />}
              </span>
              <div>
                <strong className="text-xs font-bold text-slate-900 dark:text-white block">
                  {profile.darkMode ? 'Dark Mode Active' : 'Light Mode Active'}
                </strong>
                <p className="text-[11px] text-slate-500">
                  Optimized for financial clarity and reduced screen fatigue
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onToggleDarkMode}
              className="px-4 py-2 rounded-xl bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-xs font-bold shadow-xs hover:bg-slate-100 dark:hover:bg-slate-600 transition-colors"
            >
              Toggle Mode
            </button>
          </div>
        </div>

        {/* 3. Notification Preferences */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
          <div className="pb-3 border-b border-slate-100 dark:border-slate-800">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Notification Preferences
            </h2>
            <p className="text-xs text-slate-400">
              Configure delivery channels for rule engine assessment notifications.
            </p>
          </div>

          <div className="space-y-3">
            <label className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 cursor-pointer">
              <div className="flex items-center gap-3">
                <Bell className="w-4 h-4 text-blue-500" />
                <div>
                  <span className="text-xs font-bold text-slate-900 dark:text-white block">
                    In-App Notification Alerts
                  </span>
                  <span className="text-[11px] text-slate-400">
                    Display badge counters and live toasts when underwriting decisions change
                  </span>
                </div>
              </div>
              <input
                type="checkbox"
                checked={formData.inAppNotifications}
                onChange={(e) =>
                  setFormData({ ...formData, inAppNotifications: e.target.checked })
                }
                className="w-4 h-4 accent-blue-600 rounded"
              />
            </label>

            <label className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 cursor-pointer">
              <div className="flex items-center gap-3">
                <Bell className="w-4 h-4 text-indigo-500" />
                <div>
                  <span className="text-xs font-bold text-slate-900 dark:text-white block">
                    Email Digest Notifications
                  </span>
                  <span className="text-[11px] text-slate-400">
                    Simulate dispatching decision letters and verification documents
                  </span>
                </div>
              </div>
              <input
                type="checkbox"
                checked={formData.emailNotifications}
                onChange={(e) =>
                  setFormData({ ...formData, emailNotifications: e.target.checked })
                }
                className="w-4 h-4 accent-blue-600 rounded"
              />
            </label>
          </div>
        </div>

        {/* Save Changes Button */}
        <div className="flex items-center justify-between pt-2">
          {savedNotice ? (
            <span className="text-xs font-bold text-emerald-600 flex items-center gap-1.5">
              <Check className="w-4 h-4" /> Preferences successfully saved!
            </span>
          ) : (
            <span />
          )}

          <button
            type="submit"
            className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm shadow-md shadow-blue-500/20 flex items-center gap-1.5 transition-all"
          >
            <Save className="w-3.5 h-3.5" />
            Save Settings
          </button>
        </div>
      </form>

      {/* 4. Danger Zone: Reset Demo Data */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-rose-200 dark:border-rose-950 shadow-xs space-y-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-sm font-bold text-rose-600 uppercase tracking-wider flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4" />
              Reset Demo Sandbox Environment
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Restores initial mock applications, resets user profile, and clears custom test records from browser local storage.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowResetConfirm(true)}
            className="px-4 py-2 rounded-xl bg-rose-50 dark:bg-rose-950/60 hover:bg-rose-100 dark:hover:bg-rose-900 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800 text-xs font-bold transition-colors shrink-0"
          >
            Reset Demo Data
          </button>
        </div>

        {showResetConfirm && (
          <div className="p-4 rounded-2xl bg-rose-50/80 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-xs space-y-3">
            <p className="font-semibold text-rose-900 dark:text-rose-200">
              Are you sure? This will wipe your locally submitted applications and restore the default seed dataset.
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleConfirmReset}
                className="px-4 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs"
              >
                Yes, Restore Initial Data
              </button>
              <button
                type="button"
                onClick={() => setShowResetConfirm(false)}
                className="px-3 py-1.5 rounded-lg bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold text-xs"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
