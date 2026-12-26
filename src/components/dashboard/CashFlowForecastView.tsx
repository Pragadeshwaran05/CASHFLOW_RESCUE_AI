"use client";

import React, { useId, useMemo, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  BarChart3,
  Calendar,
  Coins,
  Lightbulb,
  Play,
  SlidersHorizontal,
  Sparkles,
  TrendingUp,
  Wallet,
} from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  FORECAST_BASE_KPIS,
  FORECAST_PERIOD_OPTIONS,
  FORECAST_SERIES,
  ForecastPeriodKey,
  formatAxisLakhs,
  formatINR,
  generateForecastInsights,
  OUTLOOK_MONTHLY_NET,
  runCashFlowSimulation,
  SIMULATION_PERCENT_OPTIONS,
} from "@/data/cashFlowForecastData";
import { useTheme } from "@/components/ThemeProvider";

interface CashFlowForecastViewProps {
  businessName?: string;
}

const cardCls =
  "rounded-2xl border border-[var(--border-color)] bg-[var(--card-background)] shadow-[0_6px_20px_-10px_var(--shadow-color)] theme-surface";

const selectCls =
  "w-full rounded-xl border border-[var(--input-border)] bg-[var(--input-background)] px-3.5 py-2.5 text-[13.5px] font-semibold text-[var(--text-primary)] focus:border-[var(--primary-color)] focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)]/20 cursor-pointer";

