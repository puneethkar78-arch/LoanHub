# LoanHub – Professional Digital Lending & Fintech Platform

> **Smarter Loans. Simpler Decisions.**
> An educational and professional fintech simulation web application featuring a deterministic rule-based expert system for transparent credit scoring, interactive compound EMI calculations, multi-step loan origination, and underwriting portfolio tracking.

---

## 🌟 Key Features

1. **Modern SaaS Fintech Interface**
   - Palette: Royal blue, indigo, purple, cyan, and emerald green.
   - Dark mode toggle with persistent state.
   - Fully responsive sidebar navigation, mobile drawer, and top-tier typography.
   - Interactive Recharts data visualizations and smooth micro-animations.

2. **Public Landing Page**
   - Hero section with value proposition: *"Smarter Loans. Simpler Decisions."*
   - Interactive teaser showing live rule evaluation.
   - Full product highlights, step-by-step workflow, FAQ accordion, and financial disclaimer.

3. **Loan Products Catalogue**
   - Six structured loan types: **Personal**, **Education**, **Home (Mortgage)**, **Vehicle**, **Business**, and **Emergency**.
   - Filtering by product category and borrowing amount slider ($1k – $750k).
   - Modal inspection with complete borrowing limits, illustrative APRs, eligibility criteria, and required documents schedules.

4. **Transparent Rule-Based Expert System (Core Technical Feature)**
   - **No Black-Box AI**: Deterministic, verifiable IF-THEN rules.
   - Underwriting Factors: Age, Monthly Income, Employment Type, Work Experience, Existing Monthly EMI, Requested Loan Amount, Loan Category, Simulated Credit Score.
   - **Rule Hierarchy**:
     - **Rule 1 (Age Bound)**: IF age < 21 OR age > 60 THEN FAIL.
     - **Rule 2 (Income Benchmark)**: IF monthly income < loan product minimum THEN FAIL.
     - **Rule 3 (Employment Stability)**: IF unemployed THEN FAIL; flag low tenure (<1 yr).
     - **Rule 4 (Debt-to-Income / DTI)**: $\text{DTI} = (\text{Existing EMI} / \text{Income}) \times 100$. IF DTI > 50% THEN WARN; IF DTI > 65% THEN FAIL.
     - **Rule 5 (Credit Bureau Tier)**: <600 (High Risk/FAIL), 600–699 (Moderate Risk/WARN), &ge;700 (Low Risk/PASS).
     - **Rule 6 (Loan Affordability / FOIR)**: Fixed Obligation to Income Ratio. IF $(\text{Est. EMI} + \text{Existing EMI}) > 50\%$ income THEN WARN; IF $> 70\%$ THEN FAIL.
     - **Rule 7 (Exposure Multiplier)**: Flags principal exceeding prudent annual income multiples.
     - **Composite Scoring**: Normalized 0–100 score, Risk Grades (A+, A, B, C, D), and Verdicts: **Likely Eligible**, **Needs Review**, or **Not Eligible**.
     - **Audit Trace**: Complete step-by-step explanations and actionable improvement tips.

5. **Interactive EMI Calculator**
   - Compound Formula:
     $$EMI = \frac{P \times R \times (1+R)^N}{(1+R)^N - 1}$$
     *(Where $P$ = Principal, $R$ = Monthly Interest, $N$ = Months)*
   - Dynamic Recharts donut breakdown (Principal vs. Interest split) and area chart (amortization trajectory).
   - Milestone amortization table with monthly paydown schedule.

6. **Multi-Step Loan Origination Wizard**
   - 5 guided steps: Personal Demographics &rarr; Employment & Income &rarr; Loan Package &rarr; Financial Commitments &rarr; Review & Pre-Flight Check.
   - Immediate rule engine execution upon submission with unique reference generation (e.g., `LH-2026-XXXX`).
   - Celebratory confetti effects upon successful eligibility.

7. **Application Tracking & History**
   - Real-time search by ID, applicant name, or product.
   - Filter by status (`Submitted`, `Under Review`, `Eligible (Demo)`, `Needs Review`, `Not Eligible`).
   - Detailed audit modal reviewing complete rule findings and underwriter notes.

8. **Administrative Underwriting Console**
   - Role switcher toggle between Applicant and Admin Underwriter.
   - Portfolio overview metrics (Total Volume, Sanctioned Amount, Pending Reviews, Average Rule Score).
   - Application management table: view audit logs, update demo status, and log official committee notes.

9. **Financial & Risk Analytics**
   - Recharts interactive visualizations:
     - Loan Category Distribution (Pie Chart)
     - Rule Engine Verdict Distribution (Bar Chart)
     - Monthly Origination Trends (Area Chart)
     - Income vs. Loan Amount Comparison

10. **Educational Sandbox Disclosures**
    - Educational simulation notice clearly identifying all figures, rates, and decisions as non-binding demo parameters.
    - Zero real credit bureau inquiries or actual banking commitments.

---

## 🛠️ Tech Stack

- **Framework**: React 19 + TypeScript + Vite
- **Styling**: Tailwind CSS v4 + Plus Jakarta Sans & JetBrains Mono typography
- **Icons**: Lucide React
- **Data Visualizations**: Recharts
- **Celebration Effects**: Canvas Confetti
- **State & Persistence**: Browser LocalStorage with automatic seed initialization and reset capability

---

## 🚀 Getting Started

### 1. Installation
Clone or navigate to the project directory and install dependencies:
```bash
npm install
```

### 2. Run the Development Server
```bash
npm run dev
```
Open `http://localhost:5173` in your browser.

### 3. Run Rule Engine Test Suite
Verify all 8 expert system rules and calculations:
```bash
npm run test:rules
```

### 4. Build for Production
```bash
npm run build
```

---

## 📁 Project Architecture

```
src/
├── components/
│   ├── admin/           # Administrative underwriting console
│   ├── analytics/       # Macro risk & portfolio charts
│   ├── application/     # Multi-step loan application wizard
│   ├── calculator/      # Interactive EMI compound calculator
│   ├── common/          # Reusable badges, demo notices
│   ├── dashboard/       # Borrower overview & portfolio metrics
│   ├── eligibility/     # Rule engine workbench & results audit
│   ├── landing/         # Marketing landing page
│   ├── layout/          # Sticky navbar, responsive sidebar, notifications drawer
│   ├── notifications/  # Notification center
│   ├── products/        # Loan catalogue & filter controls
│   └── settings/        # Profile, dark mode & demo reset controls
├── data/
│   ├── loanProducts.ts     # 6 loan products catalogue & terms
│   └── mockApplications.ts # Seed application records with rule audits
├── services/
│   ├── ruleEngine.ts    # Deterministic Rule-Based Expert System & EMI formulas
│   └── storageService.ts# LocalStorage persistence & notification dispatcher
├── types/
│   └── index.ts         # TypeScript definitions
├── App.tsx              # Root container & view router
├── main.tsx             # React entry point
└── index.css            # Tailwind CSS v4 styles & custom gradients
```

---

## ⚖️ License & Disclaimer

LoanHub is an educational demonstration platform. No real funds, identity documents, bank credentials, or legal credit approvals are processed. All interest rates and terms are illustrative demo simulations.
