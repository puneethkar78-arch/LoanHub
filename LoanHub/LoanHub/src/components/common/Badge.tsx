import React from 'react';
import { ApplicationStatus, EligibilityOutcome, RuleStatus } from '../../types';

interface BadgeProps {
  status: ApplicationStatus | EligibilityOutcome | RuleStatus | string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({ status, size = 'md', className = '' }) => {
  let colorStyles = 'bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700';

  switch (status) {
    case 'Likely Eligible':
    case 'Eligible (Demo)':
    case 'PASS':
      colorStyles = 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800';
      break;
    case 'Needs Review':
    case 'Under Review':
    case 'WARN':
      colorStyles = 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800';
      break;
    case 'Not Eligible':
    case 'FAIL':
      colorStyles = 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800';
      break;
    case 'Submitted':
      colorStyles = 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/60 dark:text-blue-300 dark:border-blue-800';
      break;
  }

  const sizeStyles = {
    sm: 'text-xs px-2 py-0.5 rounded-md font-medium',
    md: 'text-xs px-2.5 py-1 rounded-full font-semibold',
    lg: 'text-sm px-3.5 py-1.5 rounded-full font-semibold',
  }[size];

  return (
    <span className={`inline-flex items-center gap-1.5 border tracking-wide shadow-xs ${sizeStyles} ${colorStyles} ${className}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${
        status === 'Likely Eligible' || status === 'Eligible (Demo)' || status === 'PASS'
          ? 'bg-emerald-500'
          : status === 'Needs Review' || status === 'Under Review' || status === 'WARN'
          ? 'bg-amber-500'
          : status === 'Not Eligible' || status === 'FAIL'
          ? 'bg-rose-500'
          : 'bg-blue-500'
      }`} />
      {status}
    </span>
  );
};
