export type DateRangePreset = "7d" | "30d" | "6m" | "ytd" | "custom";

export interface SalesExpenseMonth {
  month: string;
  sales: number; // INR
  expenses: number; // INR
}

export interface ExpenseSlice {
  name: string;
  percentage: number;
  amount: number;
  color: string;
}

export interface SalesExpenseTransaction {
  id: string;
  isoDate: string;
  displayDate: string;
  type: "Sales" | "Expense";
  category: string;
  amount: number; // positive number; sign determined by type
}

export interface PeriodSummary {
  sales: number;
  salesDelta: string;
  expenses: number;
  expensesDelta: string;
  profit: number;
  profitDelta: string;
  margin: number;
  marginDelta: string;
}

export const DATE_RANGE_OPTIONS: { value: DateRangePreset; label: string }[] = [
  { value: "7d", label: "Last 7 Days" },
  { value: "30d", label: "Last 30 Days" },
  { value: "6m", label: "Last 6 Months" },
  { value: "ytd", label: "This Year" },
  { value: "custom", label: "Custom Range" },
];

export const PERIOD_SUMMARIES: Record<Exclude<DateRangePreset, "custom">, PeriodSummary> = {
  "7d": {
    sales: 124500,
    salesDelta: "+4.2% vs previous period",
    expenses: 92400,
    expensesDelta: "+2.9% vs previous period",
    profit: 32100,
    profitDelta: "+8.1% vs previous period",
    margin: 25.8,
    marginDelta: "+1.1 pp vs previous period",
  },
  "30d": {
    sales: 485000,
    salesDelta: "+6.8% vs previous period",
    expenses: 392000,
    expensesDelta: "+8.4% vs previous period",
    profit: 93000,
    profitDelta: "+2.1% vs previous period",
    margin: 19.2,
    marginDelta: "+0.8 pp vs previous period",
  },
  "6m": {
    sales: 2684000,
    salesDelta: "+12.4% vs previous period",
    expenses: 2158000,
    expensesDelta: "+9.1% vs previous period",
    profit: 526000,
    profitDelta: "+19.6% vs previous period",
    margin: 19.6,
    marginDelta: "+1.4 pp vs previous period",
  },
  ytd: {
    sales: 4892000,
    salesDelta: "+15.2% vs previous period",
    expenses: 3885000,
    expensesDelta: "+10.6% vs previous period",
    profit: 1007000,
    profitDelta: "+24.3% vs previous period",
    margin: 20.6,
    marginDelta: "+1.9 pp vs previous period",
  },
};

export const MONTHLY_SERIES_6M: SalesExpenseMonth[] = [
  { month: "Jul", sales: 372000, expenses: 304000 },
  { month: "Aug", sales: 446000, expenses: 360000 },
  { month: "Sep", sales: 422000, expenses: 336000 },
  { month: "Oct", sales: 482000, expenses: 385000 },
  { month: "Nov", sales: 472000, expenses: 382000 },
  { month: "Dec", sales: 490000, expenses: 391000 },
];

export const MONTHLY_SERIES_YTD: SalesExpenseMonth[] = [
  { month: "Jan", sales: 318000, expenses: 262000 },
  { month: "Feb", sales: 336000, expenses: 274000 },
  { month: "Mar", sales: 358000, expenses: 288000 },
  { month: "Apr", sales: 374000, expenses: 294000 },
  { month: "May", sales: 396000, expenses: 301000 },
  { month: "Jun", sales: 426000, expenses: 308000 },
  ...MONTHLY_SERIES_6M,
];

export const WEEKLY_SERIES_7D: SalesExpenseMonth[] = [
  { month: "Mon", sales: 16200, expenses: 12400 },
  { month: "Tue", sales: 18500, expenses: 13100 },
  { month: "Wed", sales: 15800, expenses: 11800 },
  { month: "Thu", sales: 19400, expenses: 14200 },
  { month: "Fri", sales: 22100, expenses: 15600 },
  { month: "Sat", sales: 19800, expenses: 13900 },
  { month: "Sun", sales: 12700, expenses: 11400 },
];

