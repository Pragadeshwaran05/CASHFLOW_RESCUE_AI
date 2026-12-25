export type NavSectionId =
  | "dashboard"
  | "business-profile"
  | "financial-data"
  | "sales-expenses"
  | "cash-flow-forecast"
  | "risk-prediction"
  | "anomaly-detection"
  | "business-simulator"
  | "ai-recommendations"
  | "financial-reports"
  | "notifications"
  | "settings";

export type TimeframeKey = "3m" | "6m" | "12m";

export interface TrendPoint {
  month: string;
  sales: number; // in Lakhs
  expenses: number; // in Lakhs
}

export interface ForecastPoint {
  month: string;
  value: number; // in Lakhs
  label: string;
  isActual: boolean;
}

export interface InsightDetail {
  id: string;
  title: string;
  summary: string;
  severity: "warning" | "info" | "positive";
  impact: string;
  drivers: { label: string; delta: string; note: string }[];
  nextSteps: string[];
}

export interface RecommendationItem {
  id: string;
  text: string;
  category: string;
  estimatedImpact: string;
  healthBoost: number;
}

export interface HealthIndicator {
  id: string;
  label: string;
  status: "good" | "warning" | "critical";
  detail: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  description: string;
  time: string;
  type: "warning" | "info" | "success";
  read: boolean;
}

export interface AnomalyItem {
  id: string;
  date: string;
  category: string;
  amount: string;
  variance: string;
  severity: "High" | "Medium" | "Low";
  note: string;
}

export interface BusinessDataset {
  id: string;
  name: string;
  industry: string;
  location: string;
  gstId: string;
  currency: string;
  kpis: {
    sales: { value: string; raw: number; growth: string; positive: boolean; label: string };
    expenses: { value: string; raw: number; growth: string; positive: boolean; label: string };
    profit: { value: string; raw: number; growth: string; positive: boolean; label: string };
    risk: {
      level: "Low" | "Medium" | "High";
      previous: string;
      scoreNote: string;
    };
  };
  trends: Record<TimeframeKey, TrendPoint[]>;
  forecast: ForecastPoint[];
  insight: InsightDetail;
  recommendations: RecommendationItem[];
  baseHealthIndicators: HealthIndicator[];
  baseHealthScore: number;
  anomalies: AnomalyItem[];
}

