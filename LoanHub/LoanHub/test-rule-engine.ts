import { evaluateLoanEligibility, calculateEMI, MIN_INCOME_BY_LOAN_TYPE } from './src/services/ruleEngine';
import { EligibilityInput } from './src/types';

function assert(condition: boolean, message: string) {
  if (!condition) {
    console.error(`❌ FAILED: ${message}`);
    process.exit(1);
  } else {
    console.log(`✅ PASSED: ${message}`);
  }
}

console.log('=== TEST SUITE 1: EMI CALCULATION FORMULA ===');
// $10,000 at 10% annual interest for 36 months
// Monthly rate = 10 / 12 / 100 = 0.00833333
// Expected EMI ≈ $322.67
const emiResult1 = calculateEMI(10000, 10, 36);
assert(Math.abs(emiResult1.monthlyEmi - 322.67) < 0.1, `EMI for $10k @ 10% 36mo should be ~322.67, got ${emiResult1.monthlyEmi}`);
assert(emiResult1.totalRepayment > 10000, 'Total repayment should exceed principal');
assert(emiResult1.totalInterest > 0, 'Total interest should be greater than 0');
assert(emiResult1.principalAmount === 10000, 'Principal amount should match 10000');

console.log('\n=== TEST SUITE 2: RULE 1 – AGE ELIGIBILITY ===');
// Age < 21 -> FAIL
const resAgeUnder = evaluateLoanEligibility({
  age: 19,
  monthlyIncome: 5000,
  employmentType: 'salaried',
  workExperienceYears: 2,
  existingMonthlyEmi: 200,
  requestedLoanAmount: 10000,
  loanType: 'personal',
  creditScore: 750,
});
const ageRuleUnder = resAgeUnder.rulesEvaluated.find((r) => r.ruleCode === 'RULE-1');
assert(ageRuleUnder?.status === 'FAIL', 'Age 19 must FAIL Rule 1');
assert(resAgeUnder.outcome === 'Not Eligible', 'Underage applicant must result in Not Eligible');

// Age > 60 -> FAIL
const resAgeOver = evaluateLoanEligibility({
  age: 64,
  monthlyIncome: 6000,
  employmentType: 'salaried',
  workExperienceYears: 25,
  existingMonthlyEmi: 200,
  requestedLoanAmount: 10000,
  loanType: 'personal',
  creditScore: 750,
});
const ageRuleOver = resAgeOver.rulesEvaluated.find((r) => r.ruleCode === 'RULE-1');
assert(ageRuleOver?.status === 'FAIL', 'Age 64 must FAIL Rule 1');
assert(resAgeOver.outcome === 'Not Eligible', 'Over-age applicant must result in Not Eligible');

// Age 32 -> PASS
const resAgeValid = evaluateLoanEligibility({
  age: 32,
  monthlyIncome: 6000,
  employmentType: 'salaried',
  workExperienceYears: 5,
  existingMonthlyEmi: 200,
  requestedLoanAmount: 10000,
  loanType: 'personal',
  creditScore: 750,
});
const ageRuleValid = resAgeValid.rulesEvaluated.find((r) => r.ruleCode === 'RULE-1');
assert(ageRuleValid?.status === 'PASS', 'Age 32 must PASS Rule 1');

console.log('\n=== TEST SUITE 3: RULE 2 – INCOME ELIGIBILITY ===');
// Home loan min income is $4500. Applicant with $3000 should FAIL
const resIncomeUnder = evaluateLoanEligibility({
  age: 35,
  monthlyIncome: 3000,
  employmentType: 'salaried',
  workExperienceYears: 5,
  existingMonthlyEmi: 100,
  requestedLoanAmount: 150000,
  loanType: 'home',
  creditScore: 750,
});
const incomeRuleUnder = resIncomeUnder.rulesEvaluated.find((r) => r.ruleCode === 'RULE-2');
assert(incomeRuleUnder?.status === 'FAIL', 'Income $3,000 for Home Loan ($4,500 min) must FAIL Rule 2');
assert(resIncomeUnder.outcome === 'Not Eligible', 'Income below threshold must yield Not Eligible');

// Home loan with $8000 -> PASS
const resIncomePass = evaluateLoanEligibility({
  age: 35,
  monthlyIncome: 8000,
  employmentType: 'salaried',
  workExperienceYears: 5,
  existingMonthlyEmi: 100,
  requestedLoanAmount: 150000,
  loanType: 'home',
  creditScore: 750,
});
const incomeRulePass = resIncomePass.rulesEvaluated.find((r) => r.ruleCode === 'RULE-2');
assert(incomeRulePass?.status === 'PASS', 'Income $8,000 for Home Loan must PASS Rule 2');

console.log('\n=== TEST SUITE 4: RULE 3 – EMPLOYMENT ELIGIBILITY ===');
// Unemployed applicant -> FAIL
const resUnemployed = evaluateLoanEligibility({
  age: 28,
  monthlyIncome: 3500,
  employmentType: 'unemployed',
  workExperienceYears: 0,
  existingMonthlyEmi: 0,
  requestedLoanAmount: 10000,
  loanType: 'personal',
  creditScore: 720,
});
const empRuleUnemployed = resUnemployed.rulesEvaluated.find((r) => r.ruleCode === 'RULE-3');
assert(empRuleUnemployed?.status === 'FAIL', 'Unemployed status must FAIL Rule 3');
assert(resUnemployed.outcome === 'Not Eligible', 'Unemployed applicant must be Not Eligible');

