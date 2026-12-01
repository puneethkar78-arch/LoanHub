import {
  EligibilityInput,
  EligibilityResult,
  EligibilityOutcome,
  RuleEvaluation,
  EMICalculationResult,
  LoanType,
} from '../types';

export const MIN_INCOME_BY_LOAN_TYPE: Record<LoanType, number> = {
  personal: 2500,
  education: 1800,
  home: 4500,
  vehicle: 2500,
  business: 5000,
  emergency: 1500,
};

export const DEFAULT_INTEREST_RATES: Record<LoanType, number> = {
  personal: 10.5,
  education: 7.25,
  home: 6.85,
  vehicle: 8.5,
  business: 11.75,
  emergency: 12.0,
};

export const DEFAULT_TENURES: Record<LoanType, number> = {
  personal: 36,
  education: 60,
  home: 240,
  vehicle: 60,
  business: 48,
  emergency: 12,
};

/**
 * Standard Banking EMI Calculation Formula:
 * EMI = P * R * (1+R)^N / ((1+R)^N - 1)
 * P = Principal loan amount
 * R = Monthly interest rate (AnnualRate / 12 / 100)
 * N = Number of monthly instalments
 */
export function calculateEMI(
  principal: number,
  annualRate: number,
  tenureMonths: number
): EMICalculationResult {
  const p = Math.max(0, principal);
  const n = Math.max(1, Math.round(tenureMonths));
  const r = annualRate > 0 ? annualRate / 12 / 100 : 0;

  let monthlyEmi = 0;
  if (r === 0 || p === 0) {
    monthlyEmi = Math.round((p / n) * 100) / 100;
  } else {
    const factor = Math.pow(1 + r, n);
    monthlyEmi = Math.round((p * r * factor) / (factor - 1) * 100) / 100;
  }

  const totalRepayment = Math.round(monthlyEmi * n * 100) / 100;
  const totalInterest = Math.max(0, Math.round((totalRepayment - p) * 100) / 100);
  const interestToPrincipalRatio = p > 0 ? Math.round((totalInterest / p) * 100) / 100 : 0;

  // Generate monthly amortization schedule (sample breakdown for first 12 months & periodic intervals)
  const monthlyAmortization: Array<{
    month: number;
    principalPaid: number;
    interestPaid: number;
    remainingBalance: number;
  }> = [];

  let balance = p;
  for (let m = 1; m <= n; m++) {
    const interestForMonth = Math.round(balance * r * 100) / 100;
    const principalForMonth = Math.round(Math.min(balance, monthlyEmi - interestForMonth) * 100) / 100;
    balance = Math.max(0, Math.round((balance - principalForMonth) * 100) / 100);

    if (m <= 12 || m % 12 === 0 || m === n) {
      monthlyAmortization.push({
        month: m,
        principalPaid: principalForMonth,
        interestPaid: interestForMonth,
        remainingBalance: balance,
      });
    }
  }

  return {
    monthlyEmi,
    principalAmount: p,
    annualInterestRate: annualRate,
    tenureMonths: n,
    totalInterest,
    totalRepayment,
    interestToPrincipalRatio,
    monthlyAmortization,
  };
}

/**
 * Transparent Rule-Based Expert System for Loan Eligibility Assessment
 */