export const BUSINESS_DATASETS: BusinessDataset[] = [
  {
    id: "apex-supply",
    name: "Apex Supply & Distribution",
    industry: "Wholesale & Distribution",
    location: "Bengaluru, KA",
    gstId: "29AABCA4812F1Z5",
    currency: "INR (₹)",
    kpis: {
      sales: { value: "₹4,85,000", raw: 485000, growth: "+6.8%", positive: true, label: "vs last month" },
      expenses: { value: "₹3,92,000", raw: 392000, growth: "+8.4%", positive: false, label: "vs last month" },
      profit: { value: "₹93,000", raw: 93000, growth: "+2.1%", positive: true, label: "vs last month" },
      risk: { level: "Medium", previous: "Improved from High", scoreNote: "Liquidity buffer covers 2.4 months" },
    },
    trends: {
      "3m": [
        { month: "Oct", sales: 4.82, expenses: 3.85 },
        { month: "Nov", sales: 4.72, expenses: 3.82 },
        { month: "Dec", sales: 5.15, expenses: 4.18 },
      ],
      "6m": [
        { month: "Jul", sales: 3.72, expenses: 3.04 },
        { month: "Aug", sales: 4.46, expenses: 3.60 },
        { month: "Sep", sales: 4.22, expenses: 3.36 },
        { month: "Oct", sales: 4.82, expenses: 3.85 },
        { month: "Nov", sales: 4.72, expenses: 3.82 },
        { month: "Dec", sales: 5.15, expenses: 4.18 },
      ],
      "12m": [
        { month: "Jan", sales: 3.20, expenses: 2.68 },
        { month: "Feb", sales: 3.38, expenses: 2.74 },
        { month: "Mar", sales: 3.55, expenses: 2.90 },
        { month: "Apr", sales: 3.48, expenses: 2.86 },
        { month: "May", sales: 3.64, expenses: 2.98 },
        { month: "Jun", sales: 3.80, expenses: 3.08 },
        { month: "Jul", sales: 3.72, expenses: 3.04 },
        { month: "Aug", sales: 4.46, expenses: 3.60 },
        { month: "Sep", sales: 4.22, expenses: 3.36 },
        { month: "Oct", sales: 4.82, expenses: 3.85 },
        { month: "Nov", sales: 4.72, expenses: 3.82 },
        { month: "Dec", sales: 5.15, expenses: 4.18 },
      ],
    },
    forecast: [
      { month: "Jan", value: 1.02, label: "₹1.02L", isActual: true },
      { month: "Feb", value: 1.08, label: "₹1.08L", isActual: true },
      { month: "Mar", value: 1.15, label: "₹1.15L", isActual: false },
      { month: "Apr", value: 1.21, label: "₹1.21L", isActual: false },
    ],
    insight: {
      id: "margin-compression",
      title: "Profit margin is reducing",
      summary: "Expenses increased by 8.4%, mainly due to inventory and utilities.",
      severity: "warning",
      impact: "Estimated −1.8% net margin pressure (~₹14,200/month)",
      drivers: [
        {
          label: "Inventory Restocking Cost",
          delta: "+11.2%",
          note: "Slow-moving SKU stock accumulated over the last 6 weeks.",
        },
        {
          label: "Utility & Cold Storage Bills",
          delta: "+₹8,000/mo",
          note: "Peak-hour energy tariffs lifted monthly operating overhead.",
        },
        {
          label: "Vendor Freight Surcharges",
          delta: "+4.6%",
          note: "Spot logistics bookings replaced fixed weekly carrier rates.",
        },
      ],
      nextSteps: [
        "Clear slow-moving inventory lines with a targeted 10% bundle discount.",
        "Lock in quarterly supplier pricing to remove spot freight volatility.",
        "Audit peak-load utility schedules to save ₹6,500–₹8,000 per month.",
      ],
    },
    recommendations: [
      {
        id: "rec-inv",
        text: "Reduce slow-moving inventory by 20%.",
        category: "Working Capital",
        estimatedImpact: "+₹24,000 cash freed",
        healthBoost: 3,
      },
      {
        id: "rec-sup",
        text: "Negotiate better supplier rates.",
        category: "Procurement",
        estimatedImpact: "−4.5% unit cost",
        healthBoost: 3,
      },
      {
        id: "rec-util",
        text: "Control utility expenses (↑ ~ ₹8,000/month).",
        category: "Operations",
        estimatedImpact: "+₹8,000/mo saved",
        healthBoost: 2,
      },
    ],
    baseHealthIndicators: [
      { id: "sales", label: "Sales Trend", status: "good", detail: "Consistent +6.8% MoM growth" },
      { id: "expense", label: "Expense Control", status: "good", detail: "Within quarterly ceiling" },
      { id: "cashflow", label: "Cash Flow", status: "good", detail: "Positive projected inflow" },
      { id: "risk", label: "Risk Level", status: "warning", detail: "Medium — monitor inventory" },
    ],
    baseHealthScore: 78,
    anomalies: [
      {
        id: "an-1",
        date: "2026-12-19",
        category: "Utilities",
        amount: "₹28,400",
        variance: "+38%",
        severity: "High",
        note: "Unusual spike compared to ₹20,500 3-month rolling average.",
      },
      {
        id: "an-2",
        date: "2026-12-14",
        category: "Inventory Purchase",
        amount: "₹1,14,000",
        variance: "+22%",
        severity: "Medium",
        note: "Duplicate restock order flagged across two suppliers.",
      },
      {
        id: "an-3",
        date: "2026-12-08",
        category: "Shipping & Freight",
        amount: "₹16,850",
        variance: "+14%",
        severity: "Low",
        note: "Off-contract express dispatch fee detected.",
      },
    ],
  },
  {
    id: "meridian-logistics",
    name: "Meridian Logistics Pvt Ltd",
    industry: "Supply Chain & Freight",
    location: "Pune, MH",
    gstId: "27AABCM9124K1Z2",
    currency: "INR (₹)",
    kpis: {
      sales: { value: "₹7,40,000", raw: 740000, growth: "+11.4%", positive: true, label: "vs last month" },
      expenses: { value: "₹5,18,000", raw: 518000, growth: "+3.2%", positive: false, label: "vs last month" },
      profit: { value: "₹2,22,000", raw: 222000, growth: "+14.8%", positive: true, label: "vs last month" },
      risk: { level: "Low", previous: "Steady from last quarter", scoreNote: "Liquidity buffer covers 4.1 months" },
    },
    trends: {
      "3m": [
        { month: "Oct", sales: 6.72, expenses: 4.98 },
        { month: "Nov", sales: 6.95, expenses: 5.04 },
        { month: "Dec", sales: 7.40, expenses: 5.18 },
      ],
      "6m": [
        { month: "Jul", sales: 5.80, expenses: 4.60 },
        { month: "Aug", sales: 6.12, expenses: 4.72 },
        { month: "Sep", sales: 6.45, expenses: 4.86 },
        { month: "Oct", sales: 6.72, expenses: 4.98 },
        { month: "Nov", sales: 6.95, expenses: 5.04 },
        { month: "Dec", sales: 7.40, expenses: 5.18 },
      ],
      "12m": [
        { month: "Jan", sales: 5.10, expenses: 4.20 },
        { month: "Feb", sales: 5.25, expenses: 4.28 },
        { month: "Mar", sales: 5.40, expenses: 4.35 },
        { month: "Apr", sales: 5.52, expenses: 4.42 },
        { month: "May", sales: 5.65, expenses: 4.48 },
        { month: "Jun", sales: 5.74, expenses: 4.55 },
        { month: "Jul", sales: 5.80, expenses: 4.60 },
        { month: "Aug", sales: 6.12, expenses: 4.72 },
        { month: "Sep", sales: 6.45, expenses: 4.86 },
        { month: "Oct", sales: 6.72, expenses: 4.98 },
        { month: "Nov", sales: 6.95, expenses: 5.04 },
        { month: "Dec", sales: 7.40, expenses: 5.18 },
      ],
    },
    forecast: [
      { month: "Jan", value: 2.28, label: "₹2.28L", isActual: true },
      { month: "Feb", value: 2.42, label: "₹2.42L", isActual: true },
      { month: "Mar", value: 2.60, label: "₹2.60L", isActual: false },
      { month: "Apr", value: 2.74, label: "₹2.74L", isActual: false },
    ],
    insight: {
      id: "fleet-efficiency",
      title: "Strong margin expansion",
      summary: "Operating leverage lifted net profit by 14.8% as route utilization improved.",
      severity: "positive",
      impact: "Projected +₹32,000/month surplus cash reserve",
      drivers: [
        { label: "Route Consolidation", delta: "+9.4%", note: "Fewer empty return trips lowered fuel spend." },
        { label: "Retainer Contracts", delta: "+16.0%", note: "Recurring B2B shipments stabilized inflows." },
        { label: "On-Time Collections", delta: "−6 days", note: "Average receivable cycle dropped to 18 days." },
      ],
      nextSteps: [
        "Reinvest 30% of surplus into automated dispatch scheduling.",
        "Pre-pay annual fleet insurance for a 6% early-payment discount.",
        "Maintain current credit limit policies for new B2B accounts.",
      ],
    },
    recommendations: [
      { id: "m-1", text: "Shift 25% of spot fuel purchases to fleet card rebates.", category: "Operations", estimatedImpact: "+₹14,000/mo", healthBoost: 2 },
      { id: "m-2", text: "Extend early-pay discount to top 5 enterprise clients.", category: "Receivables", estimatedImpact: "−4 DSO days", healthBoost: 2 },
      { id: "m-3", text: "Allocate surplus reserve into short-term liquid treasury.", category: "Treasury", estimatedImpact: "+6.5% yield", healthBoost: 1 },
    ],
    baseHealthIndicators: [
      { id: "sales", label: "Sales Trend", status: "good", detail: "Strong +11.4% MoM expansion" },
      { id: "expense", label: "Expense Control", status: "good", detail: "Costs growing slower than revenue" },
      { id: "cashflow", label: "Cash Flow", status: "good", detail: "4.1 months operating runway" },
      { id: "risk", label: "Risk Level", status: "good", detail: "Low — diversified contracts" },
    ],
    baseHealthScore: 88,
    anomalies: [
      { id: "ma-1", date: "2026-12-16", category: "Fuel Surcharge", amount: "₹44,200", variance: "+9%", severity: "Low", note: "Minor regional diesel rate adjustment." },
    ],
  },
  {
    id: "vertex-mfg",
    name: "Vertex Components Ltd",
    industry: "Light Manufacturing",
    location: "Chennai, TN",
    gstId: "33AABCV3309D1Z8",
    currency: "INR (₹)",
    kpis: {
      sales: { value: "₹3,62,000", raw: 362000, growth: "+1.9%", positive: true, label: "vs last month" },
      expenses: { value: "₹3,24,000", raw: 324000, growth: "+12.6%", positive: false, label: "vs last month" },
      profit: { value: "₹38,000", raw: 38000, growth: "−18.4%", positive: false, label: "vs last month" },
      risk: { level: "High", previous: "Escalated from Medium", scoreNote: "Liquidity buffer covers 1.1 months" },
    },
    trends: {
      "3m": [
        { month: "Oct", sales: 3.68, expenses: 2.94 },
        { month: "Nov", sales: 3.55, expenses: 2.88 },
        { month: "Dec", sales: 3.62, expenses: 3.24 },
      ],
      "6m": [
        { month: "Jul", sales: 3.45, expenses: 2.75 },
        { month: "Aug", sales: 3.52, expenses: 2.80 },
        { month: "Sep", sales: 3.60, expenses: 2.84 },
        { month: "Oct", sales: 3.68, expenses: 2.94 },
        { month: "Nov", sales: 3.55, expenses: 2.88 },
        { month: "Dec", sales: 3.62, expenses: 3.24 },
      ],
      "12m": [
        { month: "Jan", sales: 3.25, expenses: 2.58 },
        { month: "Feb", sales: 3.30, expenses: 2.62 },
        { month: "Mar", sales: 3.42, expenses: 2.70 },
        { month: "Apr", sales: 3.36, expenses: 2.68 },
        { month: "May", sales: 3.48, expenses: 2.74 },
        { month: "Jun", sales: 3.50, expenses: 2.78 },
        { month: "Jul", sales: 3.45, expenses: 2.75 },
        { month: "Aug", sales: 3.52, expenses: 2.80 },
        { month: "Sep", sales: 3.60, expenses: 2.84 },
        { month: "Oct", sales: 3.68, expenses: 2.94 },
        { month: "Nov", sales: 3.55, expenses: 2.88 },
        { month: "Dec", sales: 3.62, expenses: 3.24 },
      ],
    },
    forecast: [
      { month: "Jan", value: 0.42, label: "₹0.42L", isActual: true },
      { month: "Feb", value: 0.48, label: "₹0.48L", isActual: true },
      { month: "Mar", value: 0.62, label: "₹0.62L", isActual: false },
      { month: "Apr", value: 0.78, label: "₹0.78L", isActual: false },
    ],
    insight: {
      id: "liquidity-crunch",
      title: "Cash cushion below target",
      summary: "Raw material cost inflation squeezed profit down 18.4% month over month.",
      severity: "warning",
      impact: "Potential ₹45,000 short-term working capital gap in 6 weeks",
      drivers: [
        { label: "Alloy Material Prices", delta: "+15.4%", note: "Spot market procurement drove unit cost surge." },
        { label: "Overdue Invoices", delta: "₹1,12,000", note: "Three accounts are past 45-day credit terms." },
        { label: "Machine Maintenance", delta: "+₹19,500", note: "Unscheduled downtime repair bill this month." },
      ],
      nextSteps: [
        "Trigger automated reminders on all invoices overdue > 30 days.",
        "Pause non-essential equipment upgrades until buffer exceeds 2 months.",
        "Renegotiate credit window from Net-30 to Net-45 with top suppliers.",
      ],
    },
    recommendations: [
      { id: "v-1", text: "Collect ₹1.12L in overdue receivables immediately.", category: "Cash Flow", estimatedImpact: "+₹1.12L inflow", healthBoost: 6 },
      { id: "v-2", text: "Hedge raw material rates via quarterly contracts.", category: "Procurement", estimatedImpact: "−7.2% cost", healthBoost: 4 },
      { id: "v-3", text: "Defer discretionary capex for 60 days.", category: "Liquidity", estimatedImpact: "+₹35,000 buffer", healthBoost: 4 },
    ],
    baseHealthIndicators: [
      { id: "sales", label: "Sales Trend", status: "good", detail: "Modest +1.9% positive trend" },
      { id: "expense", label: "Expense Control", status: "warning", detail: "Costs jumped +12.6% MoM" },
      { id: "cashflow", label: "Cash Flow", status: "warning", detail: "1.1 months runway — act soon" },
      { id: "risk", label: "Risk Level", status: "critical", detail: "High — follow recovery plan" },
    ],
    baseHealthScore: 61,
    anomalies: [
      { id: "va-1", date: "2026-12-21", category: "Raw Materials", amount: "₹1,42,000", variance: "+41%", severity: "High", note: "Emergency spot procurement outside approved contract." },
      { id: "va-2", date: "2026-12-12", category: "Maintenance", amount: "₹34,500", variance: "+64%", severity: "High", note: "Unplanned CNC spindle repair." },
    ],
  },
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: "n-1",
    title: "Profit Margin Alert",
    description: "Expenses increased by 8.4% vs last month, driven by inventory and utilities.",
    time: "12 mins ago",
    type: "warning",
    read: false,
  },
  {
    id: "n-2",
    title: "AI Cash Flow Forecast Updated",
    description: "April inflow projection revised upward to ₹1.21L (+5.2% vs March).",
    time: "2 hours ago",
    type: "info",
    read: false,
  },
  {
    id: "n-3",
    title: "Anomaly Detected in Utilities",
    description: "Utility spend spike (+38%) flagged on Dec 19 for review.",
    time: "Yesterday",
    type: "warning",
    read: false,
  },
];

export const REPORT_TEMPLATES = [
  { id: "rep-pl", title: "Monthly Profit & Loss Statement", period: "December 2026", size: "1.4 MB PDF", status: "Ready" },
  { id: "rep-cf", title: "90-Day Cash Flow Forecast Report", period: "Q1 2027 Projection", size: "980 KB PDF", status: "Ready" },
  { id: "rep-risk", title: "AI Risk & Anomaly Audit Summary", period: "H2 2026", size: "1.1 MB PDF", status: "Ready" },
  { id: "rep-tax", title: "Expense Category & GST Export", period: "December 2026", size: "420 KB CSV", status: "Ready" },
];
