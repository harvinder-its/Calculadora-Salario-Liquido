// 2026 Brazilian INSS brackets (Portaria No. 13/2026)
const INSS_BRACKETS = [
  { limit: 1621.0, rate: 0.075 },
  { limit: 2902.84, rate: 0.09 },
  { limit: 4354.27, rate: 0.12 },
  { limit: 8475.55, rate: 0.14 },
];

// 2026 IRRF progressive table
const IRRF_TABLE = [
  { limit: 2259.2, rate: 0, deduction: 0 },
  { limit: 2826.65, rate: 0.075, deduction: 169.44 },
  { limit: 3751.05, rate: 0.15, deduction: 381.44 },
  { limit: 4664.68, rate: 0.225, deduction: 662.77 },
  { limit: Infinity, rate: 0.275, deduction: 896.0 },
];

const DEPENDENT_DEDUCTION = 189.59; // per month per dependent
const FGTS_RATE = 0.08;
const TRANSPORT_VOUCHER_EMPLOYEE_SHARE = 0.06;
const IRRF_EXEMPTION_LIMIT = 5000; // 2026 exemption under Lei 15.270/2025

export interface CalculatorInput {
  grossSalary: number;
  workerType: "clt" | "self-employed" | "freelancer" | "part-time";
  dependents: number;
  hasTransportVoucher: boolean;
  hasHealthPlan: boolean;
  healthPlanValue: number;
  hasMealAllowance: boolean;
  mealAllowanceValue: number;
  daysWorked?: number; // for part-time/proportional
  totalDaysInMonth?: number;
  nightShiftBonus?: number;
  overtimeHours?: number;
  overtimeRate?: number;
}

export interface CalculatorResult {
  grossSalary: number;
  proportionalGross?: number;
  inssContribution: number;
  irrfBase: number;
  irrfContribution: number;
  fgtsProvision: number;
  transportVoucherDeduction: number;
  healthPlanDeduction: number;
  mealAllowanceDeduction: number;
  totalDeductions: number;
  netSalary: number;
  annualNet: number;
  annualGross: number;
  thirteenthSalary: number;
  effectiveTaxRate: number;
  inssBrackets: { rate: number; base: number; contribution: number }[];
  irrfAliquot: number;
}

export function calculateINSS(gross: number): {
  total: number;
  brackets: { rate: number; base: number; contribution: number }[];
} {
  let total = 0;
  let prev = 0;
  const brackets: { rate: number; base: number; contribution: number }[] = [];

  for (const bracket of INSS_BRACKETS) {
    if (gross <= prev) break;
    const taxable = Math.min(gross, bracket.limit) - prev;
    const contribution = taxable * bracket.rate;
    brackets.push({ rate: bracket.rate, base: taxable, contribution });
    total += contribution;
    prev = bracket.limit;
    if (gross <= bracket.limit) break;
  }

  return { total, brackets };
}

export function calculateIRRF(
  gross: number,
  inss: number,
  dependents: number,
  healthPlanDeduction: number
): { tax: number; aliquot: number; base: number } {
  // IRRF exemption for salaries up to R$5,000 (Lei 15.270/2025)
  if (gross <= IRRF_EXEMPTION_LIMIT) {
    return { tax: 0, aliquot: 0, base: 0 };
  }

  const dependentDeduction = dependents * DEPENDENT_DEDUCTION;
  const base = Math.max(0, gross - inss - dependentDeduction - healthPlanDeduction);

  for (const bracket of IRRF_TABLE) {
    if (base <= bracket.limit) {
      const tax = Math.max(0, base * bracket.rate - bracket.deduction);
      return { tax, aliquot: bracket.rate, base };
    }
  }

  return { tax: 0, aliquot: 0, base };
}

export function calculate(input: CalculatorInput): CalculatorResult {
  let grossSalary = input.grossSalary;
  let proportionalGross: number | undefined;

  // Proportional calculation for part-time
  if (
    input.workerType === "part-time" &&
    input.daysWorked &&
    input.totalDaysInMonth
  ) {
    proportionalGross = (grossSalary / input.totalDaysInMonth) * input.daysWorked;
    grossSalary = proportionalGross;
  }

  // Add overtime and night shift
  if (input.overtimeHours && input.overtimeRate) {
    const hourlyRate = grossSalary / 220;
    grossSalary += hourlyRate * input.overtimeHours * (input.overtimeRate / 100);
  }
  if (input.nightShiftBonus) {
    grossSalary += grossSalary * (input.nightShiftBonus / 100);
  }

  const { total: inssContribution, brackets: inssBrackets } =
    calculateINSS(grossSalary);

  const healthPlanDeduction = input.hasHealthPlan ? input.healthPlanValue : 0;
  const mealAllowanceDeduction = input.hasMealAllowance
    ? input.mealAllowanceValue
    : 0;

  const { tax: irrfContribution, aliquot: irrfAliquot, base: irrfBase } =
    calculateIRRF(grossSalary, inssContribution, input.dependents, healthPlanDeduction);

  const transportVoucherDeduction =
    input.hasTransportVoucher
      ? Math.min(grossSalary * TRANSPORT_VOUCHER_EMPLOYEE_SHARE, grossSalary)
      : 0;

  const fgtsProvision =
    input.workerType === "clt" ? grossSalary * FGTS_RATE : 0;

  const totalDeductions =
    inssContribution +
    irrfContribution +
    transportVoucherDeduction +
    healthPlanDeduction +
    mealAllowanceDeduction;

  const netSalary = grossSalary - totalDeductions;
  const thirteenthSalary = netSalary; // simplified
  const annualNet = netSalary * 12 + thirteenthSalary;
  const annualGross = grossSalary * 13;

  const effectiveTaxRate =
    grossSalary > 0
      ? ((inssContribution + irrfContribution) / grossSalary) * 100
      : 0;

  return {
    grossSalary,
    proportionalGross,
    inssContribution,
    irrfBase,
    irrfContribution,
    fgtsProvision,
    transportVoucherDeduction,
    healthPlanDeduction,
    mealAllowanceDeduction,
    totalDeductions,
    netSalary,
    annualNet,
    annualGross,
    thirteenthSalary,
    effectiveTaxRate,
    inssBrackets,
    irrfAliquot,
  };
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);
}

export function formatPercent(value: number): string {
  return `${value.toFixed(1)}%`;
}
