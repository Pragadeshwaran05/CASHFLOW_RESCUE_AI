export type AnomalyTimeframeKey = "3m" | "6m" | "12m";

export type AnomalyRiskLevel = "High" | "Medium" | "Low";

export type AnomalyStatus = "Review" | "Analyzing" | "Resolved";

export interface AnomalyTrendPoint {
  month: string;
  normal: number;
  anomalies: number;
  isSpike: boolean;
  spikeNote?: string;
}

export interface RecentAnomalyItem {
  id: string;
  txId: string;
  timestamp: string;
  description: string;
  severity: "High" | "Medium";
}

export interface AnomalySourceSlice {
  name: string;
  percentage: number;
  color: string;
}

export interface AnomalyTransactionRecord {
  id: string;
  amount: number;
  type: "Expense" | "Transfer" | "Revenue";
  riskLevel: AnomalyRiskLevel;
  status: AnomalyStatus;
  timestamp: string;
  counterparty: string;
  expectedRange: string;
  variance: string;
  reason: string;
}

export const ANOMALY_TIMEFRAME_OPTIONS: { value: AnomalyTimeframeKey; label: string }[] = [
  { value: "3m", label: "Last 3 Months" },
  { value: "6m", label: "Last 6 Months" },
  { value: "12m", label: "Last 12 Months" },
];

export const ANOMALY_TREND_SERIES: Record<AnomalyTimeframeKey, AnomalyTrendPoint[]> = {
  "3m": [
    { month: "Oct", normal: 6820, anomalies: 1, isSpike: false },
    {
      month: "Nov",
      normal: 7890,
      anomalies: 4,
      isSpike: true,
      spikeNote: "4 abnormal high-value spikes flagged",
    },
    { month: "Dec", normal: 5940, anomalies: 2, isSpike: false },
  ],
  "6m": [
    { month: "Jul", normal: 5980, anomalies: 0, isSpike: false },
    {
      month: "Aug",
      normal: 7340,
      anomalies: 2,
      isSpike: true,
      spikeNote: "2 duplicate vendor billing spikes",
    },
    { month: "Sep", normal: 5920, anomalies: 0, isSpike: false },
    { month: "Oct", normal: 6820, anomalies: 1, isSpike: false },
    {
      month: "Nov",
      normal: 7890,
      anomalies: 4,
      isSpike: true,
      spikeNote: "4 abnormal high-value spikes flagged",
    },
    { month: "Dec", normal: 5940, anomalies: 2, isSpike: false },
  ],
  "12m": [
    { month: "Jan", normal: 4820, anomalies: 0, isSpike: false },
    { month: "Feb", normal: 5110, anomalies: 0, isSpike: false },
    { month: "Mar", normal: 5490, anomalies: 1, isSpike: false },
    { month: "Apr", normal: 5320, anomalies: 0, isSpike: false },
    { month: "May", normal: 5640, anomalies: 0, isSpike: false },
    { month: "Jun", normal: 5890, anomalies: 1, isSpike: false },
    { month: "Jul", normal: 5980, anomalies: 0, isSpike: false },
    {
      month: "Aug",
      normal: 7340,
      anomalies: 2,
      isSpike: true,
      spikeNote: "2 duplicate vendor billing spikes",
    },
    { month: "Sep", normal: 5920, anomalies: 0, isSpike: false },
    { month: "Oct", normal: 6820, anomalies: 1, isSpike: false },
    {
      month: "Nov",
      normal: 7890,
      anomalies: 4,
      isSpike: true,
      spikeNote: "4 abnormal high-value spikes flagged",
    },
    { month: "Dec", normal: 5940, anomalies: 2, isSpike: false },
  ],
};