export function evaluateLoanEligibility(input: EligibilityInput): EligibilityResult {
  const rulesEvaluated: RuleEvaluation[] = [];

  const annualRate = input.annualInterestRate ?? DEFAULT_INTEREST_RATES[input.loanType] ?? 9.5;
  const tenureMonths = input.loanTenureMonths ?? DEFAULT_TENURES[input.loanType] ?? 36;
  const minRequiredIncome = MIN_INCOME_BY_LOAN_TYPE[input.loanType] ?? 2500;

  // 1. Calculate EMI & Ratios
  const emiCalc = calculateEMI(input.requestedLoanAmount, annualRate, tenureMonths);
  const existingEmi = Math.max(0, input.existingMonthlyEmi);
  const income = Math.max(1, input.monthlyIncome);

  // Debt-to-Income (DTI) = (Existing Monthly EMI / Monthly Income) * 100
  const dti = Math.round((existingEmi / income) * 1000) / 10;

  // Fixed Obligation to Income Ratio (FOIR) = ((Estimated EMI + Existing EMI) / Monthly Income) * 100
  const totalMonthlyCommitment = emiCalc.monthlyEmi + existingEmi;
  const foir = Math.round((totalMonthlyCommitment / income) * 1000) / 10;

  // -------------------------------------------------------------
  // RULE 1 – AGE ELIGIBILITY
  // IF age is below 21 OR above 60 THEN mark age eligibility as failed
  // -------------------------------------------------------------
  if (input.age < 21) {
    rulesEvaluated.push({
      id: 'rule-age',
      ruleCode: 'RULE-1',
      name: 'Age Criterion',
      category: 'Age',
      status: 'FAIL',
      scoreAwarded: 0,
      maxScore: 15,
      reason: `Applicant age (${input.age} years) is below the minimum mandatory threshold of 21 years.`,
      recommendation: 'Applicants must be at least 21 years of age or apply with an eligible adult co-applicant/guarantor.',
      details: { age: input.age, minAge: 21, maxAge: 60 },
    });
  } else if (input.age > 60) {
    rulesEvaluated.push({
      id: 'rule-age',
      ruleCode: 'RULE-1',
      name: 'Age Criterion',
      category: 'Age',
      status: 'FAIL',
      scoreAwarded: 0,
      maxScore: 15,
      reason: `Applicant age (${input.age} years) exceeds the maximum lending age threshold of 60 years.`,
      recommendation: 'Consider loans specifically structured for senior citizens or reduce the tenure with a younger co-applicant.',
      details: { age: input.age, minAge: 21, maxAge: 60 },
    });
  } else if (input.age <= 24) {
    rulesEvaluated.push({
      id: 'rule-age',
      ruleCode: 'RULE-1',
      name: 'Age Criterion',
      category: 'Age',
      status: 'WARN',
      scoreAwarded: 11,
      maxScore: 15,
      reason: `Applicant age (${input.age} years) is in the early-career cohort (21–24 years), requiring verification of employment continuity.`,
      recommendation: 'Maintain continuous employment history or provide a verifiable guarantor.',
      details: { age: input.age, minAge: 21, maxAge: 60 },
    });
  } else {
    rulesEvaluated.push({
      id: 'rule-age',
      ruleCode: 'RULE-1',
      name: 'Age Criterion',
      category: 'Age',
      status: 'PASS',
      scoreAwarded: 15,
      maxScore: 15,
      reason: `Applicant age (${input.age} years) is within the optimal working age bracket (25–60 years).`,
      details: { age: input.age, minAge: 21, maxAge: 60 },
    });
  }

  // -------------------------------------------------------------
  // RULE 2 – INCOME ELIGIBILITY
  // IF monthly income is below the minimum income requirement for the selected loan
  // THEN mark income eligibility as failed.
  // -------------------------------------------------------------
  if (input.monthlyIncome < minRequiredIncome) {
    rulesEvaluated.push({
      id: 'rule-income',
      ruleCode: 'RULE-2',
      name: 'Income Criterion',
      category: 'Income',
      status: 'FAIL',
      scoreAwarded: 0,
      maxScore: 20,
      reason: `Monthly income ($${input.monthlyIncome.toLocaleString()}) is below the minimum requirement of $${minRequiredIncome.toLocaleString()} for ${input.loanType.toUpperCase()} loans.`,
      recommendation: `Increase qualifying income by adding a co-borrower's income or exploring an Emergency/Personal loan with lower income bars.`,
      details: { monthlyIncome: input.monthlyIncome, requiredIncome: minRequiredIncome, loanType: input.loanType },
    });
  } else if (input.monthlyIncome < minRequiredIncome * 1.25) {
    rulesEvaluated.push({
      id: 'rule-income',
      ruleCode: 'RULE-2',
      name: 'Income Criterion',
      category: 'Income',
      status: 'WARN',
      scoreAwarded: 13,
      maxScore: 20,
      reason: `Monthly income ($${input.monthlyIncome.toLocaleString()}) meets the minimum threshold ($${minRequiredIncome.toLocaleString()}) but has low reserve margin (<25% buffer).`,
      recommendation: 'Adding secondary verifiable income (rent, freelancing) will strengthen debt servicing buffer.',
      details: { monthlyIncome: input.monthlyIncome, requiredIncome: minRequiredIncome },
    });
  } else {
    rulesEvaluated.push({
      id: 'rule-income',
      ruleCode: 'RULE-2',
      name: 'Income Criterion',
      category: 'Income',
      status: 'PASS',
      scoreAwarded: 20,
      maxScore: 20,
      reason: `Monthly income ($${input.monthlyIncome.toLocaleString()}) comfortably satisfies the minimum benchmark of $${minRequiredIncome.toLocaleString()}.`,
      details: { monthlyIncome: input.monthlyIncome, requiredIncome: minRequiredIncome },
    });
  }

  // -------------------------------------------------------------
  // RULE 3 – EMPLOYMENT ELIGIBILITY & EXPERIENCE
  // IF employment type is unemployed THEN mark employment eligibility as failed.
  // -------------------------------------------------------------
  if (input.employmentType === 'unemployed') {
    rulesEvaluated.push({
      id: 'rule-employment',
      ruleCode: 'RULE-3',
      name: 'Employment Status & Stability',
      category: 'Employment',
      status: 'FAIL',
      scoreAwarded: 0,
      maxScore: 15,
      reason: 'Applicant is currently unemployed. Digital lending requires verifiable, steady cash flow.',
      recommendation: 'Re-apply upon securing salaried or documented self-employed engagement.',
      details: { employmentType: input.employmentType },
    });
  } else if (input.workExperienceYears < 1) {
    rulesEvaluated.push({
      id: 'rule-employment',
      ruleCode: 'RULE-3',
      name: 'Employment Status & Stability',
      category: 'Employment',
      status: 'WARN',
      scoreAwarded: 8,
      maxScore: 15,
      reason: `Applicant has less than 1 full year of work experience (${input.workExperienceYears} yr). Lenders view probationary periods as elevated volatility.`,
      recommendation: 'Provide past continuous work track record or employer confirmation letter to support underwriting.',
      details: { employmentType: input.employmentType, experienceYears: input.workExperienceYears },
    });
  } else if (input.workExperienceYears < 2 && (input.loanType === 'business' || input.loanType === 'home')) {
    rulesEvaluated.push({
      id: 'rule-employment',
      ruleCode: 'RULE-3',
      name: 'Employment Status & Stability',
      category: 'Employment',
      status: 'WARN',
      scoreAwarded: 11,
      maxScore: 15,
      reason: `Business and Home loans typically require at least 2 years of continuous experience in the same domain. Current experience: ${input.workExperienceYears} years.`,
      recommendation: 'Supplement application with tax returns and business continuity certifications.',
      details: { employmentType: input.employmentType, experienceYears: input.workExperienceYears },
    });
  } else {
    rulesEvaluated.push({
      id: 'rule-employment',
      ruleCode: 'RULE-3',
      name: 'Employment Status & Stability',
      category: 'Employment',
      status: 'PASS',
      scoreAwarded: 15,
      maxScore: 15,
      reason: `Verifiable ${input.employmentType.replace('_', ' ')} status with ${input.workExperienceYears} years of continuous professional experience.`,
      details: { employmentType: input.employmentType, experienceYears: input.workExperienceYears },
    });
  }

  // -------------------------------------------------------------
  // RULE 4 – DEBT-TO-INCOME RATIO (DTI)
  // DTI = (Existing Monthly EMI / Monthly Income) * 100
  // IF DTI exceeds 50% THEN generate high debt burden warning.
  // -------------------------------------------------------------
  if (dti > 65) {
    rulesEvaluated.push({
      id: 'rule-dti',
      ruleCode: 'RULE-4',
      name: 'Debt-to-Income (DTI) Ratio',
      category: 'Debt',
      status: 'FAIL',
      scoreAwarded: 0,
      maxScore: 20,
      reason: `Critical debt burden: existing monthly EMIs ($${existingEmi.toLocaleString()}) consume ${dti}% of monthly income, exceeding the 65% ceiling.`,
      recommendation: 'Consolidate or pay off smaller high-interest credit lines before taking on additional liabilities.',
      details: { dti, existingEmi, income },
    });
  } else if (dti > 50) {
    rulesEvaluated.push({
      id: 'rule-dti',
      ruleCode: 'RULE-4',
      name: 'Debt-to-Income (DTI) Ratio',
      category: 'Debt',
      status: 'WARN',
      scoreAwarded: 9,
      maxScore: 20,
      reason: `High debt burden warning: existing EMIs consume ${dti}% of monthly income (> 50% prudential guideline).`,
      recommendation: 'Prioritize paying down existing installment credit to bring DTI under 40% for expedited processing.',
      details: { dti, existingEmi, income },
    });
  } else if (dti > 35) {
    rulesEvaluated.push({
      id: 'rule-dti',
      ruleCode: 'RULE-4',
      name: 'Debt-to-Income (DTI) Ratio',
      category: 'Debt',
      status: 'WARN',
      scoreAwarded: 15,
      maxScore: 20,
      reason: `Moderate debt burden: existing EMIs consume ${dti}% of monthly income.`,
      details: { dti, existingEmi, income },
    });
  } else {
    rulesEvaluated.push({
      id: 'rule-dti',
      ruleCode: 'RULE-4',
      name: 'Debt-to-Income (DTI) Ratio',
      category: 'Debt',
      status: 'PASS',
      scoreAwarded: 20,
      maxScore: 20,
      reason: `Healthy debt-to-income ratio of ${dti}%, well within standard fintech lending thresholds (< 35%).`,
      details: { dti, existingEmi, income },
    });
  }

  // -------------------------------------------------------------
  // RULE 5 – CREDIT SCORE ASSESSMENT
  // IF credit score is below 600 THEN mark credit risk as high.
  // IF credit score is between 600 and 699 THEN mark credit risk as moderate.
  // IF credit score is 700 or above THEN mark credit risk as low.
  // -------------------------------------------------------------
  if (input.creditScore < 600) {
    rulesEvaluated.push({
      id: 'rule-credit',
      ruleCode: 'RULE-5',
      name: 'Credit Bureau Rating',
      category: 'Credit',
      status: 'FAIL',
      scoreAwarded: 4,
      maxScore: 20,
      reason: `High Credit Risk: Credit score (${input.creditScore}) is below 600. History suggests past delinquency or poor repayment consistency.`,
      recommendation: 'Review your credit report for inaccuracies, settle past overdue accounts, and keep credit utilization below 30% for 6 months.',
      details: { creditScore: input.creditScore, riskCategory: 'High' },
    });
  } else if (input.creditScore >= 600 && input.creditScore <= 699) {
    rulesEvaluated.push({
      id: 'rule-credit',
      ruleCode: 'RULE-5',
      name: 'Credit Bureau Rating',
      category: 'Credit',
      status: 'WARN',
      scoreAwarded: 13,
      maxScore: 20,
      reason: `Moderate Credit Risk: Credit score (${input.creditScore}) is in the 600–699 range. Application qualifies for conditional review with risk-adjusted pricing.`,
      recommendation: 'A score above 720 unlocks premier interest discounts and instant paperless processing.',
      details: { creditScore: input.creditScore, riskCategory: 'Moderate' },
    });
  } else {
    rulesEvaluated.push({
      id: 'rule-credit',
      ruleCode: 'RULE-5',
      name: 'Credit Bureau Rating',
      category: 'Credit',
      status: 'PASS',
      scoreAwarded: 20,
      maxScore: 20,
      reason: `Low Credit Risk: Credit score (${input.creditScore}) is 700 or above. Strong credit profile with consistent on-time payment track record.`,
      details: { creditScore: input.creditScore, riskCategory: 'Low' },
    });
  }

  // -------------------------------------------------------------
  // RULE 6 – LOAN AFFORDABILITY (FOIR)
  // Calculate estimated EMI. IF estimated EMI + existing EMI exceeds 50% of monthly income
  // THEN flag affordability concerns.
  // -------------------------------------------------------------
  if (foir > 70) {
    rulesEvaluated.push({
      id: 'rule-affordability',
      ruleCode: 'RULE-6',
      name: 'Loan Affordability & FOIR',
      category: 'Affordability',
      status: 'FAIL',
      scoreAwarded: 0,
      maxScore: 10,
      reason: `Severe affordability deficit: Total debt commitment ($${totalMonthlyCommitment.toLocaleString()} / mo = estimated EMI $${emiCalc.monthlyEmi.toLocaleString()} + existing EMI $${existingEmi.toLocaleString()}) would consume ${foir}% of monthly income.`,
      recommendation: `Reduce the requested loan amount ($${input.requestedLoanAmount.toLocaleString()}) or lengthen the repayment tenure to decrease monthly installment burden.`,
      details: { foir, totalMonthlyCommitment, estimatedEmi: emiCalc.monthlyEmi, existingEmi },
    });
  } else if (foir > 50) {
    rulesEvaluated.push({
      id: 'rule-affordability',
      ruleCode: 'RULE-6',
      name: 'Loan Affordability & FOIR',
      category: 'Affordability',
      status: 'WARN',
      scoreAwarded: 4,
      maxScore: 10,
      reason: `Affordability warning: Combined monthly obligations consume ${foir}% of your monthly income (exceeds prudent 50% guideline).`,
      recommendation: `Extending tenure from ${tenureMonths} months to ${Math.min(tenureMonths + 24, 84)} months will lower monthly EMI to a more manageable ratio.`,
      details: { foir, totalMonthlyCommitment, estimatedEmi: emiCalc.monthlyEmi, existingEmi },
    });
  } else {
    rulesEvaluated.push({
      id: 'rule-affordability',
      ruleCode: 'RULE-6',
      name: 'Loan Affordability & FOIR',
      category: 'Affordability',
      status: 'PASS',
      scoreAwarded: 10,
      maxScore: 10,
      reason: `Solid loan affordability: Combined obligations consume ${foir}% of income, leaving a robust disposable margin for living costs and contingencies.`,
      details: { foir, totalMonthlyCommitment, estimatedEmi: emiCalc.monthlyEmi, existingEmi },
    });
  }

  // -------------------------------------------------------------
  // RULE 7 – LOAN EXPOSURE TO ANNUAL INCOME MULTIPLIER
  // Evaluates if requested principal is disproportionately high relative to yearly earning power
  // -------------------------------------------------------------
  const annualIncome = income * 12;
  const loanToIncomeRatio = Math.round((input.requestedLoanAmount / annualIncome) * 10) / 10;
  const maxMultiplier = input.loanType === 'home' ? 7.0 : input.loanType === 'business' ? 4.5 : 2.5;

  if (loanToIncomeRatio > maxMultiplier * 1.5) {
    rulesEvaluated.push({
      id: 'rule-exposure',
      ruleCode: 'RULE-7',
      name: 'Loan-to-Income Exposure Multiplier',
      category: 'LoanAmount',
      status: 'WARN',
      scoreAwarded: 0,
      maxScore: 0, // Bonus/advisory rule
      reason: `Requested loan amount ($${input.requestedLoanAmount.toLocaleString()}) is ${loanToIncomeRatio}x your annual income ($${annualIncome.toLocaleString()}), which exceeds normal exposure limits (${maxMultiplier}x).`,
      recommendation: 'Consider pledging collateral or applying for a lower loan tranche to match annual income multiples.',
      details: { loanToIncomeRatio, maxMultiplier, annualIncome },
    });
  }

  // -------------------------------------------------------------
  // RULE 8 – FINAL ELIGIBILITY AGGREGATION & SCORING
  // -------------------------------------------------------------
  const passedRules = rulesEvaluated.filter((r) => r.status === 'PASS');
  const warningRules = rulesEvaluated.filter((r) => r.status === 'WARN');
  const failedRules = rulesEvaluated.filter((r) => r.status === 'FAIL');

  // Sum scores
  const totalScoreAwarded = rulesEvaluated.reduce((sum, r) => sum + r.scoreAwarded, 0);
  const totalMaxScore = rulesEvaluated.reduce((sum, r) => sum + r.maxScore, 0);
  const normalizedScore = totalMaxScore > 0 ? Math.round((totalScoreAwarded / totalMaxScore) * 100) : 0;

  // Outcome determination:
  // - FAIL if any hard rule failed (Age, Income, Unemployed, DTI critical, FOIR critical, or Credit < 600)
  // - NEEDS REVIEW if no critical fails but warnings exist or score is 50–74
  // - LIKELY ELIGIBLE if score >= 75 and 0 critical fails
  let outcome: EligibilityOutcome;
  if (failedRules.length > 0 || normalizedScore < 50) {
    outcome = 'Not Eligible';
  } else if (warningRules.length > 0 || normalizedScore < 75) {
    outcome = 'Needs Review';
  } else {
    outcome = 'Likely Eligible';
  }

  // Risk grade assignment
  let riskGrade: 'A+' | 'A' | 'B' | 'C' | 'D' = 'C';
  if (normalizedScore >= 88 && failedRules.length === 0) {
    riskGrade = 'A+';
  } else if (normalizedScore >= 75 && failedRules.length === 0) {
    riskGrade = 'A';
  } else if (normalizedScore >= 60) {
    riskGrade = 'B';
  } else if (normalizedScore >= 45) {
    riskGrade = 'C';
  } else {
    riskGrade = 'D';
  }

  // Compile recommendations
  const recommendations: string[] = [];
  rulesEvaluated.forEach((r) => {
    if (r.recommendation) {
      recommendations.push(r.recommendation);
    }
  });

  if (recommendations.length === 0) {
    recommendations.push('Your financial and credit profile meets all institutional underwriting guidelines for standard loan disbursement.');
    recommendations.push('Maintain current financial discipline to secure pre-approved interest rate discounts.');
  }

  // Compile transparent explanation summary
  let summaryExplanation = '';
  if (outcome === 'Likely Eligible') {
    summaryExplanation = `The rule engine assessed ${rulesEvaluated.length} underwriting criteria and determined the profile as Likely Eligible with an eligibility score of ${normalizedScore}/100 (Risk Grade: ${riskGrade}). All primary parameters including age eligibility, monthly income, employment continuity, DTI (${dti}%), and credit rating (${input.creditScore}) passed without critical impediments.`;
  } else if (outcome === 'Needs Review') {
    summaryExplanation = `The rule engine reached a Needs Review determination with a score of ${normalizedScore}/100 (Risk Grade: ${riskGrade}). While no disqualifying rules were breached, ${warningRules.length} condition(s) generated caution alerts—notably regarding debt obligations (DTI: ${dti}%, FOIR: ${foir}%) or credit score band (${input.creditScore}). Manual credit committee review or compensatory documentation is indicated.`;
  } else {
    summaryExplanation = `The rule engine identified ${failedRules.length} critical disqualification condition(s) resulting in a Not Eligible assessment with a score of ${normalizedScore}/100 (Risk Grade: ${riskGrade}). Underwriting rules flagged non-compliance in: ${failedRules.map((f) => f.name).join(', ')}. Addressing these foundational blockers is required prior to reconsideration.`;
  }

  return {
    outcome,
    score: normalizedScore,
    evaluatedAt: new Date().toISOString(),
    input,
    emiCalculation: emiCalc,
    debtToIncomeRatio: dti,
    fixedObligationToIncomeRatio: foir,
    rulesEvaluated,
    passedRules,
    warningRules,
    failedRules,
    summaryExplanation,
    recommendations,
    riskGrade,
  };
}
