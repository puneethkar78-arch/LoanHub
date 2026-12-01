import React, { useState } from 'react';
import {
  ShieldAlert,
  Search,
  Filter,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Clock,
  Eye,
  FileEdit,
  Save,
  X,
  Cpu,
  Layers,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { LoanApplication, ApplicationStatus, UserProfile } from '../../types';
import { Badge } from '../common/Badge';

interface AdminDashboardPageProps {
  applications: LoanApplication[];
  profile: UserProfile;
  onToggleRole: () => void;
  onUpdateStatus: (id: string, newStatus: ApplicationStatus, note?: string) => void;
  onNavigate: (view: string) => void;
}

export const AdminDashboardPage: React.FC<AdminDashboardPageProps> = ({
  applications,
  profile,
  onToggleRole,
  onUpdateStatus,
  onNavigate,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [editingApp, setEditingApp] = useState<LoanApplication | null>(null);
  const [newStatus, setNewStatus] = useState<ApplicationStatus>('Under Review');
  const [underwriterNote, setUnderwriterNote] = useState('');

  // Metrics
  const totalApps = applications.length;
  const eligibleApps = applications.filter((a) => a.status === 'Eligible (Demo)').length;
  const underReviewApps = applications.filter(
    (a) => a.status === 'Under Review' || a.status === 'Needs Review' || a.status === 'Submitted'
  ).length;
  const rejectedApps = applications.filter((a) => a.status === 'Not Eligible').length;

  const totalVolume = applications.reduce((sum, a) => sum + a.loanDetails.requestedAmount, 0);
  const avgScore = totalApps > 0
    ? Math.round(applications.reduce((sum, a) => sum + a.assessment.score, 0) / totalApps)
    : 0;

  const filteredApps = applications.filter((app) => {
    const matchesStatus = statusFilter === 'all' || app.status === statusFilter;
    const matchesSearch =
      app.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.applicant.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.loanDetails.loanType.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesStatus && matchesSearch;
  });

  const handleOpenEdit = (app: LoanApplication) => {
    setEditingApp(app);
    setNewStatus(app.status);
    setUnderwriterNote('');
  };

  const handleSaveStatus = () => {
    if (editingApp) {
      onUpdateStatus(editingApp.id, newStatus, underwriterNote.trim() || undefined);
      setEditingApp(null);
    }
  };

  // If user is currently in Applicant mode, show an advisory banner with a one-click switch
  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-16">
      {/* Admin Mode Switcher Banner (if in applicant mode) */}
      {profile.role !== 'admin' && (
        <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="p-2 rounded-xl bg-amber-100 dark:bg-amber-900 text-amber-700 dark:text-amber-300">
              <ShieldAlert className="w-5 h-5" />
            </span>
            <div>
              <h3 className="text-xs font-bold text-amber-900 dark:text-amber-200">
                Simulated Administrative Underwriting View
              </h3>
              <p className="text-[11px] text-amber-700 dark:text-amber-300">
                You are currently in Applicant Mode. Switch to Admin Underwriter mode to modify application decisions.
              </p>
            </div>
          </div>
          <button
            onClick={onToggleRole}
            className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs shrink-0"
          >
            Switch to Admin Role
          </button>
        </div>
      )}

      {/* Header Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-purple-800 via-indigo-800 to-slate-900 text-white p-6 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="relative z-10 max-w-xl space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-xs font-semibold">
            <ShieldAlert className="w-3.5 h-3.5 text-purple-200" />
            Fintech Underwriting Operations
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Administrative Management Console
          </h1>
          <p className="text-xs sm:text-sm text-purple-100 leading-relaxed">
            Oversee loan underwriting pipelines, inspect deterministic expert system audit trails, override statuses, and log official committee notes.
          </p>
        </div>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-200/80 dark:border-slate-800 shadow-xs">
          <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Total Pipeline Volume
          </span>
          <div className="text-2xl font-black text-slate-900 dark:text-white mt-1">
            ${totalVolume.toLocaleString()}
          </div>
          <span className="text-[11px] text-slate-500 mt-1 block">
            Across {totalApps} total applications
          </span>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-200/80 dark:border-slate-800 shadow-xs">
          <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Eligible / Sanctioned
          </span>
          <div className="text-2xl font-black text-emerald-600 dark:text-emerald-400 mt-1">
            {eligibleApps}
            <span className="text-xs font-normal text-slate-400 ml-1">
              ({totalApps > 0 ? Math.round((eligibleApps / totalApps) * 100) : 0}%)
            </span>
          </div>
          <span className="text-[11px] text-emerald-600 dark:text-emerald-400 mt-1 block">
            Passed rule engine
          </span>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-200/80 dark:border-slate-800 shadow-xs">
          <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Pending / In Review
          </span>
          <div className="text-2xl font-black text-amber-600 dark:text-amber-400 mt-1">
            {underReviewApps}
          </div>
          <span className="text-[11px] text-amber-600 dark:text-amber-400 mt-1 block">
            Awaiting underwriter review
          </span>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-200/80 dark:border-slate-800 shadow-xs">
          <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Average Score
          </span>
          <div className="text-2xl font-black text-indigo-600 dark:text-indigo-400 mt-1">
            {avgScore}
            <span className="text-xs font-normal text-slate-400 ml-1">/100</span>
          </div>
          <span className="text-[11px] text-slate-500 mt-1 block">
            Institutional quality benchmark
          </span>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-4 sm:p-6 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-1.5 overflow-x-auto w-full lg:w-auto pb-2 lg:pb-0">
            {['all', 'Submitted', 'Under Review', 'Eligible (Demo)', 'Needs Review', 'Not Eligible'].map(
              (st) => (
                <button
                  key={st}
                  onClick={() => setStatusFilter(st)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                    statusFilter === st
                      ? 'bg-purple-600 text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  {st === 'all' ? 'All Applications' : st}
                </button>
              )
            )}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter applicant, ID, or loan..."
              className="w-full pl-9 pr-4 py-2 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500/20"
            />
          </div>
        </div>
      </div>

      {/* Applicant Records Table */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-500 uppercase text-[10px] font-bold border-b border-slate-100 dark:border-slate-800">
              <tr>
                <th className="py-3.5 px-4 sm:px-6">ID</th>
                <th className="py-3.5 px-4">Applicant</th>
                <th className="py-3.5 px-4">Product</th>
                <th className="py-3.5 px-4">Income & Experience</th>
                <th className="py-3.5 px-4">Requested</th>
                <th className="py-3.5 px-4">Score</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 sm:px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
              {filteredApps.map((app) => (
                <tr key={app.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                  <td className="py-4 px-4 sm:px-6 font-mono font-bold text-purple-600 dark:text-purple-400">
                    {app.id}
                  </td>
                  <td className="py-4 px-4 font-semibold text-slate-900 dark:text-white">
                    {app.applicant.fullName}
                    <span className="block text-[11px] font-normal text-slate-400">
                      Age {app.applicant.age} &bull; {app.financial.creditScore} Credit
                    </span>
                  </td>
                  <td className="py-4 px-4 uppercase font-semibold text-slate-800 dark:text-slate-200">
                    {app.loanDetails.loanType}
                  </td>
                  <td className="py-4 px-4">
                    ${app.employment.monthlyIncome.toLocaleString()} / mo
                    <span className="block text-[11px] text-slate-400">
                      {app.employment.workExperienceYears} yrs ({app.employment.employmentType})
                    </span>
                  </td>
                  <td className="py-4 px-4 font-bold text-slate-900 dark:text-white">
                    ${app.loanDetails.requestedAmount.toLocaleString()}
                  </td>
                  <td className="py-4 px-4 font-extrabold text-indigo-600 dark:text-indigo-400">
                    {app.assessment.score}/100
                    <span className="block text-[10px] font-normal text-slate-400">
                      Grade {app.assessment.riskGrade}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <Badge status={app.status} size="sm" />
                  </td>
                  <td className="py-4 px-4 sm:px-6 text-right space-x-2">
                    <button
                      onClick={() => handleOpenEdit(app)}
                      className="px-2.5 py-1.5 rounded-lg bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 hover:bg-purple-100 font-semibold text-xs inline-flex items-center gap-1"
                    >
                      <FileEdit className="w-3.5 h-3.5" />
                      Review / Update
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Edit Status & Audit Modal */}
      {editingApp && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs transition-opacity"
            onClick={() => setEditingApp(null)}
          />

          <div className="relative bg-white dark:bg-slate-900 rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 dark:border-slate-800 z-10 animate-in fade-in zoom-in-95">
            <div className="flex items-start justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
              <div>
                <span className="font-mono text-xs font-bold text-purple-600 dark:text-purple-400">
                  {editingApp.id}
                </span>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-1">
                  Underwriter Review: {editingApp.applicant.fullName}
                </h3>
                <p className="text-xs text-slate-500">
                  Requested: ${editingApp.loanDetails.requestedAmount.toLocaleString()} (
                  {editingApp.loanDetails.loanType.toUpperCase()}) &bull; Rule Score: {editingApp.assessment.score}/100
                </p>
              </div>
              <button
                onClick={() => setEditingApp(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="py-5 space-y-5">
              {/* Rule Summary Alert */}
              <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200/60 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-300 space-y-1">
                <div className="flex items-center justify-between font-bold text-slate-900 dark:text-white">
                  <span>Engine Outcome: {editingApp.assessment.outcome}</span>
                  <span>FOIR: {editingApp.assessment.fixedObligationToIncomeRatio}%</span>
                </div>
                <p className="text-[11px] text-slate-500 leading-relaxed">
                  {editingApp.assessment.summaryExplanation}
                </p>
              </div>

              {/* Status Selector */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Update Application Status
                </label>
                <select
                  value={newStatus}
                  onChange={(e) => setNewStatus(e.target.value as ApplicationStatus)}
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-semibold"
                >
                  <option value="Submitted">Submitted</option>
                  <option value="Under Review">Under Review</option>
                  <option value="Eligible (Demo)">Eligible (Demo - Approve)</option>
                  <option value="Needs Review">Needs Review</option>
                  <option value="Not Eligible">Not Eligible (Reject)</option>
                </select>
              </div>

              {/* Underwriter Note */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Underwriter Decision Note (Audit Trail)
                </label>
                <textarea
                  rows={3}
                  value={underwriterNote}
                  onChange={(e) => setUnderwriterNote(e.target.value)}
                  placeholder="Record justification, covenant requirements, or rejection reason..."
                  className="w-full px-3.5 py-2 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
                />
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-end gap-3">
              <button
                onClick={() => setEditingApp(null)}
                className="px-4 py-2 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveStatus}
                className="px-5 py-2 text-xs font-bold bg-purple-600 hover:bg-purple-700 text-white rounded-xl shadow-xs flex items-center gap-1.5"
              >
                <Save className="w-3.5 h-3.5" />
                Commit Decision
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
