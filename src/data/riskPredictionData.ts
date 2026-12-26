export type RiskTimeframeKey = "3m" | "6m" | "12m";

export interface RiskTrendPoint {
  month: string;
  fullMonth: string;
  score: number;
}

export interface RiskCategoryItem {
  id: string;
  label: string;
  percentage: number;
  level: "High" | "Medium" | "Low";
}

export interface RiskProbabilityItem {
  id: "high" | "medium" | "low" | "change";
  label: string;
  value: string;
}

export const RISK_TIMEFRAME_OPTIONS: { value: RiskTimeframeKey; label: string }[] = [
  { value: "3m", label: "Last 3 Months" },
  { value: "6m", label: "Last 6 Months" },
  { value: "12m", label: "Last 12 Months" },
];

export const RISK_TREND_SERIES: Record<RiskTimeframeKey, RiskTrendPoint[]> = {
  "3m": [
    { month: "Oct", fullMonth: "October", score: 57 },
    { month: "Nov", fullMonth: "November", score: 48 },
    { month: "Dec", fullMonth: "December", score: 42 },
  ],
  "6m": [
    { month: "Jul", fullMonth: "July", score: 80 },
    { month: "Aug", fullMonth: "August", score: 73 },
    { month: "Sep", fullMonth: "September", score: 63 },
    { month: "Oct", fullMonth: "October", score: 57 },
    { month: "Nov", fullMonth: "November", score: 48 },
    { month: "Dec", fullMonth: "December", score: 42 },
  ],
  "12m": [
    { month: "Jan", fullMonth: "January", score: 92 },
    { month: "Feb", fullMonth: "February", score: 89 },
    { month: "Mar", fullMonth: "March", score: 87 },
    { month: "Apr", fullMonth: "April", score: 85 },
    { month: "May", fullMonth: "May", score: 83 },
    { month: "Jun", fullMonth: "June", score: 81 },
    { month: "Jul", fullMonth: "July", score: 80 },
    { month: "Aug", fullMonth: "August", score: 73 },
    { month: "Sep", fullMonth: "September", score: 63 },
    { month: "Oct", fullMonth: "October", score: 57 },
    { month: "Nov", fullMonth: "November", score: 48 },
    { month: "Dec", fullMonth: "December", score: 42 },
  ],
};

export const RISK_CATEGORIES: RiskCategoryItem[] = [
  { id: "cashflow", label: "Cash Flow Shortage", percentage: 68, level: "High" },
  { id: "expense", label: "Expense Overrun", percentage: 37, level: "Medium" },
  { id: "revenue", label: "Revenue Decline", percentage: 28, level: "Low" },
  { id: "inventory", label: "Inventory Build-up", percentage: 34, level: "Medium" },
];

export const RISK_PROBABILITY_30D: RiskProbabilityItem[] = [
  { id: "high", label: "High Risk", value: "24%" },
  { id: "medium", label: "Medium Risk", value: "41%" },
  { id: "low", label: "Low Risk", value: "35%" },
  { id: "change", label: "Risk Change", value: "-18%" },
];

export const RISK_RECOMMENDATIONS: string[] = [
  "Monitor cash flow closely in the next 2–4 weeks.",
  "Reduce non-essential expenses by approximately 10–15%.",
  "Focus on boosting sales in low-performing categories.",
];