export const RECENT_ANOMALIES: RecentAnomalyItem[] = [
  {
    id: "ra-1",
    txId: "TXN-10472",
    timestamp: "Dec 14, 2026 • 03:24 PM",
    description: "Unusual expense spike detected",
    severity: "High",
  },
  {
    id: "ra-2",
    txId: "TXN-10471",
    timestamp: "Dec 12, 2026 • 11:17 AM",
    description: "Abnormal transaction pattern",
    severity: "High",
  },
  {
    id: "ra-3",
    txId: "TXN-10469",
    timestamp: "Dec 10, 2026 • 09:32 PM",
    description: "Unexpected cash outflow",
    severity: "Medium",
  },
  {
    id: "ra-4",
    txId: "TXN-10465",
    timestamp: "Dec 08, 2026 • 04:21 PM",
    description: "Revenue drop anomaly",
    severity: "Medium",
  },
  {
    id: "ra-5",
    txId: "TXN-10461",
    timestamp: "Dec 04, 2026 • 06:05 PM",
    description: "Duplicate supplier invoice check",
    severity: "High",
  },
  {
    id: "ra-6",
    txId: "TXN-10458",
    timestamp: "Nov 29, 2026 • 01:48 PM",
    description: "Off-hours wire transfer flagged",
    severity: "Medium",
  },
  {
    id: "ra-7",
    txId: "TXN-10453",
    timestamp: "Nov 24, 2026 • 08:12 AM",
    description: "Utility billing variance spike",
    severity: "Medium",
  },
];

export const ANOMALY_SOURCES: AnomalySourceSlice[] = [
  { name: "Unusual Expenses", percentage: 70, color: "#3B82F6" },
  { name: "Revenue Drops", percentage: 20, color: "#A855F7" },
  { name: "Other Patterns", percentage: 10, color: "#08D9F2" },
];

export const INITIAL_ANOMALY_TRANSACTIONS: AnomalyTransactionRecord[] = [
  {
    id: "TXN-10472",
    amount: 85000,
    type: "Expense",
    riskLevel: "High",
    status: "Review",
    timestamp: "Dec 14, 2026 • 03:24 PM",
    counterparty: "Prime Industrial Supplies",
    expectedRange: "₹22,000 – ₹38,000",
    variance: "+123%",
    reason: "Purchase invoice exceeded historical 90-day supplier average by more than 2×.",
  },
  {
    id: "TXN-10471",
    amount: 42500,
    type: "Transfer",
    riskLevel: "High",
    status: "Review",
    timestamp: "Dec 12, 2026 • 11:17 AM",
    counterparty: "Unverified Beneficiary Account",
    expectedRange: "₹5,000 – ₹15,000",
    variance: "+183%",
    reason: "First-time outbound transfer above the automated approval threshold.",
  },
  {
    id: "TXN-10469",
    amount: 18200,
    type: "Expense",
    riskLevel: "Medium",
    status: "Analyzing",
    timestamp: "Dec 10, 2026 • 09:32 PM",
    counterparty: "Metro Power & Utilities",
    expectedRange: "₹9,500 – ₹12,500",
    variance: "+46%",
    reason: "After-hours payment triggered a billing frequency and amount alert.",
  },
  {
    id: "TXN-10465",
    amount: 64000,
    type: "Revenue",
    riskLevel: "Medium",
    status: "Analyzing",
    timestamp: "Dec 08, 2026 • 04:21 PM",
    counterparty: "South Zone Distributors",
    expectedRange: "₹78,000 – ₹92,000",
    variance: "-18%",
    reason: "Recurring settlement came in 18% below expected monthly contract average.",
  },
  {
    id: "TXN-10461",
    amount: 31400,
    type: "Expense",
    riskLevel: "High",
    status: "Review",
    timestamp: "Dec 04, 2026 • 06:05 PM",
    counterparty: "Rapid Freight Carriers",
    expectedRange: "₹14,000 – ₹19,000",
    variance: "+65%",
    reason: "Potential duplicate invoice matching ref #RFC-8824 posted 3 days earlier.",
  },
];

export const DETECTION_INSIGHTS: string[] = [
  "Unusual spending pattern detected in last 7 days.",
  "Revenue drop of 18% compared to previous month.",
  "Monitor high-value transactions more closely.",
];

export function formatINR(amount: number): string {
  return `₹${Math.round(amount).toLocaleString("en-IN")}`;
}

export function formatTxCount(value: number): string {
  if (value >= 1000) return `${Math.round(value / 1000)}K`;
  return String(value);
}
