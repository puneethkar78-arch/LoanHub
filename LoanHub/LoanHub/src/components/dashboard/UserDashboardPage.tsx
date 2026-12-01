import React from 'react';
import {
  FileText,
  CheckCircle2,
  Clock,
  XCircle,
  TrendingUp,
  Cpu,
  Calculator,
  ArrowRight,
  ShieldCheck,
  AlertTriangle,
  Sparkles,
  DollarSign,
  ChevronRight,
  Calendar,
} from 'lucide-react';
import { LoanApplication, UserProfile } from '../../types';
import { LOAN_PRODUCTS } from '../../data/loanProducts';
import { Badge } from '../common/Badge';

interface UserDashboardPageProps {
  applications: LoanApplication[];
  profile: UserProfile;
  onNavigate: (view: string, preselectLoanType?: any) => void;
}

export const UserDashboardPage: React.FC<UserDashboardPageProps> = ({
  applications,
  profile,
  onNavigate,
}) => {
  // Metrics
  const totalApps = applications.length;
  const approvedApps = applications.filter((a) => a.status === 'Eligible (Demo)').length;
  const pendingApps = applications.filter(
    (a) => a.status === 'Under Review' || a.status === 'Needs Review' || a.status === 'Submitted'
  ).length;
  const rejectedApps = applications.filter((a) => a.status === 'Not Eligible').length;

  const totalSanctionedAmount = applications
    .filter((a) => a.status === 'Eligible (Demo)')
    .reduce((sum, a) => sum + a.loanDetails.requestedAmount, 0);

  const avgScore =
    totalApps > 0
      ? Math.round(applications.reduce((sum, a) => sum + a.assessment.score, 0) / totalApps)
      : 0;

  // Recent 4 applications
  const recentApps = [...applications]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 4);

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-16">
      {/* Welcome Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-blue-700 via-indigo-700 to-purple-800 text-white p-6 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              Welcome back, {profile.name}
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Fintech Portfolio & Credit Health
            </h1>
            <p className="text-xs sm:text-sm text-blue-100 leading-relaxed">
              Track your active loan applications, assess new borrowing eligibility using our transparent rule engine, and simulate repayments.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={() => onNavigate('apply')}
              className="px-5 py-2.5 rounded-xl bg-white hover:bg-slate-100 text-blue-700 font-bold text-xs sm:text-sm shadow-md transition-all flex items-center gap-1.5"
            >
              Apply for Loan
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => onNavigate('eligibility')}
              className="px-4 py-2.5 rounded-xl bg-white/20 hover:bg-white/30 text-white font-semibold text-xs sm:text-sm backdrop-blur-md border border-white/20 transition-all flex items-center gap-1.5"
            >
              <Cpu className="w-3.5 h-3.5" />
              Test Eligibility
            </button>
          </div>
        </div>
      </div>

      {/* 4 Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Total Applications */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-200/80 dark:border-slate-800 shadow-xs">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-[10px] font-bold uppercase tracking-wider">
              Total Applications
            </span>
            <FileText className="w-4 h-4 text-blue-500" />
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white">
            {totalApps}
          </div>
          <p className="text-[11px] text-slate-400 mt-1">Across all loan categories</p>
        </div>

        {/* Card 2: Approved Demo */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-200/80 dark:border-slate-800 shadow-xs">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-[10px] font-bold uppercase tracking-wider">
              Approved (Demo)
            </span>
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="text-2xl font-black text-emerald-600 dark:text-emerald-400">
            {approvedApps}
          </div>
          <p className="text-[11px] text-slate-400 mt-1">
            ${totalSanctionedAmount.toLocaleString()} total volume
          </p>
        </div>

        {/* Card 3: Pending Reviews */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-200/80 dark:border-slate-800 shadow-xs">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-[10px] font-bold uppercase tracking-wider">
              Under Review
            </span>
            <Clock className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-2xl font-black text-amber-600 dark:text-amber-400">
            {pendingApps}
          </div>
          <p className="text-[11px] text-slate-400 mt-1">Pending committee review</p>
        </div>

        {/* Card 4: Average Score */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-200/80 dark:border-slate-800 shadow-xs">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-[10px] font-bold uppercase tracking-wider">
              Average Rule Score
            </span>
            <Cpu className="w-4 h-4 text-indigo-500" />
          </div>
          <div className="text-2xl font-black text-indigo-600 dark:text-indigo-400">
            {avgScore}
            <span className="text-xs font-normal text-slate-400 ml-1">/100</span>
          </div>
          <p className="text-[11px] text-slate-400 mt-1">Institutional rating baseline</p>
        </div>
      </div>

      {/* Two Column Layout: Recent Applications & Recommended Products */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* LEFT: Recent Applications List (col-span-7) */}
        <div className="lg:col-span-7 bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
            <div>
              <h2 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                Recent Application Activity
              </h2>
              <p className="text-[11px] text-slate-400">
                Latest submissions and evaluated credit determinations
              </p>
            </div>
            <button
              onClick={() => onNavigate('applications')}
              className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
            >
              View All ({totalApps})
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-3">
            {recentApps.map((app) => (
              <div
                key={app.id}
                onClick={() => onNavigate('applications')}
                className="p-3.5 rounded-2xl border border-slate-100 dark:border-slate-800 hover:border-blue-300 dark:hover:border-blue-700 bg-slate-50/50 dark:bg-slate-800/40 hover:bg-white dark:hover:bg-slate-800 transition-all cursor-pointer flex items-center justify-between gap-3 text-xs"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold text-xs uppercase shrink-0">
                    {app.loanDetails.loanType.slice(0, 2)}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-900 dark:text-white">
                        ${app.loanDetails.requestedAmount.toLocaleString()}
                      </span>
                      <span className="uppercase text-[10px] font-semibold text-slate-400">
                        ({app.loanDetails.loanType} loan)
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                      Ref: <span className="font-mono">{app.id}</span> &bull; Score:{' '}
                      <strong className="text-indigo-600">{app.assessment.score}/100</strong>
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <Badge status={app.status} size="sm" />
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT: Recommended Loan Products (col-span-5) */}
        <div className="lg:col-span-5 bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
          <div className="pb-3 border-b border-slate-100 dark:border-slate-800">
            <h2 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
              Available Loan Opportunities
            </h2>
            <p className="text-[11px] text-slate-400">
              Matched products based on current market rates
            </p>
          </div>

          <div className="space-y-3">
            {LOAN_PRODUCTS.slice(0, 3).map((prod) => (
              <div
                key={prod.id}
                className="p-3.5 rounded-2xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 flex items-center justify-between gap-3 text-xs"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${prod.colorScheme.badge}`}>
                      {prod.name}
                    </span>
                    <span className="font-bold text-slate-900 dark:text-white">
                      From {prod.illustrativeRate}% APR*
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 line-clamp-1">
                    Up to ${prod.maxAmount.toLocaleString()} &bull; Max {prod.maxTenureMonths} Mo
                  </p>
                </div>

                <button
                  onClick={() => onNavigate('apply', prod.id as any)}
                  className="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shrink-0"
                >
                  Apply
                </button>
              </div>
            ))}
          </div>

          <div className="pt-2">
            <button
              onClick={() => onNavigate('products')}
              className="w-full py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-semibold text-xs text-center transition-colors block"
            >
              Browse All 6 Loan Products &rarr;
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
