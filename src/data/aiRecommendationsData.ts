import { BusinessDataset } from "./dashboardData";

export type RecBadgeType =
  | "High Impact"
  | "Cost Saving"
  | "Growth"
  | "Efficiency"
  | "Risk Control";

export type RecIconKey =
  | "trending"
  | "expense"
  | "marketing"
  | "inventory"
  | "shield";

export interface AIRecommendation {
  id: string;
  title: string;
  description: string;
  badge: RecBadgeType;
  icon: RecIconKey;
  priorityRank: number;
  salesLiftPct: number; // additive % applied to baseline sales
  expenseDeltaPct: number; // additive % applied to baseline expenses (negative = saving)
  cashFlowBonus: number; // additional INR working capital effect
  estimatedImpactText: string;
  explanation: string;
  suggestedAction: string;
  supportingMetrics: { label: string; value: string }[];
}

export interface ImpactBarDatum {
  metric: string;
  current: number; // Lakhs
  projected: number; // Lakhs
  currentLabel: string;
  projectedLabel: string;
  currentRaw: number;
  projectedRaw: number;
}

export interface RecommendationEngineResult {
  businessHealthLabel: "Excellent" | "Good" | "Needs Attention";
  riskLevel: "Low" | "Medium" | "High";
  recommendations: AIRecommendation[];
  chartData: ImpactBarDatum[];
  projectedSales: number;
  projectedExpenses: number;
  projectedProfit: number;
  projectedCashFlow: number;
  profitLiftPct: number;
  salesLiftTotalPct: number;
  usingAppliedSubset: boolean;
}

export const APPLIED_RECS_STORAGE_KEY = "cashflow-applied-ai-recs-v1";

export function formatINR(amount: number): string {
  const abs = Math.abs(Math.round(amount)).toLocaleString("en-IN");
  return amount < 0 ? `-₹${abs}` : `₹${abs}`;
}

export function formatLakhs(amount: number): string {
  const sign = amount < 0 ? "-" : "";
  return `${sign}₹${(Math.abs(amount) / 100000).toFixed(2)}L`;
}

/**
 * Rule-based financial recommendation generator driven by the active business metrics.
 */