export const EXPENSE_BREAKDOWN_SHARES: {
  name: string;
  percentage: number;
  color: string;
}[] = [
  { name: "Inventory / Stock", percentage: 32, color: "#08D9F2" },
  { name: "Staff & Salaries", percentage: 18, color: "#A855F7" },
  { name: "Rent & Utilities", percentage: 14, color: "#F59E0B" },
  { name: "Operations", percentage: 12, color: "#00D68F" },
  { name: "Marketing", percentage: 8, color: "#3B82F6" },
  { name: "Other", percentage: 16, color: "#F43F75" },
];

export function computeExpenseBreakdown(totalExpenses: number): ExpenseSlice[] {
  let allocated = 0;
  return EXPENSE_BREAKDOWN_SHARES.map((share, idx) => {
    const isLast = idx === EXPENSE_BREAKDOWN_SHARES.length - 1;
    const amount = isLast
      ? Math.max(0, Math.round(totalExpenses - allocated))
      : Math.round((totalExpenses * share.percentage) / 100);
    allocated += amount;
    return {
      name: share.name,
      percentage: share.percentage,
      amount,
      color: share.color,
    };
  });
}

export const SALES_EXPENSES_TRANSACTIONS: SalesExpenseTransaction[] = [
  {
    id: "tx-01",
    isoDate: "2026-12-24",
    displayDate: "Dec 24, 2026",
    type: "Sales",
    category: "Product Sales",
    amount: 54000,
  },
  {
    id: "tx-02",
    isoDate: "2026-12-23",
    displayDate: "Dec 23, 2026",
    type: "Expense",
    category: "Inventory Purchase",
    amount: 28000,
  },
  {
    id: "tx-03",
    isoDate: "2026-12-22",
    displayDate: "Dec 22, 2026",
    type: "Expense",
    category: "Staff Salary",
    amount: 45000,
  },
  {
    id: "tx-04",
    isoDate: "2026-12-21",
    displayDate: "Dec 21, 2026",
    type: "Sales",
    category: "Online Sales",
    amount: 32000,
  },
  {
    id: "tx-05",
    isoDate: "2026-12-19",
    displayDate: "Dec 19, 2026",
    type: "Sales",
    category: "B2B Wholesale Order",
    amount: 68500,
  },
  {
    id: "tx-06",
    isoDate: "2026-12-16",
    displayDate: "Dec 16, 2026",
    type: "Expense",
    category: "Rent & Utilities",
    amount: 22400,
  },
  {
    id: "tx-07",
    isoDate: "2026-12-14",
    displayDate: "Dec 14, 2026",
    type: "Sales",
    category: "Subscription Renewals",
    amount: 41000,
  },
  {
    id: "tx-08",
    isoDate: "2026-12-11",
    displayDate: "Dec 11, 2026",
    type: "Expense",
    category: "Marketing Campaigns",
    amount: 14500,
  },
  {
    id: "tx-09",
    isoDate: "2026-12-08",
    displayDate: "Dec 08, 2026",
    type: "Expense",
    category: "Warehouse Operations",
    amount: 18900,
  },
  {
    id: "tx-10",
    isoDate: "2026-12-04",
    displayDate: "Dec 04, 2026",
    type: "Sales",
    category: "Direct Store Sales",
    amount: 49500,
  },
];

export function formatINR(amount: number): string {
  return `₹${Math.round(amount).toLocaleString("en-IN")}`;
}

export function formatAxisINR(amount: number): string {
  if (amount >= 100000) return `₹${(amount / 100000).toFixed(1)}L`;
  if (amount >= 1000) return `₹${Math.round(amount / 1000)}K`;
  return `₹${amount}`;
}
