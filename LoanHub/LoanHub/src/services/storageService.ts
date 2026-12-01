import { LoanApplication, NotificationItem, UserProfile, ApplicationStatus } from '../types';
import { INITIAL_APPLICATIONS } from '../data/mockApplications';

const APPLICATIONS_KEY = 'loanhub_applications_v1';
const NOTIFICATIONS_KEY = 'loanhub_notifications_v1';
const PROFILE_KEY = 'loanhub_user_profile_v1';

const DEFAULT_PROFILE: UserProfile = {
  name: 'Alex Rivera',
  email: 'alex.rivera@example.com',
  role: 'applicant', // 'applicant' | 'admin'
  avatarInitials: 'AR',
  darkMode: false,
  emailNotifications: true,
  inAppNotifications: true,
  soundAlerts: false,
};

const DEFAULT_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    title: 'Eligibility Assessment Ready',
    message: 'Your personal loan application LH-2026-8419 passed rule engine scoring with 95/100.',
    timestamp: '2026-11-21T09:15:00.000Z',
    read: false,
    type: 'success',
    linkTo: 'applications',
  },
  {
    id: 'notif-2',
    title: 'Document Review Update',
    message: 'Sarah Jenkins: Home Loan LH-2026-7294 requires property documentation review.',
    timestamp: '2026-11-23T11:40:00.000Z',
    read: false,
    type: 'info',
    linkTo: 'applications',
  },
  {
    id: 'notif-3',
    title: 'Pre-Approved Interest Rate Drop',
    message: 'Vehicle Loan interest rates have updated to an illustrative 8.5% for prime borrowers.',
    timestamp: '2026-11-24T08:00:00.000Z',
    read: true,
    type: 'info',
    linkTo: 'products',
  },
  {
    id: 'notif-4',
    title: 'Credit Score Optimization Tip',
    message: 'Paying down your revolving credit lines can boost your rule-based eligibility score.',
    timestamp: '2026-11-25T14:10:00.000Z',
    read: true,
    type: 'warning',
    linkTo: 'eligibility',
  },
];

export const storageService = {
  // --- Applications ---
  getApplications(): LoanApplication[] {
    try {
      const data = localStorage.getItem(APPLICATIONS_KEY);
      if (!data) {
        localStorage.setItem(APPLICATIONS_KEY, JSON.stringify(INITIAL_APPLICATIONS));
        return INITIAL_APPLICATIONS;
      }
      return JSON.parse(data);
    } catch {
      return INITIAL_APPLICATIONS;
    }
  },

  getApplicationById(id: string): LoanApplication | undefined {
    const list = this.getApplications();
    return list.find((app) => app.id.toLowerCase() === id.toLowerCase());
  },

  saveApplication(app: LoanApplication): LoanApplication {
    const list = this.getApplications();
    const existingIndex = list.findIndex((a) => a.id === app.id);
    if (existingIndex >= 0) {
      list[existingIndex] = { ...app, updatedAt: new Date().toISOString() };
    } else {
      list.unshift(app);
    }
    localStorage.setItem(APPLICATIONS_KEY, JSON.stringify(list));

    // Also push a notification
    this.addNotification({
      id: `notif-${Date.now()}`,
      title: 'New Loan Application Recorded',
      message: `Application ${app.id} for $${app.loanDetails.requestedAmount.toLocaleString()} (${app.loanDetails.loanType.toUpperCase()}) was evaluated. Result: ${app.assessment.outcome}`,
      timestamp: new Date().toISOString(),
      read: false,
      type: app.assessment.outcome === 'Likely Eligible' ? 'success' : app.assessment.outcome === 'Needs Review' ? 'warning' : 'alert',
      linkTo: 'applications',
    });

    return app;
  },

  updateApplicationStatus(id: string, status: ApplicationStatus, adminNote?: string): LoanApplication | undefined {
    const list = this.getApplications();
    const app = list.find((a) => a.id === id);
    if (!app) return undefined;

    app.status = status;
    app.updatedAt = new Date().toISOString();
    if (adminNote) {
      app.adminNotes = [...(app.adminNotes || []), adminNote];
    }

    localStorage.setItem(APPLICATIONS_KEY, JSON.stringify(list));

    this.addNotification({
      id: `notif-${Date.now()}`,
      title: 'Application Status Updated',
      message: `Status for ${id} changed to "${status}".`,
      timestamp: new Date().toISOString(),
      read: false,
      type: status === 'Eligible (Demo)' ? 'success' : status === 'Not Eligible' ? 'alert' : 'info',
      linkTo: 'applications',
    });

    return app;
  },

  // --- Notifications ---
  getNotifications(): NotificationItem[] {
    try {
      const data = localStorage.getItem(NOTIFICATIONS_KEY);
      if (!data) {
        localStorage.setItem(NOTIFICATIONS_KEY, JSON.stringify(DEFAULT_NOTIFICATIONS));
        return DEFAULT_NOTIFICATIONS;
      }
      return JSON.parse(data);
    } catch {
      return DEFAULT_NOTIFICATIONS;
    }
  },

  addNotification(item: NotificationItem): void {
    const list = this.getNotifications();
    list.unshift(item);
    localStorage.setItem(NOTIFICATIONS_KEY, JSON.stringify(list.slice(0, 50)));
  },

  markNotificationAsRead(id: string): void {
    const list = this.getNotifications();
    const target = list.find((n) => n.id === id);
    if (target) {
      target.read = true;
      localStorage.setItem(NOTIFICATIONS_KEY, JSON.stringify(list));
    }
  },

  markAllNotificationsAsRead(): void {
    const list = this.getNotifications();
    list.forEach((n) => {
      n.read = true;
    });
    localStorage.setItem(NOTIFICATIONS_KEY, JSON.stringify(list));
  },

  // --- User Profile & Preferences ---
  getProfile(): UserProfile {
    try {
      const data = localStorage.getItem(PROFILE_KEY);
      if (!data) {
        localStorage.setItem(PROFILE_KEY, JSON.stringify(DEFAULT_PROFILE));
        return DEFAULT_PROFILE;
      }
      return { ...DEFAULT_PROFILE, ...JSON.parse(data) };
    } catch {
      return DEFAULT_PROFILE;
    }
  },

  updateProfile(profile: Partial<UserProfile>): UserProfile {
    const current = this.getProfile();
    const updated = { ...current, ...profile };
    localStorage.setItem(PROFILE_KEY, JSON.stringify(updated));
    return updated;
  },

  // Reset demo storage to fresh state
  resetAllDemoData(): void {
    localStorage.removeItem(APPLICATIONS_KEY);
    localStorage.removeItem(NOTIFICATIONS_KEY);
    localStorage.removeItem(PROFILE_KEY);
  },
};
