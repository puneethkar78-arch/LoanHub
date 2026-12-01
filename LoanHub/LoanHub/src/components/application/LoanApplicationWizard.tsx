import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import {
  User,
  Briefcase,
  DollarSign,
  FileCheck2,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  AlertCircle,
  Copy,
  ExternalLink,
  Cpu,
  Clock,
  Sparkles,
  Building,
  CreditCard,
} from 'lucide-react';
import {
  LoanType,
  EmploymentType,
  LoanApplication,
  ApplicantInfo,
  EmploymentInfo,
  LoanRequestInfo,
  FinancialInfo,
} from '../../types';
import { evaluateLoanEligibility, DEFAULT_INTEREST_RATES, DEFAULT_TENURES } from '../../services/ruleEngine';
import { storageService } from '../../services/storageService';
import { LOAN_PRODUCTS } from '../../data/loanProducts';
import { Badge } from '../common/Badge';

interface LoanApplicationWizardProps {
  initialLoanType?: LoanType;
  onApplicationCreated: (app: LoanApplication) => void;
  onNavigate: (view: string) => void;
}

export const LoanApplicationWizard: React.FC<LoanApplicationWizardProps> = ({
  initialLoanType = 'personal',
  onApplicationCreated,
  onNavigate,
}) => {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [submittedApp, setSubmittedApp] = useState<LoanApplication | null>(null);
  const [copiedId, setCopiedId] = useState(false);

  // Form State
  const [applicant, setApplicant] = useState<ApplicantInfo>({
    fullName: 'Alex Rivera',
    email: 'alex.rivera@example.com',
    phone: '+1 (555) 234-5678',
    age: 32,
    address: '742 Evergreen Terrace, Apt 4B',
    city: 'Austin',
    state: 'TX',
    postalCode: '78701',
  });

  const [employment, setEmployment] = useState<EmploymentInfo>({
    employmentType: 'salaried',
    employerName: 'Apex Cloud Technologies',
    jobTitle: 'Senior Systems Architect',
    monthlyIncome: 6500,
    workExperienceYears: 6,
  });

  const [loanDetails, setLoanDetails] = useState<LoanRequestInfo>({
    loanType: initialLoanType,
    requestedAmount: initialLoanType === 'home' ? 250000 : initialLoanType === 'business' ? 65000 : 20000,
    preferredTenureMonths: DEFAULT_TENURES[initialLoanType] || 36,
    loanPurpose: 'Debt consolidation and home workspace improvements',
  });

  const [financial, setFinancial] = useState<FinancialInfo>({
    existingMonthlyEmi: 420,
    creditScore: 745,
    bankName: 'Chase Premier Financial',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  // Validation per step
  const validateStep = (step: number): boolean => {
    const errs: Record<string, string> = {};

    if (step === 1) {
      if (!applicant.fullName.trim()) errs.fullName = 'Full legal name is required.';
      if (!applicant.email.trim() || !applicant.email.includes('@'))
        errs.email = 'Valid email is required.';
      if (!applicant.phone.trim()) errs.phone = 'Contact phone number is required.';
      if (!applicant.age || applicant.age < 18 || applicant.age > 80)
        errs.age = 'Applicant must be at least 18 years old.';
      if (!applicant.address.trim()) errs.address = 'Street address is required.';
      if (!applicant.city.trim()) errs.city = 'City is required.';
      if (!applicant.state.trim()) errs.state = 'State is required.';
    } else if (step === 2) {
      if (!employment.employerName.trim() && employment.employmentType !== 'unemployed')
        errs.employerName = 'Employer or business entity name is required.';
      if (employment.monthlyIncome <= 0) errs.monthlyIncome = 'Monthly income must be greater than $0.';
      if (employment.workExperienceYears < 0)
        errs.workExperienceYears = 'Work experience cannot be negative.';
    } else if (step === 3) {
      const prod = LOAN_PRODUCTS.find((p) => p.id === loanDetails.loanType);
      if (prod && loanDetails.requestedAmount < prod.minAmount) {
        errs.requestedAmount = `Minimum amount for ${prod.name} is $${prod.minAmount.toLocaleString()}.`;
      }
      if (prod && loanDetails.requestedAmount > prod.maxAmount) {
        errs.requestedAmount = `Maximum amount for ${prod.name} is $${prod.maxAmount.toLocaleString()}.`;
      }
      if (!loanDetails.loanPurpose.trim()) errs.loanPurpose = 'Please describe the loan purpose.';
    } else if (step === 4) {
      if (financial.existingMonthlyEmi < 0) errs.existingMonthlyEmi = 'Existing EMI cannot be negative.';
      if (financial.creditScore < 300 || financial.creditScore > 850)
        errs.creditScore = 'Credit score must be between 300 and 850.';
      if (!financial.bankName.trim()) errs.bankName = 'Primary banking institution is required.';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep((prev) => Math.min(prev + 1, 5));
    }
  };

  const handlePrev = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  // Submit and run Rule Engine
  const handleSubmitApplication = () => {
    if (!validateStep(4)) return;

    // 1. Run Rule-Based Expert System
    const assessment = evaluateLoanEligibility({
      age: applicant.age,
      monthlyIncome: employment.monthlyIncome,
      employmentType: employment.employmentType,
      workExperienceYears: employment.workExperienceYears,
      existingMonthlyEmi: financial.existingMonthlyEmi,
      requestedLoanAmount: loanDetails.requestedAmount,
      loanType: loanDetails.loanType,
      creditScore: financial.creditScore,
      loanTenureMonths: loanDetails.preferredTenureMonths,
      annualInterestRate: DEFAULT_INTEREST_RATES[loanDetails.loanType] || 10.5,
    });

    // 2. Generate Reference ID
    const refId = `LH-2026-${Math.floor(1000 + Math.random() * 9000)}`;

    // 3. Map status
    const initialStatus =
      assessment.outcome === 'Likely Eligible'
        ? 'Eligible (Demo)'
        : assessment.outcome === 'Needs Review'
        ? 'Needs Review'
        : 'Not Eligible';

    const newApp: LoanApplication = {
      id: refId,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      applicant,
      employment,
      loanDetails,
      financial,
      assessment,
      status: initialStatus,
      adminNotes: [
        `Automated rule-based evaluation completed at submission: Score ${assessment.score}/100, Outcome: ${assessment.outcome}.`,
      ],
      isDemoSample: false,
    };

    // 4. Save to persistence
    const saved = storageService.saveApplication(newApp);
    setSubmittedApp(saved);
    onApplicationCreated(saved);

    // Trigger celebratory confetti if eligible
    if (assessment.outcome === 'Likely Eligible') {
      try {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#2563eb', '#4f46e5', '#10b981', '#7c3aed'],
        });
      } catch {
        // Confetti fallback
      }
    }
  };

  const handleCopyId = () => {
    if (submittedApp) {
      navigator.clipboard.writeText(submittedApp.id);
      setCopiedId(true);
      setTimeout(() => setCopiedId(false), 2000);
    }
  };

  const selectedProduct =
    LOAN_PRODUCTS.find((p) => p.id === loanDetails.loanType) || LOAN_PRODUCTS[0];

  // -------------------------------------------------------------
  // SUCCESS / OUTCOME CONFIRMATION VIEW
  // -------------------------------------------------------------
  if (submittedApp) {
    const isEligible = submittedApp.assessment.outcome === 'Likely Eligible';
    const isNeedsReview = submittedApp.assessment.outcome === 'Needs Review';

    return (
      <div className="max-w-4xl mx-auto space-y-8 pb-16 animate-in fade-in">
        {/* Outcome Header Banner */}
        <div
          className={`rounded-3xl p-8 border shadow-xl text-center space-y-4 ${
            isEligible
              ? 'bg-gradient-to-br from-emerald-500/10 via-emerald-500/5 to-white dark:to-slate-900 border-emerald-500/30'
              : isNeedsReview
              ? 'bg-gradient-to-br from-amber-500/10 via-amber-500/5 to-white dark:to-slate-900 border-amber-500/30'
              : 'bg-gradient-to-br from-rose-500/10 via-rose-500/5 to-white dark:to-slate-900 border-rose-500/30'
          }`}
        >
          <div className="w-16 h-16 rounded-full mx-auto flex items-center justify-center shadow-lg bg-white dark:bg-slate-800">
            {isEligible ? (
              <CheckCircle2 className="w-10 h-10 text-emerald-500" />
            ) : isNeedsReview ? (
              <AlertCircle className="w-10 h-10 text-amber-500" />
            ) : (
              <AlertCircle className="w-10 h-10 text-rose-500" />
            )}
          </div>

          <div className="space-y-1">
            <Badge status={submittedApp.assessment.outcome} size="lg" />
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white pt-2">
              {isEligible
                ? 'Demo Sanction Approved by Rule Engine!'
                : isNeedsReview
                ? 'Application Received – Conditional Review Required'
                : 'Criteria Requirements Not Satisfied'}
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-lg mx-auto">
              Your application has been processed by our transparent rule-based underwriting engine. Reference ID generated below.
            </p>
          </div>

          {/* Reference ID Pill */}
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-xs">
            <span className="text-xs font-semibold text-slate-400">Application Reference:</span>
            <span className="font-mono font-extrabold text-slate-900 dark:text-white text-base">
              {submittedApp.id}
            </span>
            <button
              onClick={handleCopyId}
              className="p-1 rounded-md text-slate-400 hover:text-blue-600 hover:bg-slate-100 dark:hover:bg-slate-700"
              title="Copy Reference ID"
            >
              <Copy className="w-3.5 h-3.5" />
            </button>
            {copiedId && <span className="text-[10px] text-emerald-500 font-bold">Copied!</span>}
          </div>
        </div>

        {/* Audit Details Summary Grid */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                Underwriting Score & Breakdown
              </h2>
              <p className="text-xs text-slate-400">
                Rule engine evaluation results for {submittedApp.applicant.fullName}
              </p>
            </div>
            <div className="text-right">
              <span className="text-3xl font-black text-slate-900 dark:text-white">
                {submittedApp.assessment.score}
              </span>
              <span className="text-xs text-slate-400"> / 100</span>
              <div className="text-[10px] uppercase font-bold text-slate-400">
                Risk Grade {submittedApp.assessment.riskGrade}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60">
              <span className="block text-[10px] text-slate-400 uppercase font-semibold">
                Requested Loan
              </span>
              <span className="font-extrabold text-slate-900 dark:text-white text-sm">
                ${submittedApp.loanDetails.requestedAmount.toLocaleString()}
              </span>
              <span className="block text-[10px] text-slate-400 mt-0.5">
                {submittedApp.loanDetails.preferredTenureMonths} Months
              </span>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60">
              <span className="block text-[10px] text-slate-400 uppercase font-semibold">
                Monthly EMI
              </span>
              <span className="font-extrabold text-blue-600 dark:text-blue-400 text-sm">
                ${submittedApp.assessment.emiCalculation.monthlyEmi.toLocaleString()}
              </span>
              <span className="block text-[10px] text-slate-400 mt-0.5">Estimated demo EMI</span>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60">
              <span className="block text-[10px] text-slate-400 uppercase font-semibold">
                Debt-to-Income (DTI)
              </span>
              <span className="font-extrabold text-slate-900 dark:text-white text-sm">
                {submittedApp.assessment.debtToIncomeRatio}%
              </span>
              <span className="block text-[10px] text-slate-400 mt-0.5">Existing obligations</span>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60">
              <span className="block text-[10px] text-slate-400 uppercase font-semibold">
                Combined FOIR
              </span>
              <span className="font-extrabold text-indigo-600 dark:text-indigo-400 text-sm">
                {submittedApp.assessment.fixedObligationToIncomeRatio}%
              </span>
              <span className="block text-[10px] text-slate-400 mt-0.5">Total debt burden</span>
            </div>
          </div>

          {/* Explanation note */}
          <div className="p-4 rounded-2xl bg-blue-50/60 dark:bg-blue-950/30 border border-blue-100 dark:border-blue-900/60 text-xs text-blue-900 dark:text-blue-200 leading-relaxed">
            <p className="font-semibold mb-1 flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
              Transparent Audit Conclusion:
            </p>
            <p>{submittedApp.assessment.summaryExplanation}</p>
          </div>

          {/* Actionable Next Steps */}
          <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
            <button
              onClick={() => onNavigate('applications')}
              className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-xs transition-colors"
            >
              <Clock className="w-4 h-4" />
              Track in My Applications
            </button>

            <button
              onClick={() => onNavigate('dashboard')}
              className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-semibold text-xs sm:text-sm transition-colors"
            >
              Back to Dashboard
            </button>

            <button
              onClick={() => {
                setSubmittedApp(null);
                setCurrentStep(1);
              }}
              className="w-full sm:w-auto px-4 py-3 text-xs text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 font-semibold"
            >
              Submit Another Application
            </button>
          </div>
        </div>
      </div>
    );
  }

  // -------------------------------------------------------------
  // MULTI-STEP APPLICATION FORM
  // -------------------------------------------------------------
  const steps = [
    { num: 1, label: 'Personal Information', icon: User },
    { num: 2, label: 'Employment & Income', icon: Briefcase },
    { num: 3, label: 'Loan Details', icon: DollarSign },
    { num: 4, label: 'Financial Profile', icon: CreditCard },
    { num: 5, label: 'Review & Submit', icon: FileCheck2 },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-16">
      {/* Wizard Header Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-blue-700 via-indigo-700 to-purple-800 text-white p-6 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="relative z-10 max-w-xl space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-xs font-semibold">
            <FileCheck2 className="w-3.5 h-3.5" />
            Digital Loan Origination
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Multi-Step Loan Application
          </h1>
          <p className="text-xs sm:text-sm text-blue-100 leading-relaxed">
            Complete the 5 guided steps to submit your borrowing request. Your submission triggers our rule-based expert system for immediate transparent verification.
          </p>
        </div>
      </div>

      {/* Step Indicator Bar */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-4 sm:p-6 border border-slate-200/80 dark:border-slate-800 shadow-xs">
        <div className="grid grid-cols-5 gap-2 sm:gap-4">
          {steps.map((s) => {
            const Icon = s.icon;
            const isCompleted = currentStep > s.num;
            const isCurrent = currentStep === s.num;

            return (
              <div key={s.num} className="text-center">
                <div
                  className={`w-9 h-9 sm:w-11 sm:h-11 mx-auto rounded-2xl flex items-center justify-center font-bold text-xs sm:text-sm transition-all mb-1.5 ${
                    isCurrent
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-500/30 ring-4 ring-blue-500/10'
                      : isCompleted
                      ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                      : 'bg-slate-100 text-slate-400 dark:bg-slate-800 dark:text-slate-500'
                  }`}
                >
                  {isCompleted ? <CheckCircle2 className="w-5 h-5 text-emerald-600" /> : <Icon className="w-4 h-4" />}
                </div>
                <span
                  className={`text-[10px] sm:text-xs font-semibold line-clamp-1 ${
                    isCurrent
                      ? 'text-blue-600 dark:text-blue-400 font-bold'
                      : isCompleted
                      ? 'text-slate-700 dark:text-slate-300'
                      : 'text-slate-400'
                  }`}
                >
                  {s.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Step Form Body */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-6">
        {/* STEP 1: Personal Information */}
        {currentStep === 1 && (
          <div className="space-y-5 animate-in fade-in">
            <div className="pb-3 border-b border-slate-100 dark:border-slate-800">
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                Step 1: Personal & Demographic Information
              </h2>
              <p className="text-xs text-slate-400">
                Provide applicant identity details for underwriting age verification (Rule 1).
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Full Legal Name *
                </label>
                <input
                  type="text"
                  value={applicant.fullName}
                  onChange={(e) => setApplicant({ ...applicant, fullName: e.target.value })}
                  placeholder="e.g. Alex Rivera"
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500/20"
                />
                {errors.fullName && <p className="text-[11px] text-rose-500">{errors.fullName}</p>}
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Email Address *
                </label>
                <input
                  type="email"
                  value={applicant.email}
                  onChange={(e) => setApplicant({ ...applicant, email: e.target.value })}
                  placeholder="alex.rivera@example.com"
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500/20"
                />
                {errors.email && <p className="text-[11px] text-rose-500">{errors.email}</p>}
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  value={applicant.phone}
                  onChange={(e) => setApplicant({ ...applicant, phone: e.target.value })}
                  placeholder="+1 (555) 000-0000"
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500/20"
                />
                {errors.phone && <p className="text-[11px] text-rose-500">{errors.phone}</p>}
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 flex items-center justify-between">
                  <span>Applicant Age (Years) *</span>
                  <span className="text-[10px] text-slate-400">Tested by Rule 1</span>
                </label>
                <input
                  type="number"
                  min={18}
                  max={80}
                  value={applicant.age}
                  onChange={(e) => setApplicant({ ...applicant, age: Number(e.target.value) })}
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500/20"
                />
                {errors.age && <p className="text-[11px] text-rose-500">{errors.age}</p>}
              </div>

              <div className="sm:col-span-2 space-y-1">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Residential Street Address *
                </label>
                <input
                  type="text"
                  value={applicant.address}
                  onChange={(e) => setApplicant({ ...applicant, address: e.target.value })}
                  placeholder="Street and apartment/suite"
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500/20"
                />
                {errors.address && <p className="text-[11px] text-rose-500">{errors.address}</p>}
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">City *</label>
                <input
                  type="text"
                  value={applicant.city}
                  onChange={(e) => setApplicant({ ...applicant, city: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500/20"
                />
                {errors.city && <p className="text-[11px] text-rose-500">{errors.city}</p>}
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                    State *
                  </label>
                  <input
                    type="text"
                    value={applicant.state}
                    onChange={(e) => setApplicant({ ...applicant, state: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500/20"
                  />
                  {errors.state && <p className="text-[11px] text-rose-500">{errors.state}</p>}
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Postal Code
                  </label>
                  <input
                    type="text"
                    value={applicant.postalCode}
                    onChange={(e) => setApplicant({ ...applicant, postalCode: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* STEP 2: Employment Information */}
        {currentStep === 2 && (
          <div className="space-y-5 animate-in fade-in">
            <div className="pb-3 border-b border-slate-100 dark:border-slate-800">
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                Step 2: Employment & Income Verification
              </h2>
              <p className="text-xs text-slate-400">
                Supplies parameters for Rule 2 (Income Thresholds) and Rule 3 (Employment Stability).
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Employment Type *
                </label>
                <select
                  value={employment.employmentType}
                  onChange={(e) =>
                    setEmployment({ ...employment, employmentType: e.target.value as EmploymentType })
                  }
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500/20"
                >
                  <option value="salaried">Salaried Employee</option>
                  <option value="self_employed">Self Employed Professional</option>
                  <option value="business_owner">Business Owner / Enterprise</option>
                  <option value="freelancer">Independent Contractor / Freelancer</option>
                  <option value="unemployed">Unemployed</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Employer / Enterprise Name *
                </label>
                <input
                  type="text"
                  value={employment.employerName}
                  onChange={(e) => setEmployment({ ...employment, employerName: e.target.value })}
                  placeholder="e.g. Apex Cloud Technologies"
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500/20"
                />
                {errors.employerName && (
                  <p className="text-[11px] text-rose-500">{errors.employerName}</p>
                )}
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Job Title / Designation
                </label>
                <input
                  type="text"
                  value={employment.jobTitle}
                  onChange={(e) => setEmployment({ ...employment, jobTitle: e.target.value })}
                  placeholder="e.g. Senior Architect"
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500/20"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Work Experience (Years) *
                </label>
                <input
                  type="number"
                  min={0}
                  max={45}
                  value={employment.workExperienceYears}
                  onChange={(e) =>
                    setEmployment({ ...employment, workExperienceYears: Number(e.target.value) })
                  }
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500/20"
                />
              </div>

              <div className="sm:col-span-2 space-y-1">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 flex items-center justify-between">
                  <span>Net Monthly Verifiable Income ($) *</span>
                  <span className="text-[10px] text-slate-400">Evaluated against loan threshold</span>
                </label>
                <input
                  type="number"
                  min={500}
                  max={150000}
                  step={250}
                  value={employment.monthlyIncome}
                  onChange={(e) =>
                    setEmployment({ ...employment, monthlyIncome: Number(e.target.value) })
                  }
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500/20 font-bold"
                />
                {errors.monthlyIncome && (
                  <p className="text-[11px] text-rose-500">{errors.monthlyIncome}</p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* STEP 3: Loan Details */}
        {currentStep === 3 && (
          <div className="space-y-5 animate-in fade-in">
            <div className="pb-3 border-b border-slate-100 dark:border-slate-800">
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                Step 3: Requested Loan Product & Terms
              </h2>
              <p className="text-xs text-slate-400">
                Select your product and requested financing parameters.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2 space-y-1">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Select Loan Type *
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {LOAN_PRODUCTS.map((prod) => (
                    <button
                      key={prod.id}
                      type="button"
                      onClick={() =>
                        setLoanDetails({
                          ...loanDetails,
                          loanType: prod.id,
                          preferredTenureMonths: DEFAULT_TENURES[prod.id] || 36,
                          requestedAmount: Math.min(
                            Math.max(loanDetails.requestedAmount, prod.minAmount),
                            prod.maxAmount
                          ),
                        })
                      }
                      className={`p-3 rounded-2xl border text-left transition-all ${
                        loanDetails.loanType === prod.id
                          ? 'border-blue-500 bg-blue-50/60 dark:bg-blue-950/60 shadow-xs'
                          : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
                      }`}
                    >
                      <span className="text-xs font-bold block text-slate-900 dark:text-white">
                        {prod.name}
                      </span>
                      <span className="text-[10px] text-slate-400 block mt-0.5">
                        {prod.illustrativeRate}% APR* &bull; Up to {prod.maxTenureMonths} Mo
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 flex items-center justify-between">
                  <span>Requested Loan Amount ($) *</span>
                  <span className="text-[10px] text-slate-400">
                    Max: ${selectedProduct.maxAmount.toLocaleString()}
                  </span>
                </label>
                <input
                  type="number"
                  min={selectedProduct.minAmount}
                  max={selectedProduct.maxAmount}
                  step={1000}
                  value={loanDetails.requestedAmount}
                  onChange={(e) =>
                    setLoanDetails({ ...loanDetails, requestedAmount: Number(e.target.value) })
                  }
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500/20 font-bold text-blue-600 dark:text-blue-400"
                />
                {errors.requestedAmount && (
                  <p className="text-[11px] text-rose-500">{errors.requestedAmount}</p>
                )}
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Preferred Tenure (Months) *
                </label>
                <select
                  value={loanDetails.preferredTenureMonths}
                  onChange={(e) =>
                    setLoanDetails({
                      ...loanDetails,
                      preferredTenureMonths: Number(e.target.value),
                    })
                  }
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500/20"
                >
                  <option value={12}>12 Months (1 Year)</option>
                  <option value={24}>24 Months (2 Years)</option>
                  <option value={36}>36 Months (3 Years)</option>
                  <option value={48}>48 Months (4 Years)</option>
                  <option value={60}>60 Months (5 Years)</option>
                  {loanDetails.loanType === 'home' && (
                    <>
                      <option value={120}>120 Months (10 Years)</option>
                      <option value={180}>180 Months (15 Years)</option>
                      <option value={240}>240 Months (20 Years)</option>
                      <option value={360}>360 Months (30 Years)</option>
                    </>
                  )}
                </select>
              </div>

              <div className="sm:col-span-2 space-y-1">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Specific Purpose of Loan *
                </label>
                <textarea
                  rows={2}
                  value={loanDetails.loanPurpose}
                  onChange={(e) => setLoanDetails({ ...loanDetails, loanPurpose: e.target.value })}
                  placeholder="Detail the intended utilization of funds..."
                  className="w-full px-3.5 py-2 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500/20"
                />
                {errors.loanPurpose && (
                  <p className="text-[11px] text-rose-500">{errors.loanPurpose}</p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* STEP 4: Financial Information */}
        {currentStep === 4 && (
          <div className="space-y-5 animate-in fade-in">
            <div className="pb-3 border-b border-slate-100 dark:border-slate-800">
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                Step 4: Financial Profile & Existing Debt
              </h2>
              <p className="text-xs text-slate-400">
                Inputs for Rule 4 (DTI ratio), Rule 5 (Credit Bureau rating), and Rule 6 (Affordability).
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 flex items-center justify-between">
                  <span>Existing Monthly EMI Obligations ($) *</span>
                  <span className="text-[10px] text-slate-400">Total installments</span>
                </label>
                <input
                  type="number"
                  min={0}
                  max={25000}
                  step={50}
                  value={financial.existingMonthlyEmi}
                  onChange={(e) =>
                    setFinancial({ ...financial, existingMonthlyEmi: Number(e.target.value) })
                  }
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500/20"
                />
                {errors.existingMonthlyEmi && (
                  <p className="text-[11px] text-rose-500">{errors.existingMonthlyEmi}</p>
                )}
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 flex items-center justify-between">
                  <span>Simulated Credit Score (300–850) *</span>
                  <span className="text-[10px] text-slate-400">Rule 5 Tier</span>
                </label>
                <input
                  type="number"
                  min={300}
                  max={850}
                  value={financial.creditScore}
                  onChange={(e) =>
                    setFinancial({ ...financial, creditScore: Number(e.target.value) })
                  }
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500/20 font-bold"
                />
                {errors.creditScore && (
                  <p className="text-[11px] text-rose-500">{errors.creditScore}</p>
                )}
              </div>

              <div className="sm:col-span-2 space-y-1">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Primary Banking Partner *
                </label>
                <input
                  type="text"
                  value={financial.bankName}
                  onChange={(e) => setFinancial({ ...financial, bankName: e.target.value })}
                  placeholder="e.g. Chase Premier Financial"
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500/20"
                />
                {errors.bankName && <p className="text-[11px] text-rose-500">{errors.bankName}</p>}
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 text-xs text-slate-500">
              <strong className="text-slate-700 dark:text-slate-300 font-semibold block mb-1">
                Simulated Sandbox Notice:
              </strong>
              No real credit report inquiries (hard pulls) will be initiated. All credit scores and existing EMI data operate strictly inside this local educational sandbox.
            </div>
          </div>
        )}

        {/* STEP 5: Review & Submit */}
        {currentStep === 5 && (
          <div className="space-y-6 animate-in fade-in">
            <div className="pb-3 border-b border-slate-100 dark:border-slate-800">
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                Step 5: Review Application & Pre-Flight Engine Check
              </h2>
              <p className="text-xs text-slate-400">
                Verify all application data prior to initiating the institutional rule engine evaluation.
              </p>
            </div>

            {/* Summary Review Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 space-y-1.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                  Applicant
                </span>
                <p className="font-bold text-slate-900 dark:text-white">{applicant.fullName}</p>
                <p className="text-slate-500">{applicant.email} &bull; {applicant.phone}</p>
                <p className="text-slate-500">{applicant.age} Years Old &bull; {applicant.city}, {applicant.state}</p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 space-y-1.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                  Employment & Income
                </span>
                <p className="font-bold text-slate-900 dark:text-white">{employment.employerName}</p>
                <p className="text-slate-500">{employment.jobTitle} ({employment.employmentType.replace('_', ' ')})</p>
                <p className="font-semibold text-emerald-600 dark:text-emerald-400">
                  ${employment.monthlyIncome.toLocaleString()} / mo &bull; {employment.workExperienceYears} yrs experience
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 space-y-1.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                  Loan Package
                </span>
                <p className="font-bold text-slate-900 dark:text-white">
                  ${loanDetails.requestedAmount.toLocaleString()} ({selectedProduct.name})
                </p>
                <p className="text-slate-500">{loanDetails.preferredTenureMonths} Months tenure</p>
                <p className="text-slate-500 truncate">{loanDetails.loanPurpose}</p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 space-y-1.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                  Financial Profile
                </span>
                <p className="font-bold text-slate-900 dark:text-white">
                  Credit Score: {financial.creditScore}
                </p>
                <p className="text-slate-500">Existing Monthly EMI: ${financial.existingMonthlyEmi.toLocaleString()}</p>
                <p className="text-slate-500">Bank: {financial.bankName}</p>
              </div>
            </div>

            {/* Compliance Confirmation */}
            <div className="p-4 rounded-2xl bg-blue-50/70 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900/60 flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5 shrink-0" />
              <p className="text-xs text-blue-950 dark:text-blue-200 leading-relaxed">
                By submitting this demo application, you authorize the LoanHub Rule-Based Underwriting Engine to calculate eligibility scores, DTI, and fixed obligation ratios in accordance with platform demo underwriting rules.
              </p>
            </div>
          </div>
        )}

        {/* Wizard Navigation Footer */}
        <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <button
            type="button"
            onClick={handlePrev}
            disabled={currentStep === 1}
            className={`px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors ${
              currentStep === 1
                ? 'opacity-40 cursor-not-allowed text-slate-400'
                : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Previous
          </button>

          {currentStep < 5 ? (
            <button
              type="button"
              onClick={handleNext}
              className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm flex items-center gap-1.5 shadow-xs transition-colors"
            >
              Continue
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleSubmitApplication}
              className="px-7 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold text-xs sm:text-sm shadow-md shadow-emerald-500/20 flex items-center gap-2 transition-all"
            >
              <Cpu className="w-4 h-4" />
              Submit & Run Rule Engine
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
