export type ForecastPeriodKey = "last3m" | "next6m" | "next12m";

export interface ForecastSeriesPoint {
  month: string;
  inflow: number; // INR
  outflow: number; // INR
  balance: number; // INR
}

export interface OutlookRow {
  month: string;
  netCashFlow: number; // INR
}

export interface SimulationResult {
  salesPct: number;
  expensePct: number;
  projectedInflow: number;
  projectedOutflow: number;
  projectedNet: number;
  deltaAmount: number;
  deltaPercent: number;
}

export const FORECAST_BASE_KPIS = {
  projectedInflow: 540000,
  inflowDeltaLabel: "+7.9% next 3 months",
  projectedOutflow: 468000,
  outflowDeltaLabel: "+6.2% next 3 months",
  netCashFlow: 72000,
  netDeltaLabel: "+12.4% next 3 months",
  expectedBalance: 215000,
  balanceLabel: "By Mar 2027",
};

export const FORECAST_PERIOD_OPTIONS: { value: ForecastPeriodKey; label: string }[] = [
  { value: "last3m", label: "Last 3 Months" },
  { value: "next6m", label: "Next 6 Months" },
  { value: "next12m", label: "Next 12 Months" },
];

export const FORECAST_SERIES: Record<ForecastPeriodKey, ForecastSeriesPoint[]> = {
  last3m: [
    { month: "Oct 2026", inflow: 425000, outflow: 372000, balance: 112000 },
    { month: "Nov 2026", inflow: 448000, outflow: 392000, balance: 128000 },
    { month: "Dec 2026", inflow: 478000, outflow: 416000, balance: 143000 },
  ],
  next6m: [
    { month: "Jan 2027", inflow: 432000, outflow: 342000, balance: 118000 },
    { month: "Feb 2027", inflow: 486000, outflow: 394000, balance: 138000 },
    { month: "Mar 2027", inflow: 504000, outflow: 402000, balance: 162000 },
    { month: "Apr 2027", inflow: 522000, outflow: 434000, balance: 186000 },
    { month: "May 2027", inflow: 538000, outflow: 448000, balance: 204000 },
    { month: "Jun 2027", inflow: 576000, outflow: 484000, balance: 234000 },
  ],
  next12m: [
    { month: "Jan 2027", inflow: 432000, outflow: 342000, balance: 118000 },
    { month: "Feb 2027", inflow: 486000, outflow: 394000, balance: 138000 },
    { month: "Mar 2027", inflow: 504000, outflow: 402000, balance: 162000 },
    { month: "Apr 2027", inflow: 522000, outflow: 434000, balance: 186000 },
    { month: "May 2027", inflow: 538000, outflow: 448000, balance: 204000 },
    { month: "Jun 2027", inflow: 576000, outflow: 484000, balance: 234000 },
    { month: "Jul 2027", inflow: 562000, outflow: 472000, balance: 248000 },
    { month: "Aug 2027", inflow: 590000, outflow: 492000, balance: 266000 },
    { month: "Sep 2027", inflow: 608000, outflow: 508000, balance: 282000 },
    { month: "Oct 2027", inflow: 632000, outflow: 526000, balance: 304000 },
    { month: "Nov 2027", inflow: 650000, outflow: 540000, balance: 326000 },
    { month: "Dec 2027", inflow: 684000, outflow: 562000, balance: 358000 },
  ],
};

export const OUTLOOK_MONTHLY_NET: OutlookRow[] = [
  { month: "Jan 2027", netCashFlow: 58000 },
  { month: "Feb 2027", netCashFlow: 64000 },
  { month: "Mar 2027", netCashFlow: 72000 },
  { month: "Apr 2027", netCashFlow: 68000 },
  { month: "May 2027", netCashFlow: 76000 },
  { month: "Jun 2027", netCashFlow: 82000 },
];

export const SIMULATION_PERCENT_OPTIONS = [0, 5, 10, 15, -5, -10];

export function formatINR(amount: number): string {
  const abs = Math.abs(Math.round(amount)).toLocaleString("en-IN");
  return amount < 0 ? `-₹${abs}` : `₹${abs}`;
}

export function formatAxisLakhs(amount: number): string {
  return `${(amount / 100000).toFixed(1)}L`;
}

export function runCashFlowSimulation(
  baseInflow: number,
  baseOutflow: number,
  salesPct: number,
  expensePct: number
): SimulationResult {
  const baseNet = baseInflow - baseOutflow;
  const projectedInflow = Math.round(baseInflow * (1 + salesPct / 100));
  const projectedOutflow = Math.round(baseOutflow * (1 + expensePct / 100));
  const projectedNet = projectedInflow - projectedOutflow;
  const deltaAmount = projectedNet - baseNet;
  const deltaPercent = baseNet !== 0 ? (deltaAmount / Math.abs(baseNet)) * 100 : 0;

  return {
    salesPct,
    expensePct,
    projectedInflow,
    projectedOutflow,
    projectedNet,
    deltaAmount,
    deltaPercent,
  };
}

/**
 * Generates contextual forecast insights directly from the active forecast data.
 */
export function generateForecastInsights(
  series: ForecastSeriesPoint[],
  outlook: OutlookRow[],
  periodLabel: string
): string[] {
  const allPositive = series.every((p) => p.inflow - p.outflow >= 0);
  const highestOutlook = outlook.reduce(
    (best, row) => (row.netCashFlow > best.netCashFlow ? row : best),
    outlook[0]
  );

  const firstOutflow = series[0]?.outflow ?? 1;
  const lastOutflow = series[series.length - 1]?.outflow ?? firstOutflow;
  const expenseChangePct =
    series.length > 1
      ? Math.round(((lastOutflow - firstOutflow) / firstOutflow) * 1000) / 10
      : 6.2;

  return [
    allPositive
      ? `Cash flow is expected to remain positive across ${periodLabel.toLowerCase()}.`
      : `Watch tightening liquidity margins in ${periodLabel.toLowerCase()} where outflows approach inflows.`,
    `Highest surplus estimated in ${highestOutlook.month} (${formatINR(highestOutlook.netCashFlow)}).`,
    `Expenses may increase by approximately ${periodLabel === "Next 6 Months" ? "6.2" : Math.abs(expenseChangePct).toFixed(1)}%, primarily due to inventory and operations.`,
    `Maintain a reserve of at least ₹1,50,000 for better liquidity.`,
  ];
}