export function CashFlowForecastView({ businessName }: CashFlowForecastViewProps) {
  const { theme, mounted } = useTheme();
  const isDark = mounted && theme === "dark";

  const bannerWave1 = useId();
  const bannerWave2 = useId();
  const botBodyGrad = useId();
  const inflowAreaGrad = useId();
  const outflowAreaGrad = useId();
  const balanceAreaGrad = useId();

  const [period, setPeriod] = useState<ForecastPeriodKey>("next6m");
  const [salesPct, setSalesPct] = useState<number>(10);
  const [expensePct, setExpensePct] = useState<number>(5);
  const [simulationResult, setSimulationResult] = useState(() =>
    runCashFlowSimulation(
      FORECAST_BASE_KPIS.projectedInflow,
      FORECAST_BASE_KPIS.projectedOutflow,
      10,
      5
    )
  );

  const activeSeries = FORECAST_SERIES[period];
  const periodLabel =
    FORECAST_PERIOD_OPTIONS.find((opt) => opt.value === period)?.label ?? "Next 6 Months";

  const aiInsights = useMemo(
    () => generateForecastInsights(activeSeries, OUTLOOK_MONTHLY_NET, periodLabel),
    [activeSeries, periodLabel]
  );

  const handleRunSimulation = () => {
    const nextResult = runCashFlowSimulation(
      FORECAST_BASE_KPIS.projectedInflow,
      FORECAST_BASE_KPIS.projectedOutflow,
      salesPct,
      expensePct
    );
    setSimulationResult(nextResult);
  };

  // Theme-synced Recharts colors
  const axisColor = isDark ? "#A8B8CC" : "#64748B";
  const gridColor = isDark ? "#263D56" : "#E5EDF7";
  const inflowColor = isDark ? "#08D9F2" : "#0EA5E9";
  const outflowColor = isDark ? "#A855F7" : "#9333EA";
  const balanceColor = isDark ? "#00D68F" : "#16A36A";
  const tooltipBg = isDark ? "#10243D" : "#FFFFFF";
  const tooltipBorder = isDark ? "#294663" : "#D9E6F5";
  const tooltipText = isDark ? "#F1F5F9" : "#172B4D";

  return (
    <div className="space-y-5 text-[var(--text-primary)]">
      {/* Page Header Banner with Growth Chart + AI Assistant Robot */}
      <header
        className={`relative overflow-hidden px-6 py-5 sm:px-7 sm:py-6 ${cardCls}`}
      >
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
          viewBox="0 0 1100 160"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id={bannerWave1} x1="0" y1="0" x2="1" y2="0.4">
              <stop offset="0%" style={{ stopColor: "var(--primary-color)" }} stopOpacity="0.02" />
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
            d="M360 160 C 480 95, 640 36, 820 72 C 940 94, 1020 34, 1100 18 L 1100 160 Z"
            fill={`url(#${bannerWave1})`}
          />
          <path
            d="M490 160 C 610 106, 750 118, 880 74 C 980 40, 1038 58, 1100 48 L 1100 160 Z"
            fill={`url(#${bannerWave2})`}
          />
        </svg>

        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <span
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[var(--border-color)]"
              style={{
                backgroundColor: "var(--badge-info-bg)",
                color: "var(--primary-color)",
              }}
            >
              <TrendingUp className="h-6.5 w-6.5" strokeWidth={2.2} />
            </span>
            <div>
              <h2 className="text-[22px] sm:text-[25px] font-extrabold tracking-tight text-[var(--text-primary)] leading-tight">
                Cash Flow Forecast
              </h2>
              <p className="mt-1 text-[13.5px] sm:text-[14.5px] text-[var(--text-secondary)]">
                AI-powered prediction of your future cash inflow, outflow and balance.
                {businessName ? ` • ${businessName}` : ""}
              </p>
            </div>
          </div>

          <div className="flex items-end justify-end gap-4 shrink-0 self-end sm:self-center">
            {/* Financial Growth Illustration */}
            <svg
              width="78"
              height="56"
              viewBox="0 0 78 56"
              fill="none"
              aria-hidden="true"
              className="hidden sm:block"
            >
              <rect x="6" y="36" width="11" height="16" rx="2.5" fill="#1685FF" opacity="0.55" />
              <rect x="22" y="29" width="11" height="23" rx="2.5" fill="#1685FF" opacity="0.72" />
              <rect x="38" y="21" width="11" height="31" rx="2.5" fill="#0EA5E9" opacity="0.9" />
              <rect x="54" y="13" width="11" height="39" rx="2.5" fill="#08D9F2" />
              <path
                d="M6 31 C 24 26, 44 16, 65 6"
                stroke={isDark ? "#08D9F2" : "#1264E8"}
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <path
                d="M55 4 L 69 4 L 66 16 Z"
                fill={isDark ? "#08D9F2" : "#1264E8"}
              />
            </svg>

            {/* AI Assistant Robot Illustration */}
            <svg
              width="86"
              height="74"
              viewBox="0 0 104 86"
              fill="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id={botBodyGrad} x1="20" y1="12" x2="84" y2="76" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="65%" stopColor="#DBEAFE" />
                  <stop offset="100%" stopColor="#93C5FD" />
                </linearGradient>
              </defs>
              <line x1="52" y1="6" x2="52" y2="17" stroke="#0EA5E9" strokeWidth="3" strokeLinecap="round" />
              <circle cx="52" cy="5.5" r="4" fill="#08D9F2" />
              <rect x="13" y="34" width="9" height="18" rx="4.5" fill="#0EA5E9" />
              <rect x="82" y="34" width="9" height="18" rx="4.5" fill="#0EA5E9" />
              <rect x="20" y="16" width="64" height="50" rx="22" fill={`url(#${botBodyGrad})`} stroke="#93C5FD" strokeWidth="1.8" />
              <rect x="28" y="26" width="48" height="30" rx="12" fill="#071B36" />
              <circle cx="42" cy="40" r="4.5" fill="#08D9F2" />
              <circle cx="62" cy="40" r="4.5" fill="#08D9F2" />
              <circle cx="43.5" cy="38.5" r="1.4" fill="#FFFFFF" />
              <circle cx="63.5" cy="38.5" r="1.4" fill="#FFFFFF" />
              <path d="M45 48 C48.5 51.5, 55.5 51.5, 59 48" stroke="#08D9F2" strokeWidth="2.4" strokeLinecap="round" />
              <path d="M24 86 C26 71, 38 66, 52 66 C66 66, 78 71, 80 86 Z" fill={`url(#${botBodyGrad})`} stroke="#93C5FD" strokeWidth="1.5" />
              <rect x="44" y="73" width="16" height="6" rx="3" fill="#08D9F2" />
            </svg>
          </div>
        </div>
      </header>

      {/* 4 Financial Forecast KPI Cards */}
      <section
        aria-label="Forecast KPI summary"
        className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4"
      >
        {/* Projected Inflow */}
        <div className={`flex items-center gap-4 p-4.5 transition-all hover:-translate-y-0.5 hover:border-[var(--primary-color)] ${cardCls}`}>
          <span
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl"
            style={{ backgroundColor: "var(--badge-success-bg)", color: "var(--success-color)" }}
          >
            <ArrowUp className="h-6 w-6" strokeWidth={2.4} />
          </span>
          <div className="min-w-0">
            <p className="text-[12.5px] font-semibold text-[var(--text-secondary)]">
              Projected Inflow
            </p>
            <p className="mt-0.5 text-[23px] font-extrabold tracking-tight text-[var(--text-primary)] leading-tight">
              {formatINR(FORECAST_BASE_KPIS.projectedInflow)}
            </p>
            <p
              className="mt-1 text-[11.5px] font-semibold truncate"
              style={{ color: "var(--success-color)" }}
            >
              ▲ {FORECAST_BASE_KPIS.inflowDeltaLabel}
            </p>
          </div>
        </div>

        {/* Projected Outflow */}
        <div className={`flex items-center gap-4 p-4.5 transition-all hover:-translate-y-0.5 hover:border-[var(--primary-color)] ${cardCls}`}>
          <span
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl"
            style={{ backgroundColor: "var(--badge-error-bg)", color: "var(--error-color)" }}
          >
            <ArrowDown className="h-6 w-6" strokeWidth={2.4} />
          </span>
          <div className="min-w-0">
            <p className="text-[12.5px] font-semibold text-[var(--text-secondary)]">
              Projected Outflow
            </p>
            <p className="mt-0.5 text-[23px] font-extrabold tracking-tight text-[var(--text-primary)] leading-tight">
              {formatINR(FORECAST_BASE_KPIS.projectedOutflow)}
            </p>
            <p
              className="mt-1 text-[11.5px] font-semibold truncate"
              style={{ color: "var(--error-color)" }}
            >
              ▲ {FORECAST_BASE_KPIS.outflowDeltaLabel}
            </p>
          </div>
        </div>

        {/* Net Cash Flow */}
        <div className={`flex items-center gap-4 p-4.5 transition-all hover:-translate-y-0.5 hover:border-[var(--primary-color)] ${cardCls}`}>
          <span
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl"
            style={{ backgroundColor: "var(--badge-info-bg)", color: "var(--primary-color)" }}
          >
            <Coins className="h-6 w-6" strokeWidth={2.1} />
          </span>
          <div className="min-w-0">
            <p className="text-[12.5px] font-semibold text-[var(--text-secondary)]">
              Net Cash Flow
            </p>
            <p className="mt-0.5 text-[23px] font-extrabold tracking-tight text-[var(--text-primary)] leading-tight">
              {formatINR(FORECAST_BASE_KPIS.netCashFlow)}
            </p>
            <p
              className="mt-1 text-[11.5px] font-semibold truncate"
              style={{ color: "var(--success-color)" }}
            >
              ▲ {FORECAST_BASE_KPIS.netDeltaLabel}
            </p>
          </div>
        </div>

        {/* Expected Balance */}
        <div className={`flex items-center gap-4 p-4.5 transition-all hover:-translate-y-0.5 hover:border-[var(--primary-color)] ${cardCls}`}>
          <span
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl"
            style={{ backgroundColor: "rgba(168, 85, 247, 0.14)", color: "#A855F7" }}
          >
            <Wallet className="h-6 w-6" strokeWidth={2.1} />
          </span>
          <div className="min-w-0">
            <p className="text-[12.5px] font-semibold text-[var(--text-secondary)]">
              Expected Balance
            </p>
            <p className="mt-0.5 text-[23px] font-extrabold tracking-tight text-[var(--text-primary)] leading-tight">
              {formatINR(FORECAST_BASE_KPIS.expectedBalance)}
            </p>
            <p className="mt-1 text-[11.5px] font-semibold text-[var(--text-secondary)] truncate">
              {FORECAST_BASE_KPIS.balanceLabel}
            </p>
          </div>
        </div>
      </section>

      {/* Row 2: Cash Flow Forecast Trend Chart (Left) + Cash Flow Outlook (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Trend Chart */}
        <section className={`lg:col-span-8 p-5 flex flex-col ${cardCls}`}>
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2.5">
              <TrendingUp className="h-5 w-5 text-[var(--primary-color)]" strokeWidth={2.2} />
              <h3 className="text-[16.5px] font-bold text-[var(--text-primary)]">
                Cash Flow Forecast Trend
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 text-[12px] font-semibold">
              <span className="inline-flex items-center gap-1.5 text-[var(--text-secondary)]">
                <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: inflowColor }} />
                Cash Inflow
              </span>
              <span className="inline-flex items-center gap-1.5 text-[var(--text-secondary)]">
                <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: outflowColor }} />
                Cash Outflow
              </span>
              <span className="inline-flex items-center gap-1.5 text-[var(--text-secondary)]">
                <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: balanceColor }} />
                Cash Balance
              </span>

              <select
                aria-label="Select forecast period"
                value={period}
                onChange={(e) => setPeriod(e.target.value as ForecastPeriodKey)}
                className="rounded-lg border border-[var(--input-border)] bg-[var(--input-background)] px-3 py-1.5 text-[12px] font-semibold text-[var(--text-primary)] focus:border-[var(--primary-color)] focus:outline-none cursor-pointer"
              >
                {FORECAST_PERIOD_OPTIONS.map((opt) => (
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

          <div className="h-[265px] w-full flex-1">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={activeSeries} margin={{ top: 10, right: 14, left: -12, bottom: 2 }}>
                <defs>
                  <linearGradient id={inflowAreaGrad} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={inflowColor} stopOpacity={isDark ? 0.28 : 0.2} />
                    <stop offset="100%" stopColor={inflowColor} stopOpacity={0.01} />
                  </linearGradient>
                  <linearGradient id={outflowAreaGrad} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={outflowColor} stopOpacity={isDark ? 0.25 : 0.18} />
                    <stop offset="100%" stopColor={outflowColor} stopOpacity={0.01} />
                  </linearGradient>
                  <linearGradient id={balanceAreaGrad} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={balanceColor} stopOpacity={isDark ? 0.25 : 0.18} />
                    <stop offset="100%" stopColor={balanceColor} stopOpacity={0.01} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
                <XAxis
                  dataKey="month"
                  tick={{ fill: axisColor, fontSize: 11.5, fontWeight: 500 }}
                  axisLine={false}
                  tickLine={false}
                  dy={6}
                />
                <YAxis
                  tickFormatter={formatAxisLakhs}
                  tick={{ fill: axisColor, fontSize: 11.5 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: tooltipBg,
                    border: `1px solid ${tooltipBorder}`,
                    borderRadius: "12px",
                    fontSize: "12.5px",
                    color: tooltipText,
                  }}
                  formatter={(value: number | string, name: string) => [
                    formatINR(Number(value)),
                    name,
                  ]}
                />
                <Area
                  type="monotone"
                  dataKey="inflow"
                  name="Cash Inflow"
                  stroke={inflowColor}
                  strokeWidth={2.6}
                  fill={`url(#${inflowAreaGrad})`}
                  dot={{ r: 3.8, fill: isDark ? "#10243D" : "#FFFFFF", stroke: inflowColor, strokeWidth: 2.2 }}
                  activeDot={{ r: 5.5, fill: inflowColor }}
                />
                <Area
                  type="monotone"
                  dataKey="outflow"
                  name="Cash Outflow"
                  stroke={outflowColor}
                  strokeWidth={2.4}
                  fill={`url(#${outflowAreaGrad})`}
                  dot={{ r: 3.8, fill: isDark ? "#10243D" : "#FFFFFF", stroke: outflowColor, strokeWidth: 2.2 }}
                  activeDot={{ r: 5.5, fill: outflowColor }}
                />
                <Area
                  type="monotone"
                  dataKey="balance"
                  name="Cash Balance"
                  stroke={balanceColor}
                  strokeWidth={2.4}
                  fill={`url(#${balanceAreaGrad})`}
                  dot={{ r: 3.8, fill: isDark ? "#10243D" : "#FFFFFF", stroke: balanceColor, strokeWidth: 2.2 }}
                  activeDot={{ r: 5.5, fill: balanceColor }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </section>

        {/* Cash Flow Outlook List */}
        <section className={`lg:col-span-4 p-5 flex flex-col ${cardCls}`}>
          <div className="flex items-center gap-2.5 pb-3 border-b border-[var(--divider-color)]">
            <Calendar className="h-5 w-5 text-[var(--primary-color)]" strokeWidth={2.2} />
            <h3 className="text-[16.5px] font-bold text-[var(--text-primary)]">
              Cash Flow Outlook
            </h3>
          </div>

          <ul className="divide-y divide-[var(--divider-color)] flex-1 flex flex-col justify-between mt-1">
            {OUTLOOK_MONTHLY_NET.map((row) => (
              <li
                key={row.month}
                className="flex items-center justify-between py-3 text-[13.5px] hover:bg-[var(--hover-surface)] px-2 -mx-2 rounded-lg transition-colors"
              >
                <span className="font-medium text-[var(--text-secondary)]">
                  {row.month}
                </span>
                <span
                  className="font-extrabold tracking-tight"
                  style={{
                    color: row.netCashFlow >= 0 ? "var(--success-color)" : "var(--error-color)",
                  }}
                >
                  {row.netCashFlow >= 0 ? "+" : ""}
                  {formatINR(row.netCashFlow)}
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Row 3: AI Forecast Insights (Left) + What-If Simulation (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* AI Forecast Insights */}
        <section className={`lg:col-span-6 p-5 flex flex-col ${cardCls}`}>
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5 border-b border-[var(--divider-color)]">
            <div className="flex items-center gap-2.5">
              <Sparkles className="h-5 w-5 text-[var(--primary-color)]" strokeWidth={2.2} />
              <h3 className="text-[16.5px] font-bold text-[var(--text-primary)]">
                AI Forecast Insights
              </h3>
            </div>
            <span
              className="inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11.5px] font-bold"
              style={{
                backgroundColor: "rgba(168, 85, 247, 0.16)",
                color: isDark ? "#D8B4FE" : "#7E22CE",
              }}
            >
              <Sparkles className="h-3 w-3" />
              AI Analysis
            </span>
          </div>

          <div
            className="mt-4 flex-1 rounded-2xl border border-[#8B5CF6]/35 p-4.5 flex items-start gap-4"
            style={{
              background: isDark
                ? "linear-gradient(135deg, rgba(16,36,61,0.92), rgba(76,29,149,0.22))"
                : "linear-gradient(135deg, rgba(245,243,255,0.95), rgba(235,244,255,0.9))",
            }}
          >
            <span
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
              style={{
                backgroundColor: "rgba(168, 85, 247, 0.18)",
                color: isDark ? "#FDE047" : "#7C3AED",
              }}
            >
              <Lightbulb className="h-5.5 w-5.5" strokeWidth={2.1} />
            </span>

            <ul className="space-y-2.5 text-[13.5px] leading-relaxed text-[var(--text-primary)]">
              {aiInsights.map((insight) => (
                <li key={insight} className="flex items-start gap-2">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 rounded-full shrink-0 bg-[var(--primary-color)]"
                  />
                  <span>{insight}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Interactive What-If Simulation */}
        <section className={`lg:col-span-6 p-5 flex flex-col justify-between ${cardCls}`}>
          <div>
            <div className="flex items-center gap-2.5 pb-3.5 border-b border-[var(--divider-color)]">
              <SlidersHorizontal className="h-5 w-5 text-[var(--primary-color)]" strokeWidth={2.2} />
              <h3 className="text-[16.5px] font-bold text-[var(--text-primary)]">
                What-If Simulation
              </h3>
            </div>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-12 gap-3.5 items-end">
              <div className="sm:col-span-4">
                <label
                  htmlFor="sim-sales-pct"
                  className="mb-1.5 block text-[12px] font-semibold text-[var(--text-secondary)]"
                >
                  Change in Sales
                </label>
                <select
                  id="sim-sales-pct"
                  value={salesPct}
                  onChange={(e) => setSalesPct(Number(e.target.value))}
                  className={selectCls}
                >
                  {SIMULATION_PERCENT_OPTIONS.map((pct) => (
                    <option
                      key={pct}
                      value={pct}
                      className="bg-[var(--card-background)] text-[var(--text-primary)]"
                    >
                      {pct > 0 ? `+${pct}%` : `${pct}%`}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-4">
                <label
                  htmlFor="sim-expense-pct"
                  className="mb-1.5 block text-[12px] font-semibold text-[var(--text-secondary)]"
                >
                  Change in Expenses
                </label>
                <select
                  id="sim-expense-pct"
                  value={expensePct}
                  onChange={(e) => setExpensePct(Number(e.target.value))}
                  className={selectCls}
                >
                  {SIMULATION_PERCENT_OPTIONS.map((pct) => (
                    <option
                      key={pct}
                      value={pct}
                      className="bg-[var(--card-background)] text-[var(--text-primary)]"
                    >
                      {pct > 0 ? `+${pct}%` : `${pct}%`}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-4">
                <button
                  type="button"
                  onClick={handleRunSimulation}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--primary-color)] px-4 py-2.5 text-[13.5px] font-bold text-white dark:text-[#071426] shadow-sm transition-all hover:brightness-105 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-color)]"
                >
                  <Play className="h-4 w-4 fill-current" />
                  Run Simulation
                </button>
              </div>
            </div>
          </div>

          {/* Dynamic Simulation Output */}
          <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-[var(--border-color)] bg-[var(--form-background)] p-4">
            <div className="flex items-center gap-3.5">
              <span
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
                style={{
                  backgroundColor: "rgba(168, 85, 247, 0.14)",
                  color: "#A855F7",
                }}
              >
                <BarChart3 className="h-5.5 w-5.5" />
              </span>
              <div>
                <p className="text-[12px] font-semibold text-[var(--text-secondary)]">
                  Projected Net Cash Flow
                </p>
                <div className="mt-0.5 flex flex-wrap items-baseline gap-2.5">
                  <span
                    className="text-[24px] font-extrabold tracking-tight leading-tight"
                    style={{
                      color:
                        simulationResult.projectedNet >= 0
                          ? "var(--success-color)"
                          : "var(--error-color)",
                    }}
                  >
                    {formatINR(simulationResult.projectedNet)}
                  </span>
                  <span
                    className="rounded-md px-2 py-0.5 text-[12px] font-bold"
                    style={{
                      backgroundColor:
                        simulationResult.deltaPercent >= 0
                          ? "var(--badge-success-bg)"
                          : "var(--badge-error-bg)",
                      color:
                        simulationResult.deltaPercent >= 0
                          ? "var(--success-color)"
                          : "var(--error-color)",
                    }}
                  >
                    {simulationResult.deltaPercent >= 0 ? "+" : ""}
                    {simulationResult.deltaPercent.toFixed(1)}% vs baseline
                  </span>
                </div>
              </div>
            </div>

            <div className="text-[11.5px] text-[var(--text-secondary)] sm:text-right leading-relaxed">
              <p>
                Inflow:{" "}
                <strong className="text-[var(--text-primary)]">
                  {formatINR(simulationResult.projectedInflow)}
                </strong>
              </p>
              <p>
                Outflow:{" "}
                <strong className="text-[var(--text-primary)]">
                  {formatINR(simulationResult.projectedOutflow)}
                </strong>
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
