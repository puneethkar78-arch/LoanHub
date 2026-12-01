import React, { useState } from 'react';
import { Info, X, ShieldCheck } from 'lucide-react';

export const DemoNotice: React.FC = () => {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div className="bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 dark:from-slate-900 dark:via-blue-950/40 dark:to-indigo-950/40 border-b border-blue-200/60 dark:border-blue-900/50 px-4 py-2 text-xs text-slate-700 dark:text-slate-300">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="p-1 rounded-md bg-blue-100 text-blue-700 dark:bg-blue-900/80 dark:text-blue-300 shrink-0">
            <ShieldCheck className="w-3.5 h-3.5" />
          </span>
          <p className="leading-tight">
            <strong className="font-semibold text-blue-900 dark:text-blue-200">Educational Fintech Sandbox:</strong>{' '}
            All interest rates, loan terms, and eligibility scores are simulated via a deterministic rule-based expert system. No real funds or credit bureau inquiries are executed.
          </p>
        </div>
        <button
          onClick={() => setDismissed(true)}
          className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1 shrink-0"
          title="Dismiss advisory banner"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