console.log('\n=== TEST SUITE 5: RULE 4 – DEBT-TO-INCOME (DTI) ===');
// Income $4000, Existing EMI $2400 -> DTI = 60% (>50% warning)
const resDTIWarn = evaluateLoanEligibility({
  age: 35,
  monthlyIncome: 4000,
  employmentType: 'salaried',
  workExperienceYears: 5,
  existingMonthlyEmi: 2400,
  requestedLoanAmount: 5000,
  loanType: 'personal',
  creditScore: 750,
});
const dtiRuleWarn = resDTIWarn.rulesEvaluated.find((r) => r.ruleCode === 'RULE-4');
assert(dtiRuleWarn?.status === 'WARN', 'DTI 60% must trigger WARN on Rule 4');
assert(resDTIWarn.debtToIncomeRatio === 60, `DTI should be 60%, got ${resDTIWarn.debtToIncomeRatio}%`);

// Income $4000, Existing EMI $300 -> DTI = 7.5% -> PASS
const resDTIPass = evaluateLoanEligibility({
  age: 35,
  monthlyIncome: 4000,
  employmentType: 'salaried',
  workExperienceYears: 5,
  existingMonthlyEmi: 300,
  requestedLoanAmount: 5000,
  loanType: 'personal',
  creditScore: 750,
});
const dtiRulePass = resDTIPass.rulesEvaluated.find((r) => r.ruleCode === 'RULE-4');
assert(dtiRulePass?.status === 'PASS', 'DTI 7.5% must PASS Rule 4');

console.log('\n=== TEST SUITE 6: RULE 5 – CREDIT SCORE ===');
// Score < 600 -> FAIL / Severe
const resCreditLow = evaluateLoanEligibility({
  age: 30,
  monthlyIncome: 5000,
  employmentType: 'salaried',
  workExperienceYears: 4,
  existingMonthlyEmi: 200,
  requestedLoanAmount: 10000,
  loanType: 'personal',
  creditScore: 560,
});
const creditRuleLow = resCreditLow.rulesEvaluated.find((r) => r.ruleCode === 'RULE-5');
assert(creditRuleLow?.status === 'FAIL', 'Credit score 560 must FAIL Rule 5');

// Score 650 -> WARN (Moderate)
const resCreditMed = evaluateLoanEligibility({
  age: 30,
  monthlyIncome: 5000,
  employmentType: 'salaried',
  workExperienceYears: 4,
  existingMonthlyEmi: 200,
  requestedLoanAmount: 10000,
  loanType: 'personal',
  creditScore: 650,
});
const creditRuleMed = resCreditMed.rulesEvaluated.find((r) => r.ruleCode === 'RULE-5');
assert(creditRuleMed?.status === 'WARN', 'Credit score 650 must trigger WARN on Rule 5');

// Score 760 -> PASS (Low Risk)
const resCreditHigh = evaluateLoanEligibility({
  age: 30,
  monthlyIncome: 5000,
  employmentType: 'salaried',
  workExperienceYears: 4,
  existingMonthlyEmi: 200,
  requestedLoanAmount: 10000,
  loanType: 'personal',
  creditScore: 760,
});
const creditRuleHigh = resCreditHigh.rulesEvaluated.find((r) => r.ruleCode === 'RULE-5');
assert(creditRuleHigh?.status === 'PASS', 'Credit score 760 must PASS Rule 5');

console.log('\n=== TEST SUITE 7: RULE 6 – LOAN AFFORDABILITY (FOIR) ===');
// Requested loan causes monthly EMI + existing EMI to exceed 50% income
const resFoirWarn = evaluateLoanEligibility({
  age: 32,
  monthlyIncome: 3000,
  employmentType: 'salaried',
  workExperienceYears: 4,
  existingMonthlyEmi: 900,
  requestedLoanAmount: 30000, // Monthly EMI ~$975, Total obligation ~$1875 / 3000 = 62.5%
  loanType: 'personal',
  creditScore: 720,
  loanTenureMonths: 36,
  annualInterestRate: 10.5,
});
const foirRuleWarn = resFoirWarn.rulesEvaluated.find((r) => r.ruleCode === 'RULE-6');
assert(foirRuleWarn?.status === 'WARN' || foirRuleWarn?.status === 'FAIL', 'High FOIR must trigger WARN or FAIL on Rule 6');

console.log('\n=== TEST SUITE 8: FINAL ELIGIBILITY AGGREGATION & TRANSPARENT EXPLANATION ===');
// Ideal prime candidate
const primeCandidate = evaluateLoanEligibility({
  age: 32,
  monthlyIncome: 8000,
  employmentType: 'salaried',
  workExperienceYears: 7,
  existingMonthlyEmi: 300,
  requestedLoanAmount: 15000,
  loanType: 'personal',
  creditScore: 780,
});
assert(primeCandidate.outcome === 'Likely Eligible', 'Prime profile must be Likely Eligible');
assert(primeCandidate.score >= 85, `Score should be >= 85, got ${primeCandidate.score}`);
assert(primeCandidate.failedRules.length === 0, 'Prime profile should have 0 failed rules');
assert(primeCandidate.summaryExplanation.length > 50, 'Explanation summary must be comprehensive');
assert(primeCandidate.recommendations.length > 0, 'Should include recommendations');

console.log('\n🎉 ALL 8 RULE-BASED EXPERT SYSTEM TEST SUITES PASSED FLAWLESSLY!\n');
