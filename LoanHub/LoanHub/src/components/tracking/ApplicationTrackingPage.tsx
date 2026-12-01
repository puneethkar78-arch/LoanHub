import React, { useState } from 'react';
import {
  Search,
  Filter,
  Eye,
  Calendar,
  DollarSign,
  Clock,
  CheckCircle2,
  AlertCircle,
  FileText,
  X,
  Cpu,
  ArrowRight,
  Shield,
  User,
  Building,
} from 'lucide-react';
import { LoanApplication, ApplicationStatus } from '../../types';
import { Badge } from '../common/Badge';

interface ApplicationTrackingPageProps {
  applications: LoanApplication[];
  onNavigate: (view: string) => void;
  initialSearchQuery?: string;
}

export const ApplicationTrackingPage: React.FC<ApplicationTrackingPageProps> = ({
  applications,
  onNavigate,
  initialSearchQuery = '',
}) => {
  const [searchQuery, setSearchQuery] = useState(initialSearchQuery);
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedApp, setSelectedApp] = useState<LoanApplication | null>(null);

  const statuses = [
    { id: 'all', label: 'All Applications' },
    { id: 'Eligible (Demo)', label: 'Eligible (Demo)' },
    { id: 'Under Review', label: 'Under Review' },
    { id: 'Needs Review', label: 'Needs Review' },
    { id: 'Submitted', label: 'Submitted' },
    { id: 'Not Eligible', label: 'Not Eligible' },
  ];

  const filteredApps = applications.filter((app) => {
    const matchesStatus = statusFilter === 'all' || app.status === statusFilter;
    const matchesSearch =
      app.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.applicant.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.loanDetails.loanType.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.applicant.email.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesStatus && matchesSearch;
  });

  const formatDate = (iso: string) => {
    try {
      return new Date(iso).toLocaleDateString(undefined, {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      });
    } catch {
      return iso;
    }
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-16">
      {/* Header Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-blue-700 via-indigo-700 to-purple-800 text-white p-6 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="relative z-10 max-w-xl space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-xs font-semibold">
            <Clock className="w-3.5 h-3.5 text-blue-200" />
            Application Lifecycle Management
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            My Loan Applications & Status Tracking
          </h1>
          <p className="text-xs sm:text-sm text-blue-100 leading-relaxed">
            Monitor real-time progress, review deterministic expert system underwriting logs, and inspect detailed recommendations for every submitted loan request.
          </p>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-4 sm:p-6 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
          {/* Status Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full lg:w-auto pb-2 lg:pb-0 scrollbar-none">
            {statuses.map((s) => (
              <button
                key={s.id}
                onClick={() => setStatusFilter(s.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                  statusFilter === s.id
                    ? 'bg-blue-600 text-white shadow-xs shadow-blue-500/20'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>

          {/* Search Field */}
          <div className="relative w-full lg:w-80">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by ID, name, or loan type..."
              className="w-full pl-9 pr-4 py-2 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-slate-800 dark:text-slate-200"
            />
          </div>
        </div>
      </div>

      {/* Applications Table / Cards */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-xs overflow-hidden">
        {filteredApps.length === 0 ? (
          <div className="p-12 text-center text-slate-400 space-y-3">
            <Clock className="w-10 h-10 mx-auto opacity-40" />
            <h3 className="text-base font-bold text-slate-800 dark:text-white">
              No applications found
            </h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              No loan records matched your current query or status filter. Try clearing filters or submit a new loan request.
            </p>
            <button
              onClick={() => onNavigate('apply')}
              className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold"
            >
              Start New Application
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-500 uppercase text-[10px] font-bold border-b border-slate-100 dark:border-slate-800">
                <tr>
                  <th className="py-3.5 px-4 sm:px-6">Application ID</th>
                  <th className="py-3.5 px-4">Applicant</th>
                  <th className="py-3.5 px-4">Loan Type</th>
                  <th className="py-3.5 px-4">Requested</th>
                  <th className="py-3.5 px-4">Rule Score</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4">Date</th>
                  <th className="py-3.5 px-4 sm:px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
                {filteredApps.map((app) => (
                  <tr
                    key={app.id}
                    className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors cursor-pointer"
                    onClick={() => setSelectedApp(app)}
                  >
                    <td className="py-4 px-4 sm:px-6 font-mono font-bold text-blue-600 dark:text-blue-400">
                      {app.id}
                      {app.isDemoSample && (
                        <span className="block text-[9px] font-normal uppercase text-slate-400">
                          Sample Record
                        </span>
                      )}
                    </td>
                    <td className="py-4 px-4 font-semibold text-slate-900 dark:text-white">
                      {app.applicant.fullName}
                      <span className="block text-[11px] font-normal text-slate-400">
                        {app.applicant.email}
                      </span>
                    </td>
                    <td className="py-4 px-4 uppercase font-semibold text-slate-800 dark:text-slate-200">
                      {app.loanDetails.loanType}
                      <span className="block text-[10px] font-normal text-slate-400 lowercase">
                        {app.loanDetails.preferredTenureMonths} mo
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
                    <td className="py-4 px-4 text-slate-400 text-[11px]">
                      {formatDate(app.createdAt)}
                    </td>
                    <td className="py-4 px-4 sm:px-6 text-right">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedApp(app);
                        }}
                        className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 font-semibold text-xs inline-flex items-center gap-1"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Application Inspection Modal */}
      {selectedApp && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs transition-opacity"
            onClick={() => setSelectedApp(null)}
          />

          <div className="relative bg-white dark:bg-slate-900 rounded-3xl max-w-3xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 dark:border-slate-800 z-10 animate-in fade-in zoom-in-95 max-h-[90vh] flex flex-col">
            {/* Modal Header */}
            <div className="flex items-start justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-mono text-xs font-bold text-blue-600 dark:text-blue-400">
                    {selectedApp.id}
                  </span>
                  <Badge status={selectedApp.status} size="sm" />
                  <span className="text-xs px-2 py-0.5 rounded-md font-bold uppercase bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                    Grade {selectedApp.assessment.riskGrade} ({selectedApp.assessment.score}/100)
                  </span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                  Application Underwriting Audit Record
                </h3>
                <p className="text-xs text-slate-500">
                  Submitted on {formatDate(selectedApp.createdAt)} &bull; Applicant: {selectedApp.applicant.fullName}
                </p>
              </div>
              <button
                onClick={() => setSelectedApp(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Scrollable Body */}
            <div className="py-5 overflow-y-auto space-y-6 pr-1 flex-1">
              {/* Financial Snapshot */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2.5">
                  Financial & Loan Parameters
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                  <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800">
                    <span className="block text-[10px] text-slate-400">Requested Loan</span>
                    <span className="font-extrabold text-slate-900 dark:text-white">
                      ${selectedApp.loanDetails.requestedAmount.toLocaleString()}
                    </span>
                    <span className="block text-[10px] text-slate-400">
                      {selectedApp.loanDetails.loanType.toUpperCase()}
                    </span>
                  </div>

                  <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800">
                    <span className="block text-[10px] text-slate-400">Monthly EMI</span>
                    <span className="font-extrabold text-blue-600 dark:text-blue-400">
                      ${selectedApp.assessment.emiCalculation.monthlyEmi.toLocaleString()}
                    </span>
                    <span className="block text-[10px] text-slate-400">
                      {selectedApp.loanDetails.preferredTenureMonths} Mo tenure
                    </span>
                  </div>

                  <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800">
                    <span className="block text-[10px] text-slate-400">Monthly Income</span>
                    <span className="font-extrabold text-emerald-600 dark:text-emerald-400">
                      ${selectedApp.employment.monthlyIncome.toLocaleString()}
                    </span>
                    <span className="block text-[10px] text-slate-400">
                      {selectedApp.employment.employmentType}
                    </span>
                  </div>

                  <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800">
                    <span className="block text-[10px] text-slate-400">Credit Score</span>
                    <span className="font-extrabold text-purple-600 dark:text-purple-400">
                      {selectedApp.financial.creditScore}
                    </span>
                    <span className="block text-[10px] text-slate-400">
                      DTI: {selectedApp.assessment.debtToIncomeRatio}%
                    </span>
                  </div>
                </div>
              </div>

              {/* Rule Engine Audit Trail */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2.5 flex items-center gap-1.5">
                  <Cpu className="w-3.5 h-3.5 text-blue-500" />
                  Deterministic Rule Evaluations ({selectedApp.assessment.rulesEvaluated.length} Rules)
                </h4>
                <div className="space-y-2">
                  {selectedApp.assessment.rulesEvaluated.map((rule) => (
                    <div
                      key={rule.id}
                      className="p-3 rounded-2xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 flex items-start justify-between gap-3 text-xs"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-bold uppercase px-1.5 py-0.5 rounded-md bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300">
                            {rule.ruleCode}
                          </span>
                          <strong className="text-slate-900 dark:text-white">{rule.name}</strong>
                        </div>
                        <p className="text-slate-600 dark:text-slate-300">{rule.reason}</p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        {rule.maxScore > 0 && (
                          <span className="text-[11px] font-bold text-slate-500">
                            {rule.scoreAwarded}/{rule.maxScore}
                          </span>
                        )}
                        <Badge status={rule.status} size="sm" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Admin Notes History */}
              {selectedApp.adminNotes && selectedApp.adminNotes.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                    Underwriting Activity Log
                  </h4>
                  <div className="space-y-1.5">
                    {selectedApp.adminNotes.map((note, i) => (
                      <div
                        key={i}
                        className="p-2.5 rounded-xl bg-purple-50/60 dark:bg-purple-950/30 border border-purple-100 dark:border-purple-900/50 text-xs text-purple-900 dark:text-purple-200"
                      >
                        {note}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-end gap-3">
              <button
                onClick={() => setSelectedApp(null)}
                className="px-5 py-2 text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 rounded-xl hover:bg-slate-200"
              >
                Close Audit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
