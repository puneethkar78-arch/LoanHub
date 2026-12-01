import React, { useState } from 'react';
import {
  ArrowRight,
  ShieldCheck,
  Zap,
  Cpu,
  Calculator,
  ChevronDown,
  CheckCircle2,
  DollarSign,
  TrendingUp,
  FileText,
  Lock,
  PieChart,
  Users,
  Compass,
} from 'lucide-react';
import { LOAN_PRODUCTS } from '../../data/loanProducts';
import { LoanType } from '../../types';

interface LandingPageProps {
  onNavigate: (view: string, preselectLoanType?: LoanType) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onNavigate }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      q: 'How does the Rule-Based Expert System assess loan eligibility?',
      a: 'Unlike opaque "black-box" machine learning models, our platform operates on an explicit, transparent rule engine. It tests deterministic IF-THEN rules covering statutory age boundaries, debt-to-income (DTI) ceilings, minimum income requirements for specific loan categories, credit score tiers, and monthly fixed obligation affordability (FOIR). Every rule gives a clear PASS, WARN, or FAIL status with reasons and corrective recommendations.',
    },
    {
      q: 'Are the interest rates and approval decisions real?',
      a: 'No. LoanHub is a professional educational and simulation platform designed for fintech product demonstrations and rule engine research. All interest rates, loan terms, and approvals are simulated demo figures. No actual money is lent or collected, and no real credit bureau pulls are performed.',
    },
    {
      q: 'Can I test how changing my monthly EMI or income impacts my score?',
      a: 'Yes! The interactive "Eligibility Checker" provides real-time sliders where you can instantly adjust requested amounts, income, tenure, and existing commitments to see how the rule engine re-evaluates rules and calculates your composite score out of 100.',
    },
    {
      q: 'What loan products are available on LoanHub?',
      a: 'LoanHub features 6 structured loan types: Personal Loans, Education Loans, Home Loans (Mortgages), Vehicle Loans, Business Commercial Facilities, and Rapid Emergency Micro-loans, each with tailored eligibility conditions and document schedules.',
    },
    {
      q: 'Can an administrator or credit analyst override recommendations?',
      a: 'Yes. Our platform includes a simulated Admin Underwriting Console where authorized personnel can review application audit trails, inspect individual rule outcomes, update demo application statuses (Approve, Review, Reject), and attach underwriting audit notes.',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden pt-12 pb-20 lg:pt-20 lg:pb-28 border-b border-slate-200/60 dark:border-slate-800/80">
        {/* Ambient background glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-tr from-blue-400/20 via-indigo-400/20 to-purple-400/10 blur-3xl -z-10 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Column: Headlines & CTAs */}
            <div className="lg:col-span-7 text-center lg:text-left space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r from-blue-100 to-indigo-100 dark:from-blue-950 dark:to-indigo-950 border border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 text-xs font-semibold shadow-xs">
                <Cpu className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 animate-pulse" />
                <span>Next-Gen Rule-Based Underwriting Engine</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.12]">
                Smarter Loans.{' '}
                <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 dark:from-blue-400 dark:via-indigo-300 dark:to-purple-400 bg-clip-text text-transparent">
                  Simpler Decisions.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Experience transparent digital lending engineered for modern finance. Explore tailored loan products, calculate exact EMIs, and evaluate borrowing eligibility in real-time with our explainable expert system.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-2">
                <button
                  onClick={() => onNavigate('apply')}
                  className="w-full sm:w-auto px-7 py-3.5 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold text-sm shadow-lg shadow-blue-500/25 flex items-center justify-center gap-2 group transition-all"
                >
                  Get Started
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>

                <button
                  onClick={() => onNavigate('eligibility')}
                  className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700/80 font-semibold text-sm border border-slate-200 dark:border-slate-700 shadow-xs flex items-center justify-center gap-2 transition-all"
                >
                  <Cpu className="w-4 h-4 text-indigo-500" />
                  Check Eligibility
                </button>

                <button
                  onClick={() => onNavigate('calculator')}
                  className="w-full sm:w-auto px-5 py-3.5 rounded-2xl text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white font-medium text-sm flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Calculator className="w-4 h-4 text-slate-400" />
                  EMI Calculator
                </button>
              </div>

              {/* Trust Indicators */}
              <div className="pt-6 border-t border-slate-200/80 dark:border-slate-800 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-slate-500 dark:text-slate-400">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-500" />
                  <span>100% Deterministic Rules</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Lock className="w-4 h-4 text-blue-500" />
                  <span>No Real PII Stored</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Zap className="w-4 h-4 text-amber-500" />
                  <span>Instant Results</span>
                </div>
              </div>
            </div>

            {/* Right Column: Hero Visual Card (Rule Engine Simulator Teaser) */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md rounded-3xl p-6 bg-white dark:bg-slate-900 shadow-2xl border border-slate-200/80 dark:border-slate-800">
                <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-2.5">
                    <span className="w-3 h-3 rounded-full bg-emerald-500 animate-ping" />
                    <span className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                      Live Rule Engine
                    </span>
                  </div>
                  <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 font-bold">
                    Score: 94 / 100
                  </span>
                </div>

                <div className="py-5 space-y-4">
                  {/* Sample rule conditions preview */}
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                      <span className="text-xs font-medium text-slate-700 dark:text-slate-200">
                        Rule 1: Age Bound (21–60)
                      </span>
                    </div>
                    <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                      PASS (32 yrs)
                    </span>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                      <span className="text-xs font-medium text-slate-700 dark:text-slate-200">
                        Rule 4: DTI &lt; 50%
                      </span>
                    </div>
                    <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                      PASS (6.5%)
                    </span>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                      <span className="text-xs font-medium text-slate-700 dark:text-slate-200">
                        Rule 5: Credit Score (700+)
                      </span>
                    </div>
                    <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                      PASS (765 Tier)
                    </span>
                  </div>

                  <div className="p-3 rounded-xl bg-blue-50/70 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900/60 text-xs text-blue-900 dark:text-blue-200">
                    <div className="flex justify-between items-center mb-1 font-semibold">
                      <span>Affordability Projection (FOIR):</span>
                      <span>15.2% (Healthy)</span>
                    </div>
                    <p className="text-[11px] text-blue-700 dark:text-blue-300">
                      Combined debt commitments remain well within institutional tolerance parameters.
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => onNavigate('eligibility')}
                  className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:hover:bg-white text-white dark:text-slate-900 text-xs font-bold transition-all text-center flex items-center justify-center gap-1.5"
                >
                  Test Your Scenario Now
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. STATS BANNER */}
      <section className="bg-white dark:bg-slate-900/60 py-10 border-b border-slate-200/60 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            <div className="p-4">
              <p className="text-3xl sm:text-4xl font-extrabold text-blue-600 dark:text-blue-400">6</p>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mt-1">
                Loan Products
              </p>
            </div>
            <div className="p-4">
              <p className="text-3xl sm:text-4xl font-extrabold text-indigo-600 dark:text-indigo-400">
                100%
              </p>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mt-1">
                Transparent Logic
              </p>
            </div>
            <div className="p-4">
              <p className="text-3xl sm:text-4xl font-extrabold text-purple-600 dark:text-purple-400">
                &lt; 60s
              </p>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mt-1">
                Decision Latency
              </p>
            </div>
            <div className="p-4">
              <p className="text-3xl sm:text-4xl font-extrabold text-emerald-600 dark:text-emerald-400">
                7 Rules
              </p>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mt-1">
                Underwriting Hierarchy
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. LOAN PRODUCT SHOWCASE */}
      <section className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400">
            Product Portfolio
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
            Comprehensive Financing for Every Requirement
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base">
            Select from personal, home, education, business, vehicle, or rapid emergency credit products with illustrative market rates.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {LOAN_PRODUCTS.map((prod) => (
            <div
              key={prod.id}
              className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-6 flex flex-col justify-between hover:shadow-xl hover:border-blue-300 dark:hover:border-blue-700 transition-all group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className={`text-xs px-3 py-1 rounded-full font-bold ${prod.colorScheme.badge}`}>
                    {prod.name}
                  </span>
                  <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    From {prod.illustrativeRate}% APR*
                  </span>
                </div>

                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                  {prod.name}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-4">
                  {prod.tagline}
                </p>

                <div className="grid grid-cols-2 gap-2 py-3 px-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 mb-5 text-xs">
                  <div>
                    <span className="block text-[10px] text-slate-400 uppercase font-medium">
                      Amount Limit
                    </span>
                    <span className="font-bold text-slate-800 dark:text-slate-200">
                      ${prod.minAmount.toLocaleString()} – ${prod.maxAmount.toLocaleString()}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[10px] text-slate-400 uppercase font-medium">
                      Max Tenure
                    </span>
                    <span className="font-bold text-slate-800 dark:text-slate-200">
                      Up to {prod.maxTenureMonths} Mo
                    </span>
                  </div>
                </div>

                <div className="space-y-2 mb-6">
                  {prod.features.slice(0, 2).map((feat, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 mt-0.5 shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2">
                <button
                  onClick={() => onNavigate('apply', prod.id)}
                  className="flex-1 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs transition-colors text-center"
                >
                  Apply Now
                </button>
                <button
                  onClick={() => onNavigate('eligibility', prod.id)}
                  className="py-2.5 px-3 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-semibold text-xs transition-colors"
                  title="Check Eligibility for this loan"
                >
                  Check
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <button
            onClick={() => onNavigate('products')}
            className="inline-flex items-center gap-2 text-sm font-bold text-blue-600 dark:text-blue-400 hover:underline"
          >
            View Full Loan Catalogue & Details
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* 4. HOW IT WORKS */}
      <section className="bg-slate-100/60 dark:bg-slate-900/40 py-16 sm:py-24 border-y border-slate-200/60 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
              Streamlined Flow
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">
              How LoanHub Works
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-sm">
              Four intuitive steps from loan exploration to instant rule-based evaluation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: '01',
                title: 'Select Loan & Calculate EMI',
                desc: 'Browse product catalogues and customize loan tenure, interest, and monthly installments with real-time math.',
                icon: Calculator,
              },
              {
                step: '02',
                title: 'Run Rule Engine Audit',
                desc: 'Enter age, income, employment, and existing obligations to evaluate 7 institutional underwriting rules.',
                icon: Cpu,
              },
              {
                step: '03',
                title: 'Review Audit & Recommendations',
                desc: 'Inspect exact pass/fail reasons, your DTI, FOIR, and actionable tips to optimize borrowing capacity.',
                icon: PieChart,
              },
              {
                step: '04',
                title: 'Track Demo Application',
                desc: 'Receive a unique reference ID, track status transitions, and explore staff underwriting workflows.',
                icon: Compass,
              },
            ].map((step, idx) => {
              const Icon = step.icon;
              return (
                <div
                  key={idx}
                  className="relative p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs"
                >
                  <div className="text-4xl font-extrabold text-slate-200 dark:text-slate-800 mb-3">
                    {step.step}
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">
                    {step.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. FAQS */}
      <section className="py-16 sm:py-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-purple-600 dark:text-purple-400">
            Got Questions?
          </span>
          <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm">
            Everything you need to know about our rule engine and digital lending platform.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden"
            >
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="w-full p-5 text-left flex items-center justify-between gap-4 font-semibold text-slate-900 dark:text-white text-sm sm:text-base hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
              >
                <span>{faq.q}</span>
                <ChevronDown
                  className={`w-4 h-4 text-slate-400 transition-transform ${
                    openFaq === i ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openFaq === i && (
                <div className="px-5 pb-5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-slate-800 pt-3">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 6. FOOTER */}
      <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 pt-12 pb-8 text-xs text-slate-500 dark:text-slate-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-slate-200 dark:border-slate-800">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-600 to-indigo-600 text-white font-bold flex items-center justify-center">
                  LH
                </div>
                <span className="font-bold text-base text-slate-900 dark:text-white">
                  LoanHub
                </span>
              </div>
              <p className="text-xs leading-relaxed">
                Professional digital lending simulator and rule-based expert system for transparent credit scoring and educational loan underwriting.
              </p>
            </div>

            <div>
              <h4 className="font-bold text-slate-900 dark:text-white mb-3 uppercase tracking-wider text-[11px]">
                Product Suite
              </h4>
              <ul className="space-y-2">
                <li>
                  <button onClick={() => onNavigate('products')} className="hover:underline">
                    Loan Catalogue
                  </button>
                </li>
                <li>
                  <button onClick={() => onNavigate('eligibility')} className="hover:underline">
                    Expert Rule Checker
                  </button>
                </li>
                <li>
                  <button onClick={() => onNavigate('calculator')} className="hover:underline">
                    EMI Repayment Calculator
                  </button>
                </li>
                <li>
                  <button onClick={() => onNavigate('apply')} className="hover:underline">
                    Apply for Demo Loan
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-slate-900 dark:text-white mb-3 uppercase tracking-wider text-[11px]">
                Management & Tools
              </h4>
              <ul className="space-y-2">
                <li>
                  <button onClick={() => onNavigate('dashboard')} className="hover:underline">
                    User Dashboard
                  </button>
                </li>
                <li>
                  <button onClick={() => onNavigate('applications')} className="hover:underline">
                    Track Applications
                  </button>
                </li>
                <li>
                  <button onClick={() => onNavigate('analytics')} className="hover:underline">
                    Financial Analytics
                  </button>
                </li>
                <li>
                  <button onClick={() => onNavigate('admin')} className="hover:underline">
                    Admin Underwriter View
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-slate-900 dark:text-white mb-3 uppercase tracking-wider text-[11px]">
                Regulatory & Demo Notice
              </h4>
              <p className="text-[11px] leading-relaxed text-slate-400">
                LoanHub is an educational demonstration. All loans, decisions, calculations, and rates are non-binding simulations. No real banking contracts are formed.
              </p>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px]">
            <p>&copy; {new Date().getFullYear()} LoanHub Fintech Platform. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <span>Privacy Policy</span>
              <span>Terms of Service</span>
              <span>Simulation Disclosures</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
