import React, { useMemo } from 'react';
import {
  LineChart,
  PieChart as PieIcon,
  BarChart as BarIcon,
  TrendingUp,
  Cpu,
  DollarSign,
  ShieldCheck,
  CheckCircle2,
  Users,
} from 'lucide-react';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { LoanApplication } from '../../types';

interface AnalyticsPageProps {
  applications: LoanApplication[];
}

export const AnalyticsPage: React.FC<AnalyticsPageProps> = ({ applications }) => {
  // 1. Category Distribution
  const categoryData = useMemo(() => {
    const counts: Record<string, number> = {};
    applications.forEach((a) => {
      const type = a.loanDetails.loanType;
      counts[type] = (counts[type] || 0) + 1;
    });

    const colors: Record<string, string> = {
      personal: '#3b82f6',
      home: '#10b981',
      vehicle: '#06b6d4',
      business: '#8b5cf6',
      education: '#ec4899',
      emergency: '#f43f5e',
    };

    return Object.entries(counts).map(([key, val]) => ({
      name: key.toUpperCase(),
      count: val,
      color: colors[key] || '#64748b',
    }));
  }, [applications]);

  // 2. Eligibility Outcome Distribution
  const outcomeData = useMemo(() => {
    const counts: Record<string, number> = {
      'Likely Eligible': 0,
      'Needs Review': 0,
      'Not Eligible': 0,
    };

    applications.forEach((a) => {
      const outcome = a.assessment.outcome;
      counts[outcome] = (counts[outcome] || 0) + 1;
    });

    return [
      { name: 'Likely Eligible', count: counts['Likely Eligible'], fill: '#10b981' },
      { name: 'Needs Review', count: counts['Needs Review'], fill: '#f59e0b' },
      { name: 'Not Eligible', count: counts['Not Eligible'], fill: '#ef4444' },
    ];
  }, [applications]);

  // 3. Monthly Trends (Simulated over recent timeline)
  const trendData = useMemo(() => {
    return [
      { month: 'Jul 26', applications: 12, volume: 180000 },
      { month: 'Aug 26', applications: 19, volume: 290000 },
      { month: 'Sep 26', applications: 24, volume: 410000 },
      { month: 'Oct 26', applications: 31, volume: 560000 },
      { month: 'Nov 26', applications: applications.length + 28, volume: 720000 },
    ];
  }, [applications.length]);

  // 4. Income vs Requested Loan Amount Scatter/Bar
  const comparisonData = useMemo(() => {
    return applications.slice(0, 6).map((a) => ({
      name: a.applicant.fullName.split(' ')[0],
      income: a.employment.monthlyIncome,
      requested: Math.round(a.loanDetails.requestedAmount / 10), // Scale for comparison
      fullRequested: a.loanDetails.requestedAmount,
      credit: a.financial.creditScore,
    }));
  }, [applications]);

  // 5. Total Metrics
  const totalVolume = applications.reduce((sum, a) => sum + a.loanDetails.requestedAmount, 0);
  const avgIncome = Math.round(
    applications.reduce((sum, a) => sum + a.employment.monthlyIncome, 0) / (applications.length || 1)
  );
  const passRate = Math.round(
    (applications.filter((a) => a.assessment.outcome === 'Likely Eligible').length /
      (applications.length || 1)) *
      100
  );

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-16">
      {/* Header Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-blue-700 via-indigo-700 to-purple-800 text-white p-6 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="relative z-10 max-w-xl space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-xs font-semibold">
            <LineChart className="w-3.5 h-3.5 text-blue-200" />
            Fintech Analytics & Risk Intelligence
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Financial & Rule Performance Analytics
          </h1>
          <p className="text-xs sm:text-sm text-blue-100 leading-relaxed">
            Examine macro lending trends, loan category distributions, automated approval rates, and credit risk score dispersion across the portfolio.
          </p>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-200/80 dark:border-slate-800 shadow-xs">
          <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Pipeline Volume
          </span>
          <div className="text-2xl font-black text-slate-900 dark:text-white mt-1">
            ${totalVolume.toLocaleString()}
          </div>
          <span className="text-[11px] text-slate-400 mt-1 block">Active applications value</span>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-200/80 dark:border-slate-800 shadow-xs">
          <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Rule Pass Rate
          </span>
          <div className="text-2xl font-black text-emerald-600 dark:text-emerald-400 mt-1">
            {passRate}%
          </div>
          <span className="text-[11px] text-slate-400 mt-1 block">Likely eligible determinations</span>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-200/80 dark:border-slate-800 shadow-xs">
          <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Average Applicant Income
          </span>
          <div className="text-2xl font-black text-indigo-600 dark:text-indigo-400 mt-1">
            ${avgIncome.toLocaleString()}
          </div>
          <span className="text-[11px] text-slate-400 mt-1 block">Monthly gross salary/revenue</span>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-200/80 dark:border-slate-800 shadow-xs">
          <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Rules Fired
          </span>
          <div className="text-2xl font-black text-blue-600 dark:text-blue-400 mt-1">
            {applications.length * 7}
          </div>
          <span className="text-[11px] text-slate-400 mt-1 block">Total condition audits</span>
        </div>
      </div>

      {/* Charts Grid: Category Distribution & Eligibility Result Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Loan Category Distribution Pie Chart */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
          <div>
            <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
              <PieIcon className="w-3.5 h-3.5 text-blue-500" />
              Loan Product Distribution
            </h3>
            <p className="text-[11px] text-slate-400">Application volume by product type</p>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  dataKey="count"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  innerRadius={45}
                  paddingAngle={5}
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: '11px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Eligibility Result Outcome Bar Chart */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
          <div>
            <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
              <BarIcon className="w-3.5 h-3.5 text-emerald-500" />
              Rule Engine Verdicts Breakdown
            </h3>
            <p className="text-[11px] text-slate-400">
              Distribution of Likely Eligible, Needs Review, and Not Eligible
            </p>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={outcomeData} margin={{ top: 20, right: 20, left: -20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="count" radius={[8, 8, 0, 0]}>
                  {outcomeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Monthly Application Trends (Area Chart) */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
        <div>
          <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
            <TrendingUp className="w-3.5 h-3.5 text-indigo-500" />
            Monthly Loan Origination Volume & Demand Trends
          </h3>
          <p className="text-[11px] text-slate-400">
            Historical trajectory of borrowing demand in the demo sandbox
          </p>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={trendData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorVolume" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} />
              <YAxis
                tick={{ fontSize: 11 }}
                tickFormatter={(val) => `$${Math.round(val / 1000)}k`}
              />
              <Tooltip formatter={(val: any) => [`$${Number(val).toLocaleString()}`, 'Volume']} />
              <Area
                type="monotone"
                dataKey="volume"
                stroke="#6366f1"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorVolume)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
