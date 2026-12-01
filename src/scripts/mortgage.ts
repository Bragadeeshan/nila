/**
 * Mortgage maths for the calculator. Pure functions, no page code, so they can be tested.
 *
 * Repayments use the standard amortisation (table loan) formula with the interest
 * rate divided evenly across the repayment periods in a year. Lenders' own
 * calculations can differ slightly, so results are always labelled as estimates.
 */

export const periodsPerYear = { weekly: 52, fortnightly: 26, monthly: 12 } as const;
export type Frequency = keyof typeof periodsPerYear;

/** Repayment per period for a principal-and-interest (table) loan. */
export function repayment(loan: number, annualRatePercent: number, years: number, frequency: Frequency): number {
  const n = years * periodsPerYear[frequency];
  if (loan <= 0 || n <= 0) return 0;
  const r = annualRatePercent / 100 / periodsPerYear[frequency];
  if (r === 0) return loan / n;
  return (loan * r) / (1 - Math.pow(1 + r, -n));
}

export interface Estimate {
  loan: number;
  /** Loan-to-value ratio, as a percentage of the property price. */
  lvr: number;
  payment: number;
  totalRepaid: number;
  totalInterest: number;
  /** Loan divided by gross annual income, or null if no income was given. */
  dti: number | null;
}

export function estimate(input: {
  price: number;
  deposit: number;
  ratePercent: number;
  years: number;
  frequency: Frequency;
  income?: number;
}): Estimate {
  const loan = Math.max(input.price - input.deposit, 0);
  const payment = repayment(loan, input.ratePercent, input.years, input.frequency);
  const totalRepaid = payment * input.years * periodsPerYear[input.frequency];
  return {
    loan,
    lvr: input.price > 0 ? (loan / input.price) * 100 : 0,
    payment,
    totalRepaid,
    totalInterest: Math.max(totalRepaid - loan, 0),
    dti: input.income && input.income > 0 ? loan / input.income : null,
  };
}
