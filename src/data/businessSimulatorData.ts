import { BusinessDataset } from "./dashboardData";

export type ScenarioKey =
  | "sales-growth"
  | "expense-reduction"
  | "price-increase"
  | "marketing-investment"
  | "business-expansion";

export type SimPeriodKey = "3m" | "6m" | "12m";

export interface ScenarioPreset {
  key: ScenarioKey;
  label: string;
  salesPct: number;
  expensePct: number;
  summary: string;
}

export interface SimComparisonDatum {
  metric: string;
  current: number; // Lakhs
  simulated: number; // Lakhs
  currentLabel: string;
  simulatedLabel: string;
  currentRaw: number;
  simulatedRaw: number;
}

export interface SimulationOutput {
  scenarioLabel: string;
  periodLabel: string;
  salesPct: number;
  expensePct: number;
  baseSales: number;
  baseExpenses: number;
  baseProfit: number;
  baseCashFlow: number;
  simSales: number;
  simExpenses: number;
  simProfit: number;
  simCashFlow: number;
  profitGrowthPct: number;
  cashFlowGrowthPct: number;
  recommendationTitle: string;
  recommendationTone: "positive" | "warning" | "negative";
  recommendationReason: string;
  chartData: SimComparisonDatum[];
}

export const SCENARIO_PRESETS: ScenarioPreset[] = [
  {
    key: "sales-growth",
    label: "Sales Growth",
    salesPct: 20,
    expensePct: 10,
    summary: "Expand top-line revenue while keeping variable operating cost increases modest.",
  },
  {
    key: "expense-reduction",
    label: "Expense Reduction",
    salesPct: 0,
    expensePct: -15,
    summary: "Trim overhead, optimize vendor contracts, and remove non-essential spending.",
  },
  {
    key: "price-increase",
    label: "Price Increase",
    salesPct: 12,
    expensePct: 2,
    summary: "Adjust unit pricing upward on high-margin SKUs with minimal cost impact.",
  },
  {
    key: "marketing-investment",
    label: "Marketing Investment",
    salesPct: 25,
    expensePct: 16,
    summary: "Increase acquisition spend across targeted channels to accelerate demand.",
  },
  {
    key: "business-expansion",
    label: "Business Expansion",
    salesPct: 35,
    expensePct: 26,
    summary: "Scale into new distribution territories or add additional capacity.",
  },
];

export const SIM_PERIOD_OPTIONS: {
  key: SimPeriodKey;
  label: string;
  salesFactor: number;
  expenseFactor: number;
}[] = [
  { key: "3m", label: "Next 3 Months", salesFactor: 1.0, expenseFactor: 1.0 },
  { key: "6m", label: "Next 6 Months", salesFactor: 1.0, expenseFactor: 1.0 },
  { key: "12m", label: "Next 12 Months", salesFactor: 1.04, expenseFactor: 0.98 },
];

export function formatINR(amount: number): string {
  const abs = Math.abs(Math.round(amount)).toLocaleString("en-IN");
  return amount < 0 ? `-₹${abs}` : `₹${abs}`;
}

export function formatLakhsLabel(amount: number): string {
  const sign = amount < 0 ? "-" : "";
  return `${sign}₹${(Math.abs(amount) / 100000).toFixed(2)}L`;
}

