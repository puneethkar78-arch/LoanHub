export type LoanType = 
  | 'personal'
  | 'education'
  | 'home'
  | 'vehicle'
  | 'business'
  | 'emergency';

export type EmploymentType = 
  | 'salaried'
  | 'self_employed'
  | 'business_owner'
  | 'freelancer'
  | 'unemployed';

export type ApplicationStatus = 
  | 'Submitted'
  | 'Under Review'
  | 'Eligible (Demo)'
  | 'Needs Review'
  | 'Not Eligible';

export type EligibilityOutcome = 
  | 'Likely Eligible'
  | 'Needs Review'
  | 'Not Eligible';

export type RuleStatus = 'PASS' | 'WARN' | 'FAIL';

export interface RuleEvaluation {
  id: string;
  ruleCode: string;
  name: string;
  description?: string;
  category: 'Age' | 'Income' | 'Employment' | 'Debt' | 'Credit' | 'Affordability' | 'LoanAmount';
  status: RuleStatus;
  scoreAwarded: number;
  maxScore: number;
  reason: string;
  recommendation?: string;
  details?: Record<string, any>;
}

export interface EligibilityInput {
  age: number;
  monthlyIncome: number;
  employmentType: EmploymentType;
  workExperienceYears: number;
  existingMonthlyEmi: number;
  requestedLoanAmount: number;
  loanType: LoanType;
  creditScore: number;
  loanTenureMonths?: number;
  annualInterestRate?: number;
}

export interface EMICalculationResult {
  monthlyEmi: number;
  principalAmount: number;
  annualInterestRate: number;
  tenureMonths: number;
  totalInterest: number;
  totalRepayment: number;
  interestToPrincipalRatio: number;
  monthlyAmortization?: Array<{
    month: number;
    principalPaid: number;
    interestPaid: number;
    remainingBalance: number;
  }>;
}

export interface EligibilityResult {
  outcome: EligibilityOutcome;
  score: number; // 0 - 100
  evaluatedAt: string;
  input: EligibilityInput;
  emiCalculation: EMICalculationResult;
  debtToIncomeRatio: number; // percentage
  fixedObligationToIncomeRatio: number; // FOIR percentage: (estimated EMI + existing EMI) / monthly income * 100
  rulesEvaluated: RuleEvaluation[];
  passedRules: RuleEvaluation[];
  warningRules: RuleEvaluation[];
  failedRules: RuleEvaluation[];
  summaryExplanation: string;
  recommendations: string[];
  riskGrade: 'A+' | 'A' | 'B' | 'C' | 'D';
}

export interface LoanProduct {
  id: LoanType;
  name: string;
  tagline: string;
  iconName: string;
  minAmount: number;
  maxAmount: number;
  illustrativeRate: number; // annual percentage
  minTenureMonths: number;
  maxTenureMonths: number;
  minIncome: number;
  colorScheme: {
    badge: string;
    gradient: string;
    accent: string;
  };
  features: string[];
  eligibilityRequirements: string[];
  requiredDocuments: string[];
  popular?: boolean;
}

export interface ApplicantInfo {
  fullName: string;
  email: string;
  phone: string;
  age: number;
  address: string;
  city: string;
  state: string;
  postalCode: string;
}

export interface EmploymentInfo {
  employmentType: EmploymentType;
  employerName: string;
  jobTitle: string;
  monthlyIncome: number;
  workExperienceYears: number;
}

export interface FinancialInfo {
  existingMonthlyEmi: number;
  creditScore: number;
  bankName: string;
}

export interface LoanRequestInfo {
  loanType: LoanType;
  requestedAmount: number;
  preferredTenureMonths: number;
  loanPurpose: string;
}

export interface LoanApplication {
  id: string; // e.g. LH-2026-9481
  createdAt: string;
  updatedAt: string;
  applicant: ApplicantInfo;
  employment: EmploymentInfo;
  loanDetails: LoanRequestInfo;
  financial: FinancialInfo;
  assessment: EligibilityResult;
  status: ApplicationStatus;
  adminNotes?: string[];
  isDemoSample?: boolean;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  type: 'info' | 'success' | 'warning' | 'alert';
  linkTo?: string;
}

export interface UserProfile {
  name: string;
  email: string;
  role: 'applicant' | 'admin';
  avatarInitials: string;
  darkMode: boolean;
  emailNotifications: boolean;
  inAppNotifications: boolean;
  soundAlerts: boolean;
}