export function generateRecommendations(
  business: BusinessDataset,
  appliedIds: string[]
): RecommendationEngineResult {
  const baseSales = business.kpis.sales.raw;
  const baseExpenses = business.kpis.expenses.raw;
  const baseProfit = baseSales - baseExpenses;
  const forecastBase =
    business.forecast[1]?.value !== undefined
      ? Math.round(business.forecast[1].value * 100000)
      : Math.round(baseProfit * 1.15);
  const baseCashFlow = Math.max(baseProfit, forecastBase);

  const expenseRatio = baseSales > 0 ? (baseExpenses / baseSales) * 100 : 80;
  const marginPct = baseSales > 0 ? (baseProfit / baseSales) * 100 : 19;
  const riskLevel = business.kpis.risk.level;

  const riskSeverityBoost = riskLevel === "High" ? 1 : riskLevel === "Medium" ? 2 : 3;

  const recs: AIRecommendation[] = [
    {
      id: `${business.id}-rec-top-products`,
      title: "Increase High-Performing Products",
      description:
        "Boost stock and promotion for products with consistent sales growth.",
      badge: "High Impact",
      icon: "trending",
      priorityRank: 1,
      salesLiftPct: 5.5,
      expenseDeltaPct: 1.2,
      cashFlowBonus: 4000,
      estimatedImpactText: `+${formatINR(baseSales * 0.055)} monthly revenue`,
      explanation: `Current sales stand at ${formatINR(
        baseSales
      )} (${business.kpis.sales.growth} MoM). Reallocating inventory capital toward fastest-turning SKUs amplifies revenue momentum without heavy fixed overhead.`,
      suggestedAction:
        "Increase reorder allocation by 15% on the top 20% highest-margin SKUs and feature them in upcoming dealer bundles.",
      supportingMetrics: [
        { label: "Current Monthly Sales", value: formatINR(baseSales) },
        { label: "Sales Trend", value: business.kpis.sales.growth },
        { label: "Est. Revenue Uplift", value: `+${formatINR(baseSales * 0.055)}` },
      ],
    },
    {
      id: `${business.id}-rec-optimize-expenses`,
      title: "Optimize Operating Expenses",
      description:
        "Reduce non-essential expenses by 8–10% to improve margins.",
      badge: "Cost Saving",
      icon: "expense",
      priorityRank: expenseRatio > 78 ? 2 : 3,
      salesLiftPct: 0,
      expenseDeltaPct: -6.5,
      cashFlowBonus: 0,
      estimatedImpactText: `+${formatINR(baseExpenses * 0.065)} monthly savings`,
      explanation: `Operating expenses consume ${expenseRatio.toFixed(
        1
      )}% of revenue (${formatINR(
        baseExpenses
      )}). Trimming discretionary overhead and renegotiating utility/vendor rates directly expands net profit.`,
      suggestedAction:
        "Audit recurring utility and vendor contracts, consolidating duplicate software or logistics spend to capture 8–10% non-essential savings.",
      supportingMetrics: [
        { label: "Current Expenses", value: formatINR(baseExpenses) },
        { label: "Expense-to-Sales Ratio", value: `${expenseRatio.toFixed(1)}%` },
        { label: "Est. Cost Savings", value: formatINR(baseExpenses * 0.065) },
      ],
    },
    {
      id: `${business.id}-rec-marketing`,
      title: "Run a Targeted Marketing Campaign",
      description:
        "Focus on peak-demand periods to increase sales by approximately 15%.",
      badge: "Growth",
      icon: "marketing",
      priorityRank: 3,
      salesLiftPct: 7.1,
      expenseDeltaPct: 1.5,
      cashFlowBonus: 0,
      estimatedImpactText: `+${formatINR(baseSales * 0.071)} projected sales`,
      explanation: `Targeted peak-demand promotions capture high-intent buyers while protecting acquisition cost. Paired with top-product focus, total modeled sales lift reaches +12.6%.`,
      suggestedAction:
        "Schedule focused email, WhatsApp, and B2B outreach campaigns during peak mid-month and month-end ordering windows.",
      supportingMetrics: [
        { label: "Current Net Margin", value: `${marginPct.toFixed(1)}%` },
        { label: "Est. Sales Lift", value: "+7.1% blended" },
        { label: "Projected Campaign Cost", value: formatINR(baseExpenses * 0.015) },
      ],
    },
    {
      id: `${business.id}-rec-inventory`,
      title: "Improve Inventory Planning",
      description:
        "Maintain optimal stock levels to avoid overstock and stockouts.",
      badge: "Efficiency",
      icon: "inventory",
      priorityRank: 4,
      salesLiftPct: 0,
      expenseDeltaPct: -4.0,
      cashFlowBonus: 12000,
      estimatedImpactText: `+${formatINR(baseExpenses * 0.04 + 12000)} cash freed`,
      explanation: `Right-sizing safety stock trims holding cost and releases tied-up working capital into operating cash flow while preventing lost revenue from stockouts.`,
      suggestedAction:
        "Set automated reorder thresholds tied to 30-day rolling demand velocity and clear slow-moving batches quarterly.",
      supportingMetrics: [
        { label: "Holding Cost Reduction", value: formatINR(baseExpenses * 0.04) },
        { label: "Working Capital Freed", value: formatINR(12000) },
        { label: "Stockout Risk Target", value: "< 3.0%" },
      ],
    },
    {
      id: `${business.id}-rec-risk-buffer`,
      title: "Build a Risk Buffer",
      description:
        "Maintain a reserve for the next three months to handle possible cash gaps.",
      badge: "Risk Control",
      icon: "shield",
      priorityRank: riskSeverityBoost === 1 ? 1 : 5,
      salesLiftPct: 0,
      expenseDeltaPct: 0,
      cashFlowBonus: 10000,
      estimatedImpactText: `${riskLevel} → Low risk cushion`,
      explanation: `With Financial Risk currently rated ${riskLevel}, setting aside a dedicated 3-month liquidity buffer shields payroll and supplier obligations during seasonal dips.`,
      suggestedAction:
        "Automatically sweep 10–15% of monthly surplus profit into a dedicated reserve account until 3 months of fixed costs are covered.",
      supportingMetrics: [
        { label: "Current Risk Level", value: riskLevel },
        { label: "Monthly Reserve Target", value: formatINR(baseProfit * 0.15) },
        { label: "Liquidity Note", value: business.kpis.risk.scoreNote },
      ],
    },
  ];
  recs.sort((a, b) => a.priorityRank - b.priorityRank);

  // If user has applied specific actions, reflect them; otherwise preview the full AI plan
  const activeApplied = recs.filter((r) => appliedIds.includes(r.id));
  const usingAppliedSubset = activeApplied.length > 0;
  const modeledSet = usingAppliedSubset ? activeApplied : recs;

  const salesLiftTotalPct = modeledSet.reduce((sum, r) => sum + r.salesLiftPct, 0);
  const expenseDeltaTotalPct = modeledSet.reduce((sum, r) => sum + r.expenseDeltaPct, 0);
  const totalCashFlowBonus = modeledSet.reduce((sum, r) => sum + r.cashFlowBonus, 0);

  const projectedSales = Math.round(baseSales * (1 + salesLiftTotalPct / 100));
  const projectedExpenses = Math.round(baseExpenses * (1 + expenseDeltaTotalPct / 100));
  const projectedProfit = projectedSales - projectedExpenses;
  const projectedCashFlow =
    baseCashFlow + (projectedProfit - baseProfit) + totalCashFlowBonus;

  const profitLiftPct =
    baseProfit !== 0 ? ((projectedProfit - baseProfit) / Math.abs(baseProfit)) * 100 : 0;

  const businessHealthLabel: RecommendationEngineResult["businessHealthLabel"] =
    business.baseHealthScore >= 85
      ? "Excellent"
      : business.baseHealthScore >= 70
      ? "Good"
      : "Needs Attention";

  const chartData: ImpactBarDatum[] = [
    {
      metric: "Sales",
      current: Number((baseSales / 100000).toFixed(2)),
      projected: Number((projectedSales / 100000).toFixed(2)),
      currentLabel: formatLakhs(baseSales),
      projectedLabel: formatLakhs(projectedSales),
      currentRaw: baseSales,
      projectedRaw: projectedSales,
    },
    {
      metric: "Expenses",
      current: Number((baseExpenses / 100000).toFixed(2)),
      projected: Number((projectedExpenses / 100000).toFixed(2)),
      currentLabel: formatLakhs(baseExpenses),
      projectedLabel: formatLakhs(projectedExpenses),
      currentRaw: baseExpenses,
      projectedRaw: projectedExpenses,
    },
    {
      metric: "Net Profit",
      current: Number((baseProfit / 100000).toFixed(2)),
      projected: Number((projectedProfit / 100000).toFixed(2)),
      currentLabel: formatLakhs(baseProfit),
      projectedLabel: formatLakhs(projectedProfit),
      currentRaw: baseProfit,
      projectedRaw: projectedProfit,
    },
    {
      metric: "Cash Flow",
      current: Number((baseCashFlow / 100000).toFixed(2)),
      projected: Number((projectedCashFlow / 100000).toFixed(2)),
      currentLabel: formatLakhs(baseCashFlow),
      projectedLabel: formatLakhs(projectedCashFlow),
      currentRaw: baseCashFlow,
      projectedRaw: projectedCashFlow,
    },
  ];

  return {
    businessHealthLabel,
    riskLevel,
    recommendations: recs,
    chartData,
    projectedSales,
    projectedExpenses,
    projectedProfit,
    projectedCashFlow,
    profitLiftPct,
    salesLiftTotalPct,
    usingAppliedSubset,
  };
}
