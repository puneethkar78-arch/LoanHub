import React, { useState, useMemo } from 'react';
import {
  Calculator,
  DollarSign,
  Percent,
  Calendar,
  PieChart as PieIcon,
  TrendingDown,
  ArrowRight,
  Sparkles,
  Info,
  Table,
} from 'lucide-react';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
} from 'recharts';
import { calculateEMI } from '../../services/ruleEngine';
import { LoanType } from '../../types';

interface EMICalculatorPageProps {
  onNavigate: (view: string, preselectLoanType?: LoanType) => void;
  onApplyWithValues?: (loanData: { amount: number; rate: number; tenureMonths: number }) => void;
}

export const EMICalculatorPage: React.FC<EMICalculatorPageProps> = ({
  onNavigate,
  onApplyWithValues,
}) => {
  const [principal, setPrincipal] = useState<number>(25000);
  const [annualRate, setAnnualRate] = useState<number>(9.5);
  const [tenureYears, setTenureYears] = useState<number>(3);
  const [showAmortization, setShowAmortization] = useState<boolean>(false);

  const tenureMonths = useMemo(() => Math.max(1, Math.round(tenureYears * 12)), [tenureYears]);

  // Compute EMI
  const emiData = useMemo(() => {
    return calculateEMI(principal, annualRate, tenureMonths);
  }, [principal, annualRate, tenureMonths]);

  // Data for Pie Chart (Principal vs Interest)
  const pieData = useMemo(() => {
    return [
      { name: 'Principal Loan Amount', value: emiData.principalAmount, color: '#3b82f6' },
      { name: 'Total Interest Payable', value: emiData.totalInterest, color: '#8b5cf6' },
    ];
  }, [emiData]);

  // Data for Amortization Chart (yearly / periodic projection)
  const projectionData = useMemo(() => {
    const data = [];
    const r = annualRate > 0 ? annualRate / 12 / 100 : 0;
    let balance = principal;
    const monthlyEmi = emiData.monthlyEmi;

    const step = tenureMonths > 60 ? 12 : tenureMonths > 24 ? 6 : 1;

    for (let m = 1; m <= tenureMonths; m++) {
      const interest = Math.round(balance * r * 100) / 100;
      const principalPaid = Math.round(Math.min(balance, monthlyEmi - interest) * 100) / 100;
      balance = Math.max(0, Math.round((balance - principalPaid) * 100) / 100);

      if (m % step === 0 || m === tenureMonths) {
        data.push({
          period: tenureMonths > 24 ? `Yr ${Math.round((m / 12) * 10) / 10}` : `Mo ${m}`,
          remainingBalance: Math.round(balance),
          principalRepaid: Math.round(principal - balance),
        });
      }
    }
    return data;
  }, [principal, annualRate, tenureMonths, emiData]);

  // Presets
  const applyPreset = (p: number, r: number, y: number) => {
    setPrincipal(p);
    setAnnualRate(r);
    setTenureYears(y);
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-16">
      {/* Header Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-blue-700 via-indigo-700 to-purple-800 text-white p-6 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="relative z-10 max-w-2xl space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-xs font-semibold">
            <Calculator className="w-3.5 h-3.5 text-blue-200" />
            Financial Decision Engine
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Interactive Loan EMI & Amortization Calculator
          </h1>
          <p className="text-xs sm:text-sm text-blue-100 leading-relaxed">
            Calculate accurate monthly installments using standard banking compound formulas:{' '}
            <span className="font-mono bg-white/20 px-1.5 py-0.5 rounded text-white">
              EMI = P &times; R &times; (1+R)&#8319; / ((1+R)&#8319; - 1)
            </span>
            . Visualize principal versus interest burdens and plan amortization horizons.
          </p>
        </div>
      </div>

      {/* Preset Quick Selectors */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
          Standard Loan Scenarios:
        </span>
        <button
          onClick={() => applyPreset(20000, 10.5, 3)}
          className="px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-blue-500 text-xs font-semibold text-slate-700 dark:text-slate-200 transition-colors"
        >
          Personal: $20k @ 10.5% (3 Yrs)
        </button>
        <button
          onClick={() => applyPreset(320000, 6.85, 20)}
          className="px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-blue-500 text-xs font-semibold text-slate-700 dark:text-slate-200 transition-colors"
        >
          Home: $320k @ 6.85% (20 Yrs)
        </button>
        <button
          onClick={() => applyPreset(35000, 8.5, 5)}
          className="px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-blue-500 text-xs font-semibold text-slate-700 dark:text-slate-200 transition-colors"
        >
          Vehicle: $35k @ 8.5% (5 Yrs)
        </button>
        <button
          onClick={() => applyPreset(80000, 11.75, 4)}
          className="px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-blue-500 text-xs font-semibold text-slate-700 dark:text-slate-200 transition-colors"
        >
          Business: $80k @ 11.75% (4 Yrs)
        </button>
      </div>

      {/* Main Calculator Grid: Controls (Left) and Results/Charts (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* LEFT COLUMN: Interactive Sliders & Inputs (col-span-5) */}
        <div className="lg:col-span-5 space-y-6 bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 shadow-xs">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider pb-3 border-b border-slate-100 dark:border-slate-800">
            Loan Parameters
          </h2>

          {/* 1. Principal Amount */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="font-semibold text-slate-700 dark:text-slate-300">
                Loan Amount (P)
              </span>
              <div className="relative w-36">
                <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400 font-bold">
                  $
                </span>
                <input
                  type="number"
                  min={1000}
                  max={1000000}
                  step={1000}
                  value={principal}
                  onChange={(e) => setPrincipal(Math.max(0, Number(e.target.value)))}
                  className="w-full pl-6 pr-2 py-1.5 text-right font-bold text-blue-600 dark:text-blue-400 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs sm:text-sm"
                />
              </div>
            </div>
            <input
              type="range"
              min={1000}
              max={1000000}
              step={1000}
              value={principal}
              onChange={(e) => setPrincipal(Number(e.target.value))}
              className="w-full accent-blue-600 h-2 bg-slate-100 dark:bg-slate-800 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-400">
              <span>$1,000</span>
              <span>$500,000</span>
              <span>$1,000,000</span>
            </div>
          </div>

          {/* 2. Annual Interest Rate */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="font-semibold text-slate-700 dark:text-slate-300">
                Annual Interest Rate (APR)
              </span>
              <div className="relative w-28">
                <input
                  type="number"
                  min={1}
                  max={30}
                  step={0.1}
                  value={annualRate}
                  onChange={(e) => setAnnualRate(Math.max(0, Number(e.target.value)))}
                  className="w-full pl-3 pr-6 py-1.5 text-right font-bold text-indigo-600 dark:text-indigo-400 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs sm:text-sm"
                />
                <span className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 font-bold">
                  %
                </span>
              </div>
            </div>
            <input
              type="range"
              min={3}
              max={25}
              step={0.25}
              value={annualRate}
              onChange={(e) => setAnnualRate(Number(e.target.value))}
              className="w-full accent-indigo-600 h-2 bg-slate-100 dark:bg-slate-800 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-400">
              <span>3% (Prime)</span>
              <span>12%</span>
              <span>25%</span>
            </div>
          </div>

          {/* 3. Loan Tenure (Years & Months) */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="font-semibold text-slate-700 dark:text-slate-300">
                Loan Tenure (N)
              </span>
              <div className="flex items-center gap-1 font-bold text-purple-600 dark:text-purple-400 text-xs sm:text-sm">
                <span>{tenureYears} Years</span>
                <span className="text-slate-400 font-normal">({tenureMonths} Mo)</span>
              </div>
            </div>
            <input
              type="range"
              min={0.5}
              max={30}
              step={0.5}
              value={tenureYears}
              onChange={(e) => setTenureYears(Number(e.target.value))}
              className="w-full accent-purple-600 h-2 bg-slate-100 dark:bg-slate-800 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-400">
              <span>6 Months</span>
              <span>10 Years</span>
              <span>30 Years</span>
            </div>
          </div>

          {/* Summary Callout */}
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 space-y-2 text-xs">
            <div className="flex justify-between">
              <span className="text-slate-500">Monthly Interest Factor (R):</span>
              <span className="font-mono font-bold text-slate-700 dark:text-slate-300">
                {(annualRate / 12 / 100).toFixed(6)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Installments Count (N):</span>
              <span className="font-bold text-slate-700 dark:text-slate-300">
                {tenureMonths} monthly payments
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Interest-to-Principal:</span>
              <span className="font-bold text-purple-600 dark:text-purple-400">
                {(emiData.interestToPrincipalRatio * 100).toFixed(1)}%
              </span>
            </div>
          </div>

          {/* Next Step CTAs */}
          <div className="space-y-2 pt-2">
            <button
              onClick={() => onNavigate('eligibility')}
              className="w-full py-3 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold text-xs sm:text-sm shadow-md shadow-blue-500/20 flex items-center justify-center gap-2 transition-all"
            >
              Verify Eligibility For This EMI
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => onNavigate('apply')}
              className="w-full py-2.5 rounded-2xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-semibold text-xs transition-colors"
            >
              Start Application Directly
            </button>
          </div>
        </div>

        {/* RIGHT COLUMN: Results Display & Visual Charts (col-span-7) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Key Output Metrics Banner */}
          <div className="rounded-3xl p-6 bg-gradient-to-br from-blue-500/10 via-indigo-500/5 to-white dark:to-slate-900 border border-blue-200/80 dark:border-blue-900/60 shadow-lg">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200/60 dark:border-slate-800">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                  Calculated Monthly Obligation
                </span>
                <div className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white mt-1">
                  ${emiData.monthlyEmi.toLocaleString()}
                  <span className="text-xs font-normal text-slate-400 ml-1">/ month</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setShowAmortization(!showAmortization)}
                  className="px-3 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-50 flex items-center gap-1.5 shadow-xs"
                >
                  <Table className="w-3.5 h-3.5" />
                  {showAmortization ? 'Hide Schedule' : 'View Schedule'}
                </button>
              </div>
            </div>

            {/* Repayment Breakdown Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 text-xs">
              <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 shadow-xs">
                <span className="block text-[10px] uppercase font-semibold text-slate-400">
                  Principal Amount
                </span>
                <span className="text-base font-extrabold text-blue-600 dark:text-blue-400">
                  ${emiData.principalAmount.toLocaleString()}
                </span>
              </div>

              <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 shadow-xs">
                <span className="block text-[10px] uppercase font-semibold text-slate-400">
                  Total Interest
                </span>
                <span className="text-base font-extrabold text-purple-600 dark:text-purple-400">
                  ${emiData.totalInterest.toLocaleString()}
                </span>
              </div>

              <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 shadow-xs">
                <span className="block text-[10px] uppercase font-semibold text-slate-400">
                  Total Repayment
                </span>
                <span className="text-base font-extrabold text-slate-900 dark:text-white">
                  ${emiData.totalRepayment.toLocaleString()}
                </span>
              </div>
            </div>
          </div>

          {/* Charts Row: Principal vs Interest Breakdown (Donut) & Repayment Curve */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Donut Chart: Principal vs Interest */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col justify-between">
              <div>
                <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-1 flex items-center gap-1.5">
                  <PieIcon className="w-3.5 h-3.5 text-blue-500" />
                  Repayment Composition
                </h3>
                <p className="text-[11px] text-slate-400">Principal vs Interest split</p>
              </div>

              <div className="h-52 w-full my-2">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={75}
                      paddingAngle={4}
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      formatter={(val: any) => [`$${Number(val).toLocaleString()}`, 'Amount']}
                    />
                    <Legend iconType="circle" wrapperStyle={{ fontSize: '11px' }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              <div className="flex justify-around text-center text-xs pt-2 border-t border-slate-100 dark:border-slate-800">
                <div>
                  <span className="text-[10px] text-slate-400 block">Principal</span>
                  <span className="font-bold text-blue-600">
                    {Math.round((emiData.principalAmount / emiData.totalRepayment) * 100)}%
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block">Interest</span>
                  <span className="font-bold text-purple-600">
                    {Math.round((emiData.totalInterest / emiData.totalRepayment) * 100)}%
                  </span>
                </div>
              </div>
            </div>

            {/* Area Chart: Balance Paydown Curve */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col justify-between">
              <div>
                <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-1 flex items-center gap-1.5">
                  <TrendingDown className="w-3.5 h-3.5 text-indigo-500" />
                  Balance Paydown Horizon
                </h3>
                <p className="text-[11px] text-slate-400">Outstanding balance trajectory</p>
              </div>

              <div className="h-52 w-full my-2">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart
                    data={projectionData}
                    margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                  >
                    <defs>
                      <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.4} />
                        <stop offset="95%" stopColor="#4f46e5" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                    <XAxis dataKey="period" tick={{ fontSize: 10 }} />
                    <YAxis
                      tick={{ fontSize: 10 }}
                      tickFormatter={(val) => `$${Math.round(val / 1000)}k`}
                    />
                    <Tooltip
                      formatter={(val: any) => [`$${Number(val).toLocaleString()}`, 'Balance']}
                    />
                    <Area
                      type="monotone"
                      dataKey="remainingBalance"
                      stroke="#4f46e5"
                      strokeWidth={2}
                      fillOpacity={1}
                      fill="url(#colorBalance)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              <div className="text-[11px] text-slate-500 dark:text-slate-400 text-center pt-2 border-t border-slate-100 dark:border-slate-800">
                Loan is fully amortized to $0 at month {tenureMonths}.
              </div>
            </div>
          </div>

          {/* Collapsible Amortization Schedule Table */}
          {showAmortization && emiData.monthlyAmortization && (
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-3 animate-in fade-in">
              <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-800">
                <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                  Amortization Breakdown (Sample Installments)
                </h3>
                <span className="text-[11px] text-slate-400">
                  Showing first year and key milestone months
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-500 uppercase text-[10px] font-bold">
                    <tr>
                      <th className="py-2.5 px-3">Instalment #</th>
                      <th className="py-2.5 px-3">Principal Portion</th>
                      <th className="py-2.5 px-3">Interest Portion</th>
                      <th className="py-2.5 px-3">Total Installment</th>
                      <th className="py-2.5 px-3 text-right">Remaining Balance</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
                    {emiData.monthlyAmortization.map((row) => (
                      <tr key={row.month} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40">
                        <td className="py-2 px-3 font-semibold">Month {row.month}</td>
                        <td className="py-2 px-3 text-blue-600 dark:text-blue-400">
                          ${row.principalPaid.toLocaleString()}
                        </td>
                        <td className="py-2 px-3 text-purple-600 dark:text-purple-400">
                          ${row.interestPaid.toLocaleString()}
                        </td>
                        <td className="py-2 px-3 font-bold">
                          ${emiData.monthlyEmi.toLocaleString()}
                        </td>
                        <td className="py-2 px-3 text-right font-medium">
                          ${row.remainingBalance.toLocaleString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
