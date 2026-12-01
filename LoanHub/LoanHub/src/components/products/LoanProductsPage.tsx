import React, { useState } from 'react';
import {
  Search,
  Filter,
  CheckCircle2,
  FileText,
  AlertCircle,
  ArrowRight,
  Shield,
  Clock,
  DollarSign,
  Info,
  X,
  Sparkles,
} from 'lucide-react';
import { LOAN_PRODUCTS } from '../../data/loanProducts';
import { LoanProduct, LoanType } from '../../types';

interface LoanProductsPageProps {
  onNavigate: (view: string, preselectLoanType?: LoanType) => void;
  selectedCategory?: string;
}

export const LoanProductsPage: React.FC<LoanProductsPageProps> = ({
  onNavigate,
  selectedCategory = 'all',
}) => {
  const [activeCategory, setActiveCategory] = useState<string>(selectedCategory);
  const [searchQuery, setSearchQuery] = useState('');
  const [maxAmountFilter, setMaxAmountFilter] = useState<number>(750000);
  const [inspectingProduct, setInspectingProduct] = useState<LoanProduct | null>(null);

  const categories = [
    { id: 'all', label: 'All Products' },
    { id: 'personal', label: 'Personal' },
    { id: 'home', label: 'Home Mortgage' },
    { id: 'vehicle', label: 'Vehicle' },
    { id: 'business', label: 'Business' },
    { id: 'education', label: 'Education' },
    { id: 'emergency', label: 'Emergency' },
  ];

  const filteredProducts = LOAN_PRODUCTS.filter((prod) => {
    const matchesCategory = activeCategory === 'all' || prod.id === activeCategory;
    const matchesSearch =
      prod.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prod.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prod.features.some((f) => f.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesAmount = prod.minAmount <= maxAmountFilter;

    return matchesCategory && matchesSearch && matchesAmount;
  });

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-12">
      {/* Header Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-blue-700 via-indigo-700 to-purple-800 text-white p-6 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-2xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            Curated Loan Products
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Transparent Borrowing for Every Milestone
          </h1>
          <p className="text-xs sm:text-sm text-blue-100 leading-relaxed">
            Compare borrowing limits, illustrative interest rates, tenure horizons, and documentation requirements. Filter by your target budget and test instant rule-based eligibility.
          </p>
        </div>
      </div>

      {/* Filter and Search Controls */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-4 sm:p-6 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
          {/* Category Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full lg:w-auto pb-2 lg:pb-0 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                  activeCategory === cat.id
                    ? 'bg-blue-600 text-white shadow-xs shadow-blue-500/20'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products or features..."
              className="w-full pl-9 pr-4 py-2 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-slate-800 dark:text-slate-200"
            />
          </div>
        </div>

        {/* Max Amount Slider Filter */}
        <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
            <Filter className="w-3.5 h-3.5 text-blue-500" />
            <span className="font-semibold">Filter by target funding amount:</span>
            <span className="font-bold text-blue-600 dark:text-blue-400">
              Up to ${maxAmountFilter.toLocaleString()}
            </span>
          </div>
          <div className="w-full sm:w-64 flex items-center gap-3">
            <span className="text-[10px] text-slate-400">$1k</span>
            <input
              type="range"
              min={1000}
              max={750000}
              step={5000}
              value={maxAmountFilter}
              onChange={(e) => setMaxAmountFilter(Number(e.target.value))}
              className="w-full accent-blue-600 cursor-pointer h-1.5 bg-slate-200 dark:bg-slate-700 rounded-lg"
            />
            <span className="text-[10px] text-slate-400">$750k</span>
          </div>
        </div>
      </div>

      {/* Product Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProducts.map((prod) => (
          <div
            key={prod.id}
            className={`rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-6 flex flex-col justify-between hover:shadow-xl transition-all relative ${
              prod.popular ? 'ring-2 ring-blue-500/30' : ''
            }`}
          >
            {prod.popular && (
              <span className="absolute -top-3 right-6 text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-xs">
                Most Popular
              </span>
            )}

            <div>
              {/* Product Header */}
              <div className="flex items-center justify-between mb-3">
                <span className={`text-xs px-2.5 py-1 rounded-full font-bold ${prod.colorScheme.badge}`}>
                  {prod.name}
                </span>
                <span className="text-xs font-bold text-slate-900 dark:text-white">
                  {prod.illustrativeRate}%{' '}
                  <span className="text-[10px] font-normal text-slate-400">APR*</span>
                </span>
              </div>

              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1.5">
                {prod.name}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-4">
                {prod.tagline}
              </p>

              {/* Specs Grid */}
              <div className="grid grid-cols-2 gap-2 p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 mb-4 text-xs">
                <div>
                  <span className="block text-[10px] uppercase font-semibold text-slate-400">
                    Loan Amount
                  </span>
                  <span className="font-bold text-slate-800 dark:text-slate-100">
                    ${prod.minAmount.toLocaleString()} – ${prod.maxAmount.toLocaleString()}
                  </span>
                </div>
                <div>
                  <span className="block text-[10px] uppercase font-semibold text-slate-400">
                    Tenure
                  </span>
                  <span className="font-bold text-slate-800 dark:text-slate-100">
                    {prod.minTenureMonths} – {prod.maxTenureMonths} Mo
                  </span>
                </div>
                <div className="col-span-2 pt-1 border-t border-slate-200/60 dark:border-slate-700/60">
                  <span className="text-[10px] uppercase font-semibold text-slate-400 mr-1.5">
                    Min. Qualifying Income:
                  </span>
                  <span className="font-bold text-emerald-600 dark:text-emerald-400">
                    ${prod.minIncome.toLocaleString()} / mo
                  </span>
                </div>
              </div>

              {/* Highlights */}
              <div className="space-y-2 mb-6">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                  Key Benefits
                </span>
                {prod.features.slice(0, 3).map((f, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-300">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 mt-0.5 shrink-0" />
                    <span>{f}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-2">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => onNavigate('apply', prod.id)}
                  className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold text-xs shadow-xs transition-all text-center flex items-center justify-center gap-1.5"
                >
                  Apply Now
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => onNavigate('eligibility', prod.id)}
                  className="py-2.5 px-3 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-semibold text-xs transition-colors"
                >
                  Check Score
                </button>
              </div>

              <button
                onClick={() => setInspectingProduct(prod)}
                className="w-full py-1.5 text-center text-[11px] text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 font-medium flex items-center justify-center gap-1"
              >
                <Info className="w-3 h-3" />
                View Full Requirements & Documents
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-12 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-8">
          <AlertCircle className="w-10 h-10 text-slate-400 mx-auto mb-3" />
          <h3 className="text-base font-bold text-slate-800 dark:text-white">
            No loan products match your filter
          </h3>
          <p className="text-xs text-slate-500 mt-1 mb-4">
            Try adjusting your search keywords or increasing the maximum loan amount ceiling.
          </p>
          <button
            onClick={() => {
              setActiveCategory('all');
              setSearchQuery('');
              setMaxAmountFilter(750000);
            }}
            className="px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-semibold"
          >
            Reset Filters
          </button>
        </div>
      )}

      {/* Illustrative Disclaimer Note */}
      <div className="p-4 rounded-2xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
        <strong>*Illustrative Demo Notice:</strong> Interest rates ({' '}
        {LOAN_PRODUCTS.map((p) => `${p.illustrativeRate}%`).join(', ')} ) and loan terms are simulated parameters for educational and rule engine testing purposes. They do not constitute actual credit offerings from a registered commercial bank.
      </div>

      {/* Full Product Details Modal */}
      {inspectingProduct && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs transition-opacity"
            onClick={() => setInspectingProduct(null)}
          />

          <div className="relative bg-white dark:bg-slate-900 rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 dark:border-slate-800 z-10 animate-in fade-in zoom-in-95">
            <div className="flex items-start justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
              <div>
                <span className={`text-xs px-2.5 py-1 rounded-full font-bold ${inspectingProduct.colorScheme.badge}`}>
                  {inspectingProduct.name}
                </span>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-2">
                  {inspectingProduct.name} Specifications
                </h3>
                <p className="text-xs text-slate-500">{inspectingProduct.tagline}</p>
              </div>
              <button
                onClick={() => setInspectingProduct(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="py-5 space-y-6 max-h-[60vh] overflow-y-auto pr-1">
              {/* Financial terms */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                  Borrowing Terms
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800">
                    <span className="block text-[10px] text-slate-400">Min Amount</span>
                    <span className="font-bold text-slate-800 dark:text-slate-200">
                      ${inspectingProduct.minAmount.toLocaleString()}
                    </span>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800">
                    <span className="block text-[10px] text-slate-400">Max Amount</span>
                    <span className="font-bold text-slate-800 dark:text-slate-200">
                      ${inspectingProduct.maxAmount.toLocaleString()}
                    </span>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800">
                    <span className="block text-[10px] text-slate-400">Illustrative APR</span>
                    <span className="font-bold text-blue-600 dark:text-blue-400">
                      {inspectingProduct.illustrativeRate}%
                    </span>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800">
                    <span className="block text-[10px] text-slate-400">Max Tenure</span>
                    <span className="font-bold text-slate-800 dark:text-slate-200">
                      {inspectingProduct.maxTenureMonths} Months
                    </span>
                  </div>
                </div>
              </div>

              {/* Eligibility Requirements */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
                  <Shield className="w-3.5 h-3.5 text-blue-500" />
                  Eligibility Criteria (Rule Engine Inputs)
                </h4>
                <ul className="space-y-2">
                  {inspectingProduct.eligibilityRequirements.map((req, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 mt-0.5 shrink-0" />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Required Documents */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5 text-indigo-500" />
                  Required Documentation Schedule
                </h4>
                <div className="p-3 rounded-2xl bg-indigo-50/50 dark:bg-indigo-950/30 border border-indigo-100 dark:border-indigo-900/50 space-y-1.5">
                  {inspectingProduct.requiredDocuments.map((doc, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-indigo-900 dark:text-indigo-200">
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 shrink-0" />
                      <span>{doc}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer Buttons */}
            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-end gap-3">
              <button
                onClick={() => setInspectingProduct(null)}
                className="px-4 py-2 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl"
              >
                Close
              </button>
              <button
                onClick={() => {
                  const id = inspectingProduct.id;
                  setInspectingProduct(null);
                  onNavigate('eligibility', id);
                }}
                className="px-4 py-2 text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-xl hover:bg-slate-200"
              >
                Check Eligibility
              </button>
              <button
                onClick={() => {
                  const id = inspectingProduct.id;
                  setInspectingProduct(null);
                  onNavigate('apply', id);
                }}
                className="px-5 py-2 text-xs font-bold bg-blue-600 hover:bg-blue-700 text-white rounded-xl shadow-xs"
              >
                Proceed to Apply
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
