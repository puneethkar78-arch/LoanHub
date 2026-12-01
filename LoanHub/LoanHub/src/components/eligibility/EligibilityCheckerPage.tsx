import React, { useState, useMemo } from 'react';
import {
  Cpu,
  ShieldCheck,
  AlertTriangle,
  XCircle,
  CheckCircle2,
  HelpCircle,
  ArrowRight,
  RefreshCw,
  Sliders,
  DollarSign,
  TrendingUp,
  Percent,
  Calendar,
  Briefcase,
  Award,
  ChevronDown,
  Info,
  Sparkles,
} from 'lucide-react';
import { EligibilityInput, LoanType, EmploymentType } from '../../types';
import { evaluateLoanEligibility, DEFAULT_INTEREST_RATES, DEFAULT_TENURES } from '../../services/ruleEngine';
import { LOAN_PRODUCTS } from '../../data/loanProducts';
import { Badge } from '../common/Badge';

interface EligibilityCheckerPageProps {
  initialLoanType?: LoanType;
  onApplyWithValues?: (input: EligibilityInput) => void;
  onNavigate: (view: string) => void;
}

export const EligibilityCheckerPage: React.FC<EligibilityCheckerPageProps> = ({
  initialLoanType = 'personal',
  onApplyWithValues,
  onNavigate,
}) => {
  // Preset profiles for quick experimentation
  const PRESETS: Record<string, EligibilityInput> = {
    prime: {
      loanType: 'personal',
      requestedLoanAmount: 25000,
      loanTenureMonths: 36,
      age: 33,
      monthlyIncome: 7500,
      employmentType: 'salaried',
      workExperienceYears: 6,
      existingMonthlyEmi: 450,
      creditScore: 780,
    },
    borderline: {
      loanType: 'home',
      requestedLoanAmount: 280000,
      loanTenureMonths: 240,
      age: 41,
      monthlyIncome: 6200,
      employmentType: 'self_employed',
      workExperienceYears: 3,
      existingMonthlyEmi: 2100,
      creditScore: 660,
    },
    highRisk: {
      loanType: 'personal',
      requestedLoanAmount: 30000,
      loanTenureMonths: 36,
      age: 20, // Failed age
      monthlyIncome: 1800, // Failed min income
      employmentType: 'unemployed', // Failed employment
      workExperienceYears: 0,
      existingMonthlyEmi: 700,
      creditScore: 560, // Failed credit score
    },
  };

  const [input, setInput] = useState<EligibilityInput>({
    loanType: initialLoanType,
    requestedLoanAmount: initialLoanType === 'home' ? 250000 : initialLoanType === 'business' ? 75000 : 15000,
    loanTenureMonths: DEFAULT_TENURES[initialLoanType] || 36,
    annualInterestRate: DEFAULT_INTEREST_RATES[initialLoanType] || 10.5,
    age: 30,
    monthlyIncome: 5500,
    employmentType: 'salaried',
    workExperienceYears: 4,
    existingMonthlyEmi: 350,
    creditScore: 720,
  });

  const [expandedRule, setExpandedRule] = useState<string | null>('rule-age');

  // Handle loan type change
  const handleLoanTypeChange = (newType: LoanType) => {
    setInput((prev) => ({
      ...prev,
      loanType: newType,
      annualInterestRate: DEFAULT_INTEREST_RATES[newType] || 10.5,
      loanTenureMonths: DEFAULT_TENURES[newType] || 36,
      requestedLoanAmount:
        newType === 'home'
          ? Math.max(prev.requestedLoanAmount, 100000)
          : newType === 'business'
          ? Math.max(prev.requestedLoanAmount, 30000)
          : Math.min(prev.requestedLoanAmount, 40000),
    }));
  };

  // Evaluate in real-time
  const result = useMemo(() => {
    return evaluateLoanEligibility(input);
  }, [input]);

  const selectedProduct = LOAN_PRODUCTS.find((p) => p.id === input.loanType) || LOAN_PRODUCTS[0];

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-16">
      {/* Top Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white p-6 sm:p-8 shadow-xl border border-blue-800/40 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-semibold">
              <Cpu className="w-3.5 h-3.5" />
              Transparent Rule-Based Expert System
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Instant Loan Eligibility & Underwriting Engine
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Every loan parameter is evaluated through strict, transparent IF-THEN rules—no black-box AI, no hidden biases. Adjust any slider to observe the instant rule impact.
            </p>
          </div>

          {/* Quick Presets */}
          <div className="flex flex-wrap items-center gap-2 bg-white/10 backdrop-blur-md p-2 rounded-2xl border border-white/15">
            <span className="text-[11px] font-semibold text-slate-300 px-2">Load Preset:</span>
            <button
              onClick={() => setInput(PRESETS.prime)}
              className="px-3 py-1.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 text-xs font-bold border border-emerald-500/40 transition-colors"
            >
              Prime Profile
            </button>
            <button
              onClick={() => setInput(PRESETS.borderline)}
              className="px-3 py-1.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 text-xs font-bold border border-amber-500/40 transition-colors"
            >
              Borderline Case
            </button>
            <button
              onClick={() => setInput(PRESETS.highRisk)}
              className="px-3 py-1.5 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 text-xs font-bold border border-rose-500/40 transition-colors"
            >
              High Risk / Fail
            </button>
          </div>
        </div>
      </div>

      {/* Main Workbench Grid: Left = Controls, Right = Live Engine Audit */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* LEFT COLUMN: Input Parameters Form (col-span-5) */}
        <div className="lg:col-span-5 space-y-6 bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 shadow-xs">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <Sliders className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              <h2 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                Applicant & Loan Variables
              </h2>
            </div>
            <button
              onClick={() =>
                setInput({
                  loanType: 'personal',
                  requestedLoanAmount: 15000,
                  loanTenureMonths: 36,
                  age: 30,
                  monthlyIncome: 5500,
                  employmentType: 'salaried',
                  workExperienceYears: 4,
                  existingMonthlyEmi: 350,
                  creditScore: 720,
                })
              }
              className="text-xs text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 flex items-center gap-1"
            >
              <RefreshCw className="w-3 h-3" /> Reset
            </button>
          </div>

          {/* 1. Loan Product Selection */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              Target Loan Product
            </label>
            <div className="grid grid-cols-3 gap-2">
              {LOAN_PRODUCTS.map((prod) => (
                <button
                  key={prod.id}
                  onClick={() => handleLoanTypeChange(prod.id)}
                  className={`p-2 rounded-xl text-xs font-semibold border text-center transition-all ${
                    input.loanType === prod.id
                      ? 'bg-blue-50 dark:bg-blue-950/80 border-blue-500 text-blue-700 dark:text-blue-300 shadow-xs'
                      : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  {prod.name}
                </button>
              ))}
            </div>
          </div>

          {/* 2. Requested Amount Slider & Input */}
          <div className="space-y-1.5">
            <div className="flex justify-between items-center text-xs">
              <span className="font-semibold text-slate-700 dark:text-slate-300">
                Requested Loan Amount
              </span>
              <span className="font-bold text-blue-600 dark:text-blue-400 text-sm">
                ${input.requestedLoanAmount.toLocaleString()}
              </span>
            </div>
            <input
              type="range"
              min={selectedProduct.minAmount}
              max={selectedProduct.maxAmount}
              step={1000}
              value={input.requestedLoanAmount}
              onChange={(e) =>
                setInput((prev) => ({ ...prev, requestedLoanAmount: Number(e.target.value) }))
              }
              className="w-full accent-blue-600 h-2 bg-slate-100 dark:bg-slate-800 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-400">
              <span>Min: ${selectedProduct.minAmount.toLocaleString()}</span>
              <span>Max: ${selectedProduct.maxAmount.toLocaleString()}</span>
            </div>
          </div>

          {/* 3. Tenure Slider */}
          <div className="space-y-1.5">
            <div className="flex justify-between items-center text-xs">
              <span className="font-semibold text-slate-700 dark:text-slate-300">
                Repayment Tenure
              </span>
              <span className="font-bold text-slate-800 dark:text-slate-200">
                {input.loanTenureMonths} Months ({Math.round(((input.loanTenureMonths || 12) / 12) * 10) / 10} Yrs)
              </span>
            </div>
            <input
              type="range"
              min={selectedProduct.minTenureMonths}
              max={selectedProduct.maxTenureMonths}
              step={6}
              value={input.loanTenureMonths || 36}
              onChange={(e) =>
                setInput((prev) => ({ ...prev, loanTenureMonths: Number(e.target.value) }))
              }
              className="w-full accent-indigo-600 h-2 bg-slate-100 dark:bg-slate-800 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-400">
              <span>{selectedProduct.minTenureMonths} Mo</span>
              <span>{selectedProduct.maxTenureMonths} Mo</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* 4. Age Input */}
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 flex items-center justify-between">
                <span>Applicant Age</span>
                <span className="text-[10px] text-slate-400">Rule 1 (21–60)</span>
              </label>
              <input
                type="number"
                min={18}
                max={75}
                value={input.age}
                onChange={(e) => setInput((prev) => ({ ...prev, age: Number(e.target.value) }))}
                className="w-full px-3 py-2 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500/20 text-slate-800 dark:text-slate-100"
              />
            </div>

            {/* 5. Monthly Income Input */}
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 flex items-center justify-between">
                <span>Monthly Income ($)</span>
                <span className="text-[10px] text-slate-400">Rule 2</span>
              </label>
              <input
                type="number"
                min={500}
                max={100000}
                step={250}
                value={input.monthlyIncome}
                onChange={(e) =>
                  setInput((prev) => ({ ...prev, monthlyIncome: Number(e.target.value) }))
                }
                className="w-full px-3 py-2 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500/20 text-slate-800 dark:text-slate-100"
              />
            </div>
          </div>

          {/* 6. Employment Type & Experience */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Employment Type
              </label>
              <select
                value={input.employmentType}
                onChange={(e) =>
                  setInput((prev) => ({
                    ...prev,
                    employmentType: e.target.value as EmploymentType,
                  }))
                }
                className="w-full px-3 py-2 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500/20 text-slate-800 dark:text-slate-100"
              >
                <option value="salaried">Salaried Professional</option>
                <option value="self_employed">Self Employed</option>
                <option value="business_owner">Business Owner</option>
                <option value="freelancer">Freelancer / Consultant</option>
                <option value="unemployed">Unemployed</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Experience (Years)
              </label>
              <input
                type="number"
                min={0}
                max={45}
                value={input.workExperienceYears}
                onChange={(e) =>
                  setInput((prev) => ({
                    ...prev,
                    workExperienceYears: Number(e.target.value),
                  }))
                }
                className="w-full px-3 py-2 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500/20 text-slate-800 dark:text-slate-100"
              />
            </div>
          </div>

          {/* 7. Existing Monthly EMI & Credit Score */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 flex items-center justify-between">
                <span>Existing Monthly EMI ($)</span>
                <span className="text-[10px] text-slate-400">Rule 4</span>
              </label>
              <input
                type="number"
                min={0}
                max={20000}
                step={50}
                value={input.existingMonthlyEmi}
                onChange={(e) =>
                  setInput((prev) => ({
                    ...prev,
                    existingMonthlyEmi: Number(e.target.value),
                  }))
                }
                className="w-full px-3 py-2 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500/20 text-slate-800 dark:text-slate-100"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 flex items-center justify-between">
                <span>Simulated Credit Score</span>
                <span className="text-[10px] text-slate-400">Rule 5 (300-850)</span>
              </label>
              <input
                type="number"
                min={300}
                max={850}
                value={input.creditScore}
                onChange={(e) =>
                  setInput((prev) => ({
                    ...prev,
                    creditScore: Number(e.target.value),
                  }))
                }
                className="w-full px-3 py-2 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500/20 text-slate-800 dark:text-slate-100"
              />
            </div>
          </div>

          {/* Apply with these parameters CTA */}
          <button
            onClick={() => {
              if (onApplyWithValues) {
                onApplyWithValues(input);
              } else {
                onNavigate('apply');
              }
            }}
            className="w-full py-3 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold text-xs sm:text-sm shadow-md shadow-blue-500/20 flex items-center justify-center gap-2 transition-all mt-4"
          >
            Apply With These Parameters
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* RIGHT COLUMN: Live Expert System Results & Rule Audit (col-span-7) */}
        <div className="lg:col-span-7 space-y-6">
          {/* 1. Primary Verdict Card */}
          <div
            className={`rounded-3xl p-6 sm:p-7 border shadow-lg transition-all ${
              result.outcome === 'Likely Eligible'
                ? 'bg-gradient-to-br from-emerald-500/10 via-emerald-500/5 to-white dark:to-slate-900 border-emerald-500/30'
                : result.outcome === 'Needs Review'
                ? 'bg-gradient-to-br from-amber-500/10 via-amber-500/5 to-white dark:to-slate-900 border-amber-500/30'
                : 'bg-gradient-to-br from-rose-500/10 via-rose-500/5 to-white dark:to-slate-900 border-rose-500/30'
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-200/60 dark:border-slate-800">
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <Badge status={result.outcome} size="lg" />
                  <span className="text-xs px-2.5 py-0.5 rounded-md font-bold uppercase tracking-wider bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                    Grade {result.riskGrade}
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
                  {result.outcome === 'Likely Eligible'
                    ? 'Preliminary Eligibility Confirmed'
                    : result.outcome === 'Needs Review'
                    ? 'Conditional Clearance Required'
                    : 'Institutional Criteria Not Satisfied'}
                </h3>
              </div>

              {/* Score Gauge Circle / Card */}
              <div className="flex items-center gap-3 bg-white dark:bg-slate-800 p-3 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-xs shrink-0">
                <div className="text-center">
                  <div className="text-3xl font-black text-slate-900 dark:text-white leading-none">
                    {result.score}
                    <span className="text-xs font-normal text-slate-400">/100</span>
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Eligibility Score
                  </span>
                </div>
              </div>
            </div>

            {/* Key Underwriting Metrics Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 py-5 text-xs">
              <div className="p-3 rounded-2xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 shadow-xs">
                <span className="block text-[10px] text-slate-400 uppercase font-semibold">
                  Estimated EMI
                </span>
                <span className="text-sm font-extrabold text-slate-900 dark:text-white">
                  ${result.emiCalculation.monthlyEmi.toLocaleString()}
                </span>
                <span className="text-[10px] text-slate-400">per month</span>
              </div>

              <div className="p-3 rounded-2xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 shadow-xs">
                <span className="block text-[10px] text-slate-400 uppercase font-semibold">
                  Existing DTI
                </span>
                <span
                  className={`text-sm font-extrabold ${
                    result.debtToIncomeRatio > 50
                      ? 'text-rose-600 dark:text-rose-400'
                      : result.debtToIncomeRatio > 35
                      ? 'text-amber-600 dark:text-amber-400'
                      : 'text-emerald-600 dark:text-emerald-400'
                  }`}
                >
                  {result.debtToIncomeRatio}%
                </span>
                <span className="text-[10px] text-slate-400">Threshold: &le; 50%</span>
              </div>

              <div className="p-3 rounded-2xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 shadow-xs">
                <span className="block text-[10px] text-slate-400 uppercase font-semibold">
                  Combined FOIR
                </span>
                <span
                  className={`text-sm font-extrabold ${
                    result.fixedObligationToIncomeRatio > 50
                      ? 'text-rose-600 dark:text-rose-400'
                      : 'text-emerald-600 dark:text-emerald-400'
                  }`}
                >
                  {result.fixedObligationToIncomeRatio}%
                </span>
                <span className="text-[10px] text-slate-400">Max Guideline: 50%</span>
              </div>

              <div className="p-3 rounded-2xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 shadow-xs">
                <span className="block text-[10px] text-slate-400 uppercase font-semibold">
                  Total Repayment
                </span>
                <span className="text-sm font-extrabold text-slate-900 dark:text-white">
                  ${result.emiCalculation.totalRepayment.toLocaleString()}
                </span>
                <span className="text-[10px] text-slate-400">
                  Interest: ${result.emiCalculation.totalInterest.toLocaleString()}
                </span>
              </div>
            </div>

            {/* Executive Reasoning Summary */}
            <div className="p-4 rounded-2xl bg-white/80 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              <p className="font-semibold text-slate-900 dark:text-white mb-1 flex items-center gap-1.5">
                <Cpu className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                Expert System Reasoning:
              </p>
              <p>{result.summaryExplanation}</p>
            </div>
          </div>

          {/* 2. Detailed Rule-by-Rule Audit Breakdown */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                  Rule Evaluation Trace ({result.rulesEvaluated.length} Rules)
                </h3>
                <p className="text-[11px] text-slate-400">
                  Audit condition inspection: Passed ({result.passedRules.length}), Warning ({result.warningRules.length}), Failed ({result.failedRules.length})
                </p>
              </div>

              <div className="flex items-center gap-1.5 text-xs">
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-bold text-[10px]">
                  {result.passedRules.length} Pass
                </span>
                {result.warningRules.length > 0 && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 font-bold text-[10px]">
                    {result.warningRules.length} Warn
                  </span>
                )}
                {result.failedRules.length > 0 && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-rose-50 text-rose-700 font-bold text-[10px]">
                    {result.failedRules.length} Fail
                  </span>
                )}
              </div>
            </div>

            <div className="space-y-3">
              {result.rulesEvaluated.map((rule) => {
                const isExpanded = expandedRule === rule.id;

                return (
                  <div
                    key={rule.id}
                    className={`rounded-2xl border transition-all overflow-hidden ${
                      rule.status === 'PASS'
                        ? 'border-emerald-200/60 dark:border-emerald-900/40 bg-emerald-50/20 dark:bg-emerald-950/10'
                        : rule.status === 'WARN'
                        ? 'border-amber-200 dark:border-amber-900/60 bg-amber-50/30 dark:bg-amber-950/20'
                        : 'border-rose-200 dark:border-rose-900/60 bg-rose-50/30 dark:bg-rose-950/20'
                    }`}
                  >
                    <button
                      onClick={() => setExpandedRule(isExpanded ? null : rule.id)}
                      className="w-full p-4 text-left flex items-center justify-between gap-3 hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        {rule.status === 'PASS' ? (
                          <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                        ) : rule.status === 'WARN' ? (
                          <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0" />
                        ) : (
                          <XCircle className="w-5 h-5 text-rose-500 shrink-0" />
                        )}

                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-md bg-slate-200/60 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                              {rule.ruleCode}
                            </span>
                            <span className="text-xs font-bold text-slate-900 dark:text-white">
                              {rule.name}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-1">
                            {rule.reason}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        {rule.maxScore > 0 && (
                          <span className="text-xs font-extrabold text-slate-700 dark:text-slate-300">
                            {rule.scoreAwarded}/{rule.maxScore} pts
                          </span>
                        )}
                        <Badge status={rule.status} size="sm" />
                        <ChevronDown
                          className={`w-4 h-4 text-slate-400 transition-transform ${
                            isExpanded ? 'rotate-180' : ''
                          }`}
                        />
                      </div>
                    </button>

                    {isExpanded && (
                      <div className="p-4 pt-0 border-t border-slate-200/40 dark:border-slate-800/60 space-y-2.5 text-xs text-slate-700 dark:text-slate-300">
                        <div className="mt-2 p-3 rounded-xl bg-white dark:bg-slate-800/80 border border-slate-200/60 dark:border-slate-700">
                          <strong className="block text-[11px] uppercase tracking-wider text-slate-400 mb-1">
                            Underwriting Finding:
                          </strong>
                          <p>{rule.reason}</p>
                        </div>

                        {rule.recommendation && (
                          <div className="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200/60 dark:border-blue-900/40 text-blue-900 dark:text-blue-200">
                            <strong className="block text-[11px] uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-1">
                              Actionable Recommendation:
                            </strong>
                            <p>{rule.recommendation}</p>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* 3. Actionable Improvement Recommendations */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-3">
            <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-500" />
              Tailored Guidance to Optimize Borrowing Terms
            </h3>
            <div className="space-y-2">
              {result.recommendations.map((rec, i) => (
                <div
                  key={i}
                  className="flex items-start gap-2.5 p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300"
                >
                  <CheckCircle2 className="w-4 h-4 text-blue-500 mt-0.5 shrink-0" />
                  <span>{rec}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