export function computeBusinessSimulation(
  business: BusinessDataset,
  scenarioKey: ScenarioKey,
  salesPct: number,
  expensePct: number,
  periodKey: SimPeriodKey
): SimulationOutput {
  const preset =
    SCENARIO_PRESETS.find((s) => s.key === scenarioKey) ?? SCENARIO_PRESETS[0];
  const period =
    SIM_PERIOD_OPTIONS.find((p) => p.key === periodKey) ?? SIM_PERIOD_OPTIONS[1];

  const baseSales = business.kpis.sales.raw;
  const baseExpenses = business.kpis.expenses.raw;
  const baseProfit = baseSales - baseExpenses;
  // Derive baseline monthly operating cash flow from forecast February value or fallback ratio
  const forecastCashFlow =
    business.forecast[1]?.value !== undefined
      ? Math.round(business.forecast[1].value * 100000)
      : Math.round(baseProfit * 1.15);
  const baseCashFlow = Math.max(baseProfit, forecastCashFlow);

  const simSales = Math.round(
    baseSales * (1 + salesPct / 100) * period.salesFactor
  );
  const simExpenses = Math.round(
    baseExpenses * (1 + expensePct / 100) * period.expenseFactor
  );
  const simProfit = simSales - simExpenses;
  const profitDelta = simProfit - baseProfit;
  const simCashFlow = baseCashFlow + profitDelta;

  const profitGrowthPct =
    baseProfit !== 0 ? (profitDelta / Math.abs(baseProfit)) * 100 : 0;
  const cashFlowGrowthPct =
    baseCashFlow !== 0
      ? ((simCashFlow - baseCashFlow) / Math.abs(baseCashFlow)) * 100
      : 0;

  let recommendationTitle: string;
  let recommendationTone: "positive" | "warning" | "negative";
  let recommendationReason: string;

  if (simProfit <= 0 || simCashFlow <= 0) {
    recommendationTitle = `Reconsider ${preset.label}`;
    recommendationTone = "negative";
    recommendationReason = `This scenario reduces operating profit to ${formatINR(
      simProfit
    )} and pressures liquidity. Lower expenses or boost sales targets before proceeding.`;
  } else if (profitGrowthPct >= 20 && cashFlowGrowthPct >= 15) {
    recommendationTitle = `Proceed with ${preset.label}`;
    recommendationTone = "positive";
    recommendationReason = `Strong upside: net profit expands by ${profitGrowthPct.toFixed(
      1
    )}% and operating cash flow improves by ${cashFlowGrowthPct.toFixed(
      1
    )}% over ${period.label.toLowerCase()}.`;
  } else if (profitGrowthPct >= 0) {
    recommendationTitle = `Refine ${preset.label} Strategy`;
    recommendationTone = "warning";
    recommendationReason = `Moderate gain of ${profitGrowthPct.toFixed(
      1
    )}% in net profit. Tightening expenses by an extra 3–5% would meaningfully boost cash reserves.`;
  } else {
    recommendationTitle = `Pause ${preset.label} Plan`;
    recommendationTone = "warning";
    recommendationReason = `Projected profit drops ${Math.abs(
      profitGrowthPct
    ).toFixed(1)}% vs your current plan. Consider phasing investment gradually.`;
  }

  const chartData: SimComparisonDatum[] = [
    {
      metric: "Sales",
      current: Number((baseSales / 100000).toFixed(2)),
      simulated: Number((simSales / 100000).toFixed(2)),
      currentLabel: formatLakhsLabel(baseSales),
      simulatedLabel: formatLakhsLabel(simSales),
      currentRaw: baseSales,
      simulatedRaw: simSales,
    },
    {
      metric: "Expenses",
      current: Number((baseExpenses / 100000).toFixed(2)),
      simulated: Number((simExpenses / 100000).toFixed(2)),
      currentLabel: formatLakhsLabel(baseExpenses),
      simulatedLabel: formatLakhsLabel(simExpenses),
      currentRaw: baseExpenses,
      simulatedRaw: simExpenses,
    },
    {
      metric: "Net Profit",
      current: Number((baseProfit / 100000).toFixed(2)),
      simulated: Number((simProfit / 100000).toFixed(2)),
      currentLabel: formatLakhsLabel(baseProfit),
      simulatedLabel: formatLakhsLabel(simProfit),
      currentRaw: baseProfit,
      simulatedRaw: simProfit,
    },
    {
      metric: "Cash Flow",
      current: Number((baseCashFlow / 100000).toFixed(2)),
      simulated: Number((simCashFlow / 100000).toFixed(2)),
      currentLabel: formatLakhsLabel(baseCashFlow),
      simulatedLabel: formatLakhsLabel(simCashFlow),
      currentRaw: baseCashFlow,
      simulatedRaw: simCashFlow,
    },
  ];

  return {
    scenarioLabel: preset.label,
    periodLabel: period.label,
    salesPct,
    expensePct,
    baseSales,
    baseExpenses,
    baseProfit,
    baseCashFlow,
    simSales,
    simExpenses,
    simProfit,
    simCashFlow,
    profitGrowthPct,
    cashFlowGrowthPct,
    recommendationTitle,
    recommendationTone,
    recommendationReason,
    chartData,
  };
}
