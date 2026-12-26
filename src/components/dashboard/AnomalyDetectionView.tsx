"use client";

import React, { useEffect, useId, useMemo, useRef, useState } from "react";
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Clock,
  FileText,
  Lightbulb,
  PieChart as PieChartIcon,
  ShieldAlert,
  TrendingUp,
  X,
} from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ReferenceArea,
  ReferenceDot,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  ANOMALY_SOURCES,
  ANOMALY_TIMEFRAME_OPTIONS,
  ANOMALY_TREND_SERIES,
  AnomalyStatus,
  AnomalyTimeframeKey,
  AnomalyTransactionRecord,
  DETECTION_INSIGHTS,
  formatINR,
  formatTxCount,
  INITIAL_ANOMALY_TRANSACTIONS,
  RECENT_ANOMALIES,
} from "@/data/anomalyDetectionData";
import { useTheme } from "@/components/ThemeProvider";

interface AnomalyDetectionViewProps {
  businessName?: string;
}

const cardCls =
  "rounded-2xl border border-[var(--border-color)] bg-[var(--card-background)] shadow-[0_6px_20px_-10px_var(--shadow-color)] theme-surface";

export function AnomalyDetectionView({ businessName }: AnomalyDetectionViewProps) {
  const { theme, mounted } = useTheme();
  const isDark = mounted && theme === "dark";

  const bannerWave1 = useId();
  const bannerWave2 = useId();
  const normalAreaGrad = useId();
  const shieldOutlineGrad = useId();

  const [timeframe, setTimeframe] = useState<AnomalyTimeframeKey>("6m");
  const [transactions, setTransactions] = useState<AnomalyTransactionRecord[]>(
    INITIAL_ANOMALY_TRANSACTIONS
  );
  const [selectedTx, setSelectedTx] = useState<AnomalyTransactionRecord | null>(null);
  const [allAnomaliesOpen, setAllAnomaliesOpen] = useState(false);
  const [severityFilter, setSeverityFilter] = useState<"All" | "High" | "Medium">("All");

  const txDialogRef = useRef<HTMLDialogElement>(null);
  const allDialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = txDialogRef.current;
    if (!dialog) return;
    if (selectedTx && !dialog.open) dialog.showModal();
    else if (!selectedTx && dialog.open) dialog.close();
  }, [selectedTx]);

  useEffect(() => {
    const dialog = allDialogRef.current;
    if (!dialog) return;
    if (allAnomaliesOpen && !dialog.open) dialog.showModal();
    else if (!allAnomaliesOpen && dialog.open) dialog.close();
  }, [allAnomaliesOpen]);

  const trendData = ANOMALY_TREND_SERIES[timeframe];
  const spikePoints = useMemo(
    () => trendData.filter((pt) => pt.isSpike),
    [trendData]
  );

  const filteredAllAnomalies = useMemo(
    () =>
      RECENT_ANOMALIES.filter((a) =>
        severityFilter === "All" ? true : a.severity === severityFilter
      ),
    [severityFilter]
  );

  const openTxById = (txId: string) => {
    const found = transactions.find((t) => t.id === txId);
    if (found) {
      setSelectedTx(found);
      setAllAnomaliesOpen(false);
    }
  };

  const updateTxStatus = (txId: string, nextStatus: AnomalyStatus) => {
    setTransactions((prev) =>
      prev.map((t) => (t.id === txId ? { ...t, status: nextStatus } : t))
    );
    setSelectedTx((prev) => (prev && prev.id === txId ? { ...prev, status: nextStatus } : prev));
  };

  // Theme-synced Recharts tokens
  const axisColor = isDark ? "#A8B8CC" : "#64748B";
  const gridColor = isDark ? "#263D56" : "#E5EDF7";
  const lineColor = isDark ? "#08D9F2" : "#0EA5E9";
  const spikeRed = isDark ? "#F43F5E" : "#E5484D";
  const tooltipBg = isDark ? "#10243D" : "#FFFFFF";
  const tooltipBorder = isDark ? "#294663" : "#D9E6F5";
  const tooltipText = isDark ? "#F1F5F9" : "#172B4D";

  const activeAnomalyCount = transactions.filter((t) => t.status !== "Resolved").length + 2;

  return (
    <div className="space-y-5 text-[var(--text-primary)]">
      {/* Anomaly Detection Banner */}
      <header className={`relative overflow-hidden px-6 py-5 sm:px-7 sm:py-6 ${cardCls}`}>
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
          viewBox="0 0 1100 160"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id={bannerWave1} x1="0" y1="0" x2="1" y2="0.4">
              <stop offset="0%" style={{ stopColor: "var(--primary-color)" }} stopOpacity="0.03" />
              <stop offset="55%" style={{ stopColor: "var(--primary-color)" }} stopOpacity="0.1" />
              <stop offset="100%" style={{ stopColor: "var(--secondary-color)" }} stopOpacity="0.2" />
            </linearGradient>
            <linearGradient id={bannerWave2} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" style={{ stopColor: "var(--secondary-color)" }} stopOpacity="0.02" />
              <stop offset="68%" style={{ stopColor: "var(--secondary-color)" }} stopOpacity="0.14" />
              <stop offset="100%" style={{ stopColor: "var(--primary-color)" }} stopOpacity="0.18" />
            </linearGradient>
          </defs>
          <path
            d="M320 160 C 470 86, 650 32, 830 70 C 950 96, 1020 30, 1100 14 L 1100 160 Z"
            fill={`url(#${bannerWave1})`}
          />
          <path
            d="M490 160 C 620 100, 750 118, 880 72 C 980 38, 1040 58, 1100 44 L 1100 160 Z"
            fill={`url(#${bannerWave2})`}
          />
        </svg>

        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            {/* Shield with Heartbeat Icon */}
            <svg width="56" height="62" viewBox="0 0 56 62" fill="none" aria-hidden="true" className="shrink-0">
              <defs>
                <linearGradient id={shieldOutlineGrad} x1="6" y1="6" x2="50" y2="58" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#08D9F2" />
                  <stop offset="100%" stopColor="#1685FF" />
                </linearGradient>
              </defs>
              <path
                d="M28 4 L48 12 V29 C48 42.5 39.2 52.8 28 58 C16.8 52.8 8 42.5 8 29 V12 L28 4 Z"
                fill={`url(#${shieldOutlineGrad})`}
                fillOpacity="0.16"
                stroke={`url(#${shieldOutlineGrad})`}
                strokeWidth="3"
              />
              <path
                d="M15 31 H21 L24.5 23 L29.5 38 L33 28 L36 31 H41"
                stroke={isDark ? "#08D9F2" : "#1264E8"}
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            <div>
              <h2 className="text-[23px] sm:text-[26px] font-extrabold tracking-tight text-[var(--text-primary)] leading-tight">
                Anomaly Detection
              </h2>
              <p className="mt-1 text-[13.5px] sm:text-[14.5px] text-[var(--text-secondary)]">
                Real-time monitoring to detect unusual transactions and financial anomalies.
                {businessName ? ` • ${businessName}` : ""}
              </p>
            </div>
          </div>

          {/* Right: Blue Analytics Bars + Magnifier Pulse */}
          <svg width="136" height="64" viewBox="0 0 136 64" fill="none" aria-hidden="true" className="hidden sm:block shrink-0">
            <rect x="8" y="42" width="10" height="16" rx="2" fill="#1685FF" opacity="0.32" />
            <rect x="23" y="34" width="10" height="24" rx="2" fill="#1685FF" opacity="0.48" />
            <rect x="38" y="28" width="10" height="30" rx="2" fill="#0EA5E9" opacity="0.62" />
            <rect x="53" y="20" width="10" height="38" rx="2" fill="#08D9F2" opacity="0.72" />
            <circle cx="96" cy="28" r="20" fill="#08D9F2" fillOpacity="0.14" stroke="#08D9F2" strokeWidth="3" />
            <path d="M84 28 H89 L92 21 L96 35 L99 26 L102 28 H108" stroke="#08D9F2" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            <line x1="111" y1="43" x2="124" y2="56" stroke="#08D9F2" strokeWidth="4.5" strokeLinecap="round" />
          </svg>
        </div>
      </header>

      {/* 4 KPI Cards */}
      <section
        aria-label="Anomaly detection metrics"
        className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4"
      >
        {/* Total Transactions */}
        <div className={`flex items-center gap-4 p-4.5 transition-all hover:-translate-y-0.5 hover:border-[var(--primary-color)] ${cardCls}`}>
          <span
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl"
            style={{ backgroundColor: "var(--badge-info-bg)", color: "var(--primary-color)" }}
          >
            <BarChart3 className="h-6 w-6" strokeWidth={2.2} />
          </span>
          <div className="min-w-0">
            <p className="text-[12.5px] font-semibold text-[var(--text-secondary)]">
              Total Transactions
            </p>
            <p className="mt-0.5 text-[23px] font-extrabold tracking-tight text-[var(--text-primary)] leading-tight">
              8,420
            </p>
            <p className="mt-1 text-[11.5px] font-semibold truncate" style={{ color: "var(--success-color)" }}>
              ▲ +12% <span className="font-normal text-[var(--text-secondary)]">vs last month</span>
            </p>
          </div>
        </div>

        {/* Anomalies Detected */}
        <div className={`flex items-center gap-4 p-4.5 transition-all hover:-translate-y-0.5 hover:border-[var(--primary-color)] ${cardCls}`}>
          <span
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl"
            style={{ backgroundColor: "var(--badge-error-bg)", color: "var(--error-color)" }}
          >
            <AlertTriangle className="h-6 w-6" strokeWidth={2.2} />
          </span>
          <div className="min-w-0">
            <p className="text-[12.5px] font-semibold text-[var(--text-secondary)]">
              Anomalies Detected
            </p>
            <p className="mt-0.5 text-[23px] font-extrabold tracking-tight text-[var(--text-primary)] leading-tight">
              {activeAnomalyCount}
            </p>
            <p className="mt-1 text-[11.5px] font-semibold truncate" style={{ color: "var(--error-color)" }}>
              ▲ +75% <span className="font-normal text-[var(--text-secondary)]">vs last month</span>
            </p>
          </div>
        </div>

        {/* Detection Accuracy */}
        <div className={`flex items-center gap-4 p-4.5 transition-all hover:-translate-y-0.5 hover:border-[var(--primary-color)] ${cardCls}`}>
          <span
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl"
            style={{ backgroundColor: "var(--badge-success-bg)", color: "var(--success-color)" }}
          >
            <CheckCircle2 className="h-6 w-6" strokeWidth={2.2} />
          </span>
          <div className="min-w-0">
            <p className="text-[12.5px] font-semibold text-[var(--text-secondary)]">
              Detection Accuracy
            </p>
            <p className="mt-0.5 text-[23px] font-extrabold tracking-tight text-[var(--text-primary)] leading-tight">
              98.2%
            </p>
            <p className="mt-1 text-[11.5px] font-semibold truncate" style={{ color: "var(--success-color)" }}>
              ▲ +0.3% <span className="font-normal text-[var(--text-secondary)]">vs last month</span>
            </p>
          </div>
        </div>

        {/* Avg Response Time */}
        <div className={`flex items-center gap-4 p-4.5 transition-all hover:-translate-y-0.5 hover:border-[var(--primary-color)] ${cardCls}`}>
          <span
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl"
            style={{ backgroundColor: "var(--badge-info-bg)", color: "var(--primary-color)" }}
          >
            <Clock className="h-6 w-6" strokeWidth={2.2} />
          </span>
          <div className="min-w-0">
            <p className="text-[12.5px] font-semibold text-[var(--text-secondary)]">
              Avg Response Time
            </p>
            <p className="mt-0.5 text-[23px] font-extrabold tracking-tight text-[var(--text-primary)] leading-tight">
              120 ms
            </p>
            <p className="mt-1 text-[11.5px] font-semibold truncate" style={{ color: "var(--success-color)" }}>
              ↓ -18% <span className="font-normal text-[var(--text-secondary)]">vs last month</span>
            </p>
          </div>
        </div>
      </section>

      {/* Row 2: Transaction Anomaly Trend (Left) + Recent Anomalies (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Transaction Anomaly Trend */}
        <section className={`lg:col-span-8 p-5 flex flex-col ${cardCls}`}>
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2.5">
              <TrendingUp className="h-5 w-5 text-[var(--primary-color)]" strokeWidth={2.2} />
              <h3 className="text-[16.5px] font-bold text-[var(--text-primary)]">
                Transaction Anomaly Trend
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 text-[12px] font-semibold">
              <span className="inline-flex items-center gap-1.5 text-[var(--text-secondary)]">
                <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: lineColor }} />
                Normal Transactions
              </span>
              <span className="inline-flex items-center gap-1.5 text-[var(--text-secondary)]">
                <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: spikeRed }} />
                Anomalies
              </span>

              <select
                aria-label="Select anomaly trend date range"
                value={timeframe}
                onChange={(e) => setTimeframe(e.target.value as AnomalyTimeframeKey)}
                className="rounded-lg border border-[var(--input-border)] bg-[var(--input-background)] px-3 py-1.5 text-[12px] font-semibold text-[var(--text-primary)] focus:border-[var(--primary-color)] focus:outline-none cursor-pointer"
              >
                {ANOMALY_TIMEFRAME_OPTIONS.map((opt) => (
                  <option
                    key={opt.value}
                    value={opt.value}
                    className="bg-[var(--card-background)] text-[var(--text-primary)]"
                  >
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="h-[250px] w-full flex-1">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData} margin={{ top: 18, right: 16, left: -12, bottom: 2 }}>
                <defs>
                  <linearGradient id={normalAreaGrad} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={lineColor} stopOpacity={isDark ? 0.3 : 0.2} />
                    <stop offset="100%" stopColor={lineColor} stopOpacity={0.01} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
                <XAxis
                  dataKey="month"
                  tick={{ fill: axisColor, fontSize: 12, fontWeight: 500 }}
                  axisLine={false}
                  tickLine={false}
                  dy={6}
                />
                <YAxis
                  domain={[0, 10000]}
                  tickFormatter={formatTxCount}
                  tick={{ fill: axisColor, fontSize: 11.5 }}
                  axisLine={false}
                  tickLine={false}
                />

                {/* Highlight Red Vertical Bands for Spike Months */}
                {spikePoints.map((pt) => (
                  <ReferenceArea
                    key={`area-${pt.month}`}
                    x1={pt.month}
                    x2={pt.month}
                    fill={spikeRed}
                    fillOpacity={isDark ? 0.2 : 0.12}
                    strokeOpacity={0}
                  />
                ))}

                <Tooltip
                  contentStyle={{
                    backgroundColor: tooltipBg,
                    border: `1px solid ${tooltipBorder}`,
                    borderRadius: "12px",
                    fontSize: "12px",
                    color: tooltipText,
                  }}
                  formatter={(value: number | string, _name: string, props: { payload?: { anomalies?: number; spikeNote?: string } }) => {
                    const anomalies = props?.payload?.anomalies ?? 0;
                    const note = props?.payload?.spikeNote;
                    return [
                      `${Number(value).toLocaleString("en-IN")} (${anomalies} anomal${anomalies === 1 ? "y" : "ies"}${note ? ` — ${note}` : ""})`,
                      "Transactions",
                    ];
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="normal"
                  name="Normal Transactions"
                  stroke={lineColor}
                  strokeWidth={2.7}
                  fill={`url(#${normalAreaGrad})`}
                  dot={{ r: 4, fill: isDark ? "#10243D" : "#FFFFFF", stroke: lineColor, strokeWidth: 2.2 }}
                  activeDot={{ r: 6, fill: lineColor }}
                />

                {/* Highlight Spike Dots in Red */}
                {spikePoints.map((pt) => (
                  <ReferenceDot
                    key={`dot-${pt.month}`}
                    x={pt.month}
                    y={pt.normal}
                    r={6.5}
                    fill={spikeRed}
                    stroke="#FFFFFF"
                    strokeWidth={2}
                    label={
                      pt.month === "Nov"
                        ? {
                            value: "Anomaly Detected",
                            position: "top",
                            fill: spikeRed,
                            fontSize: 11,
                            fontWeight: 700,
                            offset: 10,
                          }
                        : undefined
                    }
                  />
                ))}
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </section>

        {/* Recent Anomalies */}
        <section className={`lg:col-span-4 p-5 flex flex-col ${cardCls}`}>
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-[var(--divider-color)]">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-4.5 w-4.5" style={{ color: "var(--error-color)" }} />
              <h3 className="text-[16px] font-bold text-[var(--text-primary)]">
                Recent Anomalies
              </h3>
            </div>

            <button
              type="button"
              onClick={() => setAllAnomaliesOpen(true)}
              className="inline-flex items-center gap-1 rounded-lg border border-[var(--input-border)] bg-[var(--form-background)] px-2.5 py-1 text-[11.5px] font-bold text-[var(--primary-color)] hover:border-[var(--primary-color)] cursor-pointer"
            >
              View All
              <ArrowRight className="h-3 w-3" />
            </button>
          </div>

          <ul className="mt-2 divide-y divide-[var(--divider-color)] flex-1 flex flex-col justify-between">
            {RECENT_ANOMALIES.slice(0, 4).map((item) => {
              const isHigh = item.severity === "High";
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => openTxById(item.txId)}
                    className="flex w-full items-center justify-between gap-2.5 py-3 px-1.5 -mx-1.5 rounded-lg text-left transition-colors hover:bg-[var(--hover-surface)] cursor-pointer"
                  >
                    <div className="flex items-start gap-2.5 min-w-0">
                      <span
                        className="mt-1.5 h-2.5 w-2.5 rounded-full shrink-0"
                        style={{
                          backgroundColor: isHigh
                            ? "var(--error-color)"
                            : "var(--warning-color)",
                        }}
                      />
                      <div className="min-w-0">
                        <p className="text-[11px] font-medium text-[var(--text-secondary)]">
                          {item.timestamp}
                        </p>
                        <p className="truncate text-[13px] font-semibold text-[var(--text-primary)]">
                          {item.description}
                        </p>
                      </div>
                    </div>

                    <span
                      className="shrink-0 rounded-md px-2.5 py-0.5 text-[11px] font-bold"
                      style={{
                        backgroundColor: isHigh
                          ? "var(--badge-error-bg)"
                          : "var(--badge-warning-bg)",
                        color: isHigh
                          ? "var(--error-color)"
                          : "var(--warning-color)",
                      }}
                    >
                      {item.severity}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      </div>

      {/* Row 3: Top Anomaly Sources + Anomaly Details Table + Detection Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Top Anomaly Sources Donut Chart */}
        <section className={`lg:col-span-4 p-5 flex flex-col ${cardCls}`}>
          <div className="flex items-center gap-2 pb-3 border-b border-[var(--divider-color)]">
            <PieChartIcon className="h-4.5 w-4.5 text-[var(--primary-color)]" />
            <h3 className="text-[15.5px] font-bold text-[var(--text-primary)]">
              Top Anomaly Sources
            </h3>
          </div>

          <div className="mt-4 flex flex-col sm:flex-row lg:flex-col xl:flex-row items-center gap-4 flex-1">
            <div className="relative h-[148px] w-[148px] shrink-0">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={ANOMALY_SOURCES}
                    dataKey="percentage"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={48}
                    outerRadius={68}
                    paddingAngle={2}
                    stroke="none"
                  >
                    {ANOMALY_SOURCES.map((slice) => (
                      <Cell key={slice.name} fill={slice.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: tooltipBg,
                      border: `1px solid ${tooltipBorder}`,
                      borderRadius: "10px",
                      fontSize: "12px",
                      color: tooltipText,
                    }}
                    formatter={(value: number | string, name: string) => [`${value}%`, name]}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="text-[18px] font-extrabold text-[var(--text-primary)] leading-none">
                  70%
                </span>
                <span className="mt-0.5 text-[10px] font-medium text-[var(--text-secondary)]">
                  Transactions
                </span>
              </div>
            </div>

            <ul className="w-full space-y-2.5 text-[12.5px]">
              {ANOMALY_SOURCES.map((s) => (
                <li key={s.name} className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-[var(--text-secondary)] font-medium">
                    <span
                      className="h-2.5 w-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: s.color }}
                    />
                    {s.name}
                  </span>
                  <span className="font-bold text-[var(--text-primary)]">
                    {s.percentage}%
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Anomaly Details Table */}
        <section className={`lg:col-span-5 p-5 flex flex-col ${cardCls}`}>
          <div className="flex items-center gap-2 pb-3 border-b border-[var(--divider-color)]">
            <FileText className="h-4.5 w-4.5 text-[var(--primary-color)]" />
            <h3 className="text-[15.5px] font-bold text-[var(--text-primary)]">
              Anomaly Details
            </h3>
          </div>

          <div className="mt-2 overflow-x-auto dash-scroll flex-1">
            <table className="w-full min-w-[430px] text-left border-collapse">
              <thead>
                <tr className="border-b border-[var(--divider-color)] text-[11px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                  <th className="py-2.5 pr-2">Transaction ID</th>
                  <th className="py-2.5 px-2">Amount</th>
                  <th className="py-2.5 px-2">Type</th>
                  <th className="py-2.5 px-2">Risk Level</th>
                  <th className="py-2.5 pl-2 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--divider-color)] text-[12.5px]">
                {transactions.slice(0, 3).map((tx) => {
                  const riskStyle =
                    tx.riskLevel === "High"
                      ? { bg: "var(--badge-error-bg)", color: "var(--error-color)" }
                      : tx.riskLevel === "Medium"
                      ? { bg: "var(--badge-warning-bg)", color: "var(--warning-color)" }
                      : { bg: "var(--badge-success-bg)", color: "var(--success-color)" };
                  const statusStyle =
                    tx.status === "Review"
                      ? { bg: "var(--badge-success-bg)", color: "var(--success-color)" }
                      : tx.status === "Analyzing"
                      ? { bg: "var(--badge-info-bg)", color: "var(--primary-color)" }
                      : { bg: "var(--hover-surface)", color: "var(--text-secondary)" };

                  return (
                    <tr
                      key={tx.id}
                      onClick={() => setSelectedTx(tx)}
                      className="cursor-pointer transition-colors hover:bg-[var(--hover-surface)]"
                    >
                      <td className="py-3 pr-2 font-mono font-bold text-[var(--text-primary)] whitespace-nowrap">
                        {tx.id}
                      </td>
                      <td className="py-3 px-2 font-bold text-[var(--text-primary)] whitespace-nowrap">
                        {formatINR(tx.amount)}
                      </td>
                      <td className="py-3 px-2 text-[var(--text-secondary)] whitespace-nowrap">
                        {tx.type}
                      </td>
                      <td className="py-3 px-2 whitespace-nowrap">
                        <span
                          className="inline-flex rounded-md px-2 py-0.5 text-[11px] font-bold"
                          style={{ backgroundColor: riskStyle.bg, color: riskStyle.color }}
                        >
                          {tx.riskLevel}
                        </span>
                      </td>
                      <td className="py-3 pl-2 text-right whitespace-nowrap">
                        <span
                          className="inline-flex rounded-md px-2 py-0.5 text-[11px] font-bold"
                          style={{ backgroundColor: statusStyle.bg, color: statusStyle.color }}
                        >
                          {tx.status}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* Detection Insights */}
        <section className={`lg:col-span-3 p-5 flex flex-col ${cardCls}`}>
          <div className="flex items-center gap-2 pb-3 border-b border-[var(--divider-color)]">
            <Lightbulb className="h-4.5 w-4.5 text-[var(--primary-color)]" />
            <h3 className="text-[15.5px] font-bold text-[var(--text-primary)]">
              Detection Insights
            </h3>
          </div>

          <ul className="mt-3.5 space-y-3 flex-1">
            {DETECTION_INSIGHTS.map((insight) => (
              <li
                key={insight}
                className="flex items-start gap-2.5 text-[12.5px] leading-snug text-[var(--text-primary)]"
              >
                <CheckCircle2
                  className="h-4.5 w-4.5 shrink-0 mt-0.5"
                  style={{ color: "var(--success-color)" }}
                  strokeWidth={2.2}
                />
                <span>{insight}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Detailed Transaction Modal */}
      <dialog
        ref={txDialogRef}
        onClose={() => setSelectedTx(null)}
        onClick={(e) => {
          if (e.target === txDialogRef.current) setSelectedTx(null);
        }}
        className="app-modal max-w-[500px]"
        aria-modal="true"
      >
        {selectedTx && (
          <div className="relative rounded-2xl border border-[var(--border-color)] bg-[var(--card-background)] p-6 text-[var(--text-primary)] shadow-2xl">
            <button
              type="button"
              onClick={() => setSelectedTx(null)}
              aria-label="Close transaction details"
              className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-color)] text-[var(--text-secondary)] hover:bg-[var(--hover-surface)] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-3">
              <span
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
                style={{
                  backgroundColor:
                    selectedTx.riskLevel === "High"
                      ? "var(--badge-error-bg)"
                      : "var(--badge-warning-bg)",
                  color:
                    selectedTx.riskLevel === "High"
                      ? "var(--error-color)"
                      : "var(--warning-color)",
                }}
              >
                <ShieldAlert className="h-5.5 w-5.5" />
              </span>
              <div>
                <p className="font-mono text-[12px] font-bold text-[var(--primary-color)]">
                  {selectedTx.id} • {selectedTx.riskLevel} Risk
                </p>
                <h3 className="text-[19px] font-extrabold text-[var(--text-primary)]">
                  {formatINR(selectedTx.amount)} ({selectedTx.type})
                </h3>
              </div>
            </div>

            <dl className="mt-4 grid grid-cols-2 gap-3 text-[12.5px]">
              <div className="rounded-xl border border-[var(--border-color)] bg-[var(--form-background)] p-3">
                <dt className="text-[var(--text-secondary)]">Counterparty</dt>
                <dd className="mt-0.5 font-bold text-[var(--text-primary)]">
                  {selectedTx.counterparty}
                </dd>
              </div>
              <div className="rounded-xl border border-[var(--border-color)] bg-[var(--form-background)] p-3">
                <dt className="text-[var(--text-secondary)]">Variance</dt>
                <dd
                  className="mt-0.5 font-extrabold"
                  style={{ color: "var(--error-color)" }}
                >
                  {selectedTx.variance} vs baseline
                </dd>
              </div>
              <div className="rounded-xl border border-[var(--border-color)] bg-[var(--form-background)] p-3">
                <dt className="text-[var(--text-secondary)]">Expected Range</dt>
                <dd className="mt-0.5 font-semibold text-[var(--text-primary)]">
                  {selectedTx.expectedRange}
                </dd>
              </div>
              <div className="rounded-xl border border-[var(--border-color)] bg-[var(--form-background)] p-3">
                <dt className="text-[var(--text-secondary)]">Detected On</dt>
                <dd className="mt-0.5 font-semibold text-[var(--text-primary)]">
                  {selectedTx.timestamp}
                </dd>
              </div>
            </dl>

            <div className="mt-4 rounded-xl border border-[var(--border-color)] bg-[var(--form-background)] p-3.5 text-[13px] text-[var(--text-primary)]">
              <p className="text-[11.5px] font-bold uppercase tracking-wider text-[var(--primary-color)]">
                Detection Reason
              </p>
              <p className="mt-1 leading-relaxed">{selectedTx.reason}</p>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-2.5">
              <div className="flex items-center gap-1.5">
                {(["Review", "Analyzing", "Resolved"] as AnomalyStatus[]).map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => updateTxStatus(selectedTx.id, st)}
                    className={`rounded-lg px-3 py-1.5 text-[12px] font-bold cursor-pointer transition-colors ${
                      selectedTx.status === st
                        ? "bg-[var(--primary-color)] text-white dark:text-[#071426]"
                        : "border border-[var(--input-border)] bg-[var(--form-background)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setSelectedTx(null)}
                className="rounded-xl border border-[var(--input-border)] px-4 py-1.5 text-[12.5px] font-semibold text-[var(--text-primary)] hover:bg-[var(--hover-surface)] cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </dialog>

      {/* View All Anomalies Modal */}
      <dialog
        ref={allDialogRef}
        onClose={() => setAllAnomaliesOpen(false)}
        onClick={(e) => {
          if (e.target === allDialogRef.current) setAllAnomaliesOpen(false);
        }}
        className="app-modal max-w-[600px]"
        aria-modal="true"
      >
        {allAnomaliesOpen && (
          <div className="relative rounded-2xl border border-[var(--border-color)] bg-[var(--card-background)] p-6 text-[var(--text-primary)] shadow-2xl">
            <button
              type="button"
              onClick={() => setAllAnomaliesOpen(false)}
              aria-label="Close all anomalies list"
              className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-color)] text-[var(--text-secondary)] hover:bg-[var(--hover-surface)] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-2.5">
              <Activity className="h-5 w-5 text-[var(--primary-color)]" />
              <h3 className="text-[19px] font-extrabold text-[var(--text-primary)]">
                All Detected Anomalies
              </h3>
            </div>

            <div className="mt-3 flex items-center gap-2">
              {(["All", "High", "Medium"] as const).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setSeverityFilter(lvl)}
                  className={`rounded-lg px-3 py-1 text-[12px] font-bold cursor-pointer ${
                    severityFilter === lvl
                      ? "bg-[var(--primary-color)] text-white dark:text-[#071426]"
                      : "border border-[var(--input-border)] bg-[var(--form-background)] text-[var(--text-secondary)]"
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>

            <ul className="mt-4 max-h-[340px] overflow-y-auto divide-y divide-[var(--divider-color)] dash-scroll">
              {filteredAllAnomalies.map((item) => {
                const isHigh = item.severity === "High";
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => openTxById(item.txId)}
                      className="flex w-full items-center justify-between gap-3 py-3 px-2 rounded-lg text-left hover:bg-[var(--hover-surface)] cursor-pointer"
                    >
                      <div className="min-w-0">
                        <p className="text-[11.5px] font-medium text-[var(--text-secondary)]">
                          {item.timestamp} •{" "}
                          <span className="font-mono font-bold text-[var(--primary-color)]">
                            {item.txId}
                          </span>
                        </p>
                        <p className="text-[13.5px] font-semibold text-[var(--text-primary)]">
                          {item.description}
                        </p>
                      </div>
                      <span
                        className="shrink-0 rounded-md px-2.5 py-0.5 text-[11.5px] font-bold"
                        style={{
                          backgroundColor: isHigh
                            ? "var(--badge-error-bg)"
                            : "var(--badge-warning-bg)",
                          color: isHigh
                            ? "var(--error-color)"
                            : "var(--warning-color)",
                        }}
                      >
                        {item.severity}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </dialog>
    </div>
  );
}
