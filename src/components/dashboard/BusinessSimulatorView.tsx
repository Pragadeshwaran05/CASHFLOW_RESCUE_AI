"use client";

import React, { useId, useState } from "react";
import {
  AlertTriangle,
  BarChart3,
  ChevronRight,
  Database,
  Gamepad2,
  Loader2,
  Play,
  Settings,
  Target,
  TrendingUp,
  X,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  LabelList,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { BusinessDataset } from "@/data/dashboardData";
import {
  computeBusinessSimulation,
  formatINR,
  SCENARIO_PRESETS,
  ScenarioKey,
  SIM_PERIOD_OPTIONS,
  SimPeriodKey,
  SimulationOutput,
} from "@/data/businessSimulatorData";
import { useTheme } from "@/components/ThemeProvider";

interface BusinessSimulatorViewProps {
  business: BusinessDataset;
}

const cardCls =
  "rounded-2xl border border-[var(--border-color)] bg-[var(--card-background)] shadow-[0_6px_20px_-10px_var(--shadow-color)] theme-surface";

const selectCls =
  "w-full rounded-xl border border-[var(--input-border)] bg-[var(--input-background)] px-3.5 py-2.5 text-[13.5px] font-semibold text-[var(--text-primary)] focus:border-[var(--primary-color)] focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)]/20 cursor-pointer";

export function BusinessSimulatorView({ business }: BusinessSimulatorViewProps) {
  const { theme, mounted } = useTheme();
  const isDark = mounted && theme === "dark";

  const bannerWave1 = useId();
  const bannerWave2 = useId();
  const laptopGrad = useId();
  const barCurrentGrad = useId();
  const barSimGrad = useId();

  const [scenario, setScenario] = useState<ScenarioKey>("sales-growth");
  const [salesPct, setSalesPct] = useState<number>(20);
  const [expensePct, setExpensePct] = useState<number>(10);
  const [period, setPeriod] = useState<SimPeriodKey>("6m");
  const [isRunning, setIsRunning] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [showRationale, setShowRationale] = useState(false);

  const [result, setResult] = useState<SimulationOutput>(() =>
    computeBusinessSimulation(business, "sales-growth", 20, 10, "6m")
  );

  // Keep simulation anchored when user switches active business in the header
  const [trackedBusinessId, setTrackedBusinessId] = useState(business.id);
  if (trackedBusinessId !== business.id) {
    setTrackedBusinessId(business.id);
    setResult(computeBusinessSimulation(business, scenario, salesPct, expensePct, period));
  }

  const handleScenarioChange = (nextKey: ScenarioKey) => {
    setScenario(nextKey);
    const preset = SCENARIO_PRESETS.find((p) => p.key === nextKey);
    if (preset) {
      setSalesPct(preset.salesPct);
      setExpensePct(preset.expensePct);
    }
    setErrorMsg(null);
  };

  const handleRunSimulation = () => {
    setErrorMsg(null);
    if (salesPct <= -100 || expensePct <= -100) {
      setErrorMsg("Percentage changes must keep sales and expenses above -100%.");
      return;
    }

    setIsRunning(true);
    window.setTimeout(() => {
      try {
        const next = computeBusinessSimulation(
          business,
          scenario,
          salesPct,
          expensePct,
          period
        );
        setResult(next);
      } catch (err) {
        setErrorMsg(
          err instanceof Error
            ? err.message
            : "Unable to calculate simulation. Please check inputs and retry."
        );
      } finally {
        setIsRunning(false);
      }
    }, 280);
  };

  // Recharts theme tokens
  const axisColor = isDark ? "#A8B8CC" : "#64748B";
  const gridColor = isDark ? "#263D56" : "#E5EDF7";
  const currentColor = isDark ? "#08D9F2" : "#0EA5E9";
  const simColor = isDark ? "#A855F7" : "#9333EA";
  const tooltipBg = isDark ? "#10243D" : "#FFFFFF";
  const tooltipBorder = isDark ? "#294663" : "#D9E6F5";
  const tooltipText = isDark ? "#F1F5F9" : "#172B4D";

  const yMax = Math.max(
    6,
    Math.ceil(
      Math.max(
        ...result.chartData.flatMap((d) => [d.current, d.simulated])
      ) * 1.2
    )
  );

  const recColor =
    result.recommendationTone === "positive"
      ? isDark
        ? "#FBBF24"
        : "#0D6EFD"
      : result.recommendationTone === "warning"
      ? "var(--warning-color)"
      : "var(--error-color)";

  return (
    <div className="space-y-5 text-[var(--text-primary)]">
      {/* Banner Section with Business Strategy Illustration */}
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
            d="M340 160 C 490 88, 650 32, 830 68 C 950 92, 1020 26, 1100 14 L 1100 160 Z"
            fill={`url(#${bannerWave1})`}
          />
          <path
            d="M470 160 C 600 102, 740 120, 880 72 C 975 38, 1038 56, 1100 44 L 1100 160 Z"
            fill={`url(#${bannerWave2})`}
          />
        </svg>

        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="max-w-xl">
            <h2 className="inline-flex items-center gap-2.5 text-[23px] sm:text-[26px] font-extrabold tracking-tight text-[var(--text-primary)] leading-tight">
              <span>Business Simulator</span>
              <Gamepad2 className="h-6.5 w-6.5 text-[var(--primary-color)]" strokeWidth={2.1} />
            </h2>
            <p className="mt-1.5 text-[13.5px] sm:text-[14.5px] text-[var(--text-secondary)]">
              Simulate business scenarios, compare outcomes and choose the best financial strategy.
            </p>
          </div>

          {/* Right Strategy Illustration: Chess Piece + Laptop Chart + Coins */}
          <svg
            width="196"
            height="92"
            viewBox="0 0 196 92"
            fill="none"
            aria-hidden="true"
            className="hidden sm:block shrink-0"
          >
            <defs>
              <linearGradient id={laptopGrad} x1="62" y1="18" x2="146" y2="70" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#08D9F2" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#1685FF" />
              </linearGradient>
            </defs>
            {/* Chess Queen / King Strategy Piece */}
            <g transform="translate(8, 12)">
              <circle cx="22" cy="10" r="4" fill="#93C5FD" />
              <path d="M22 14 L15 24 L29 24 Z" fill="#DBEAFE" />
              <ellipse cx="22" cy="24" rx="10" ry="3.5" fill="#BFDBFE" />
              <path d="M16 27 L12 58 L32 58 L28 27 Z" fill="#E0F2FE" />
              <rect x="8" y="58" width="28" height="6" rx="3" fill="#93C5FD" />
              <rect x="6" y="64" width="32" height="5" rx="2.5" fill="#60A5FA" />
            </g>
            {/* Laptop with Rising Chart */}
            <path d="M62 20 L142 14 L138 64 L66 66 Z" fill="#0B2242" stroke={`url(#${laptopGrad})`} strokeWidth="2.6" />
            <rect x="76" y="45" width="9" height="14" rx="2" fill="#08D9F2" opacity="0.65" />
            <rect x="90" y="38" width="9" height="21" rx="2" fill="#08D9F2" opacity="0.82" />
            <rect x="104" y="30" width="9" height="29" rx="2" fill="#38BDF8" />
            <rect x="118" y="23" width="9" height="36" rx="2" fill="#A855F7" />
            <path d="M74 41 L126 20" stroke="#E0F7FF" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M52 67 L150 67 L142 78 L60 78 Z" fill="#1685FF" opacity="0.65" />
            {/* Stacked Coins */}
            <ellipse cx="168" cy="70" rx="14" ry="5" fill="#3B82F6" opacity="0.8" />
            <rect x="154" y="60" width="28" height="10" fill="#6366F1" opacity="0.7" />
            <ellipse cx="168" cy="60" rx="14" ry="5" fill="#818CF8" />
            <rect x="154" y="50" width="28" height="10" fill="#6366F1" opacity="0.85" />
            <ellipse cx="168" cy="50" rx="14" ry="5" fill="#A5B4FC" />
          </svg>
        </div>
      </header>

      {/* Main Two-Column Row: Simulation Setup + Simulation Results */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* LEFT: Simulation Setup */}
        <section className={`lg:col-span-5 p-5 sm:p-6 flex flex-col justify-between ${cardCls}`}>
          <div>
            <div className="flex items-center gap-2.5 pb-3.5 border-b border-[var(--divider-color)]">
              <Settings className="h-5 w-5 text-[var(--primary-color)]" strokeWidth={2.2} />
              <h3 className="text-[16.5px] font-bold text-[var(--text-primary)]">
                Simulation Setup
              </h3>
            </div>

            <div className="mt-5 space-y-5">
              {/* Select Scenario */}
              <div>
                <label
                  htmlFor="sim-scenario"
                  className="mb-1.5 block text-[13px] font-semibold text-[var(--text-secondary)]"
                >
                  Select Scenario
                </label>
                <select
                  id="sim-scenario"
                  value={scenario}
                  onChange={(e) => handleScenarioChange(e.target.value as ScenarioKey)}
                  className={selectCls}
                >
                  {SCENARIO_PRESETS.map((opt) => (
                    <option
                      key={opt.key}
                      value={opt.key}
                      className="bg-[var(--card-background)] text-[var(--text-primary)]"
                    >
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Change in Sales Slider */}
              <div>
                <div className="mb-2 flex items-center justify-between gap-2">
                  <label
                    htmlFor="sim-sales-slider"
                    className="text-[13px] font-semibold text-[var(--text-secondary)]"
                  >
                    Change in Sales
                  </label>
                  <span className="rounded-lg border border-[var(--input-border)] bg-[var(--form-background)] px-2.5 py-1 text-[12.5px] font-bold text-[var(--primary-color)] min-w-[58px] text-center">
                    {salesPct > 0 ? `+${salesPct}%` : `${salesPct}%`}
                  </span>
                </div>
                <input
                  id="sim-sales-slider"
                  type="range"
                  min={-30}
                  max={50}
                  step={1}
                  value={salesPct}
                  onChange={(e) => setSalesPct(Number(e.target.value))}
                  className="w-full h-2 rounded-full appearance-none bg-[var(--divider-color)] accent-[#08D9F2] cursor-pointer"
                />
                <div className="mt-1 flex justify-between text-[11px] text-[var(--text-secondary)]">
                  <span>-30%</span>
                  <span>0%</span>
                  <span>+50%</span>
                </div>
              </div>

              {/* Change in Expenses Slider */}
              <div>
                <div className="mb-2 flex items-center justify-between gap-2">
                  <label
                    htmlFor="sim-expense-slider"
                    className="text-[13px] font-semibold text-[var(--text-secondary)]"
                  >
                    Change in Expenses
                  </label>
                  <span
                    className="rounded-lg border border-[var(--input-border)] bg-[var(--form-background)] px-2.5 py-1 text-[12.5px] font-bold min-w-[58px] text-center"
                    style={{ color: "#A855F7" }}
                  >
                    {expensePct > 0 ? `+${expensePct}%` : `${expensePct}%`}
                  </span>
                </div>
                <input
                  id="sim-expense-slider"
                  type="range"
                  min={-30}
                  max={50}
                  step={1}
                  value={expensePct}
                  onChange={(e) => setExpensePct(Number(e.target.value))}
                  className="w-full h-2 rounded-full appearance-none bg-[var(--divider-color)] accent-[#A855F7] cursor-pointer"
                />
                <div className="mt-1 flex justify-between text-[11px] text-[var(--text-secondary)]">
                  <span>-30%</span>
                  <span>0%</span>
                  <span>+50%</span>
                </div>
              </div>

              {/* Simulation Period */}
              <div>
                <label
                  htmlFor="sim-period"
                  className="mb-1.5 block text-[13px] font-semibold text-[var(--text-secondary)]"
                >
                  Simulation Period
                </label>
                <select
                  id="sim-period"
                  value={period}
                  onChange={(e) => setPeriod(e.target.value as SimPeriodKey)}
                  className={selectCls}
                >
                  {SIM_PERIOD_OPTIONS.map((opt) => (
                    <option
                      key={opt.key}
                      value={opt.key}
                      className="bg-[var(--card-background)] text-[var(--text-primary)]"
                    >
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="mt-6 space-y-2.5">
            {errorMsg && (
              <div
                role="alert"
                className="flex items-center gap-2 rounded-xl border border-[var(--error-color)]/45 px-3 py-2 text-[12.5px] font-medium"
                style={{
                  backgroundColor: "var(--badge-error-bg)",
                  color: "var(--error-color)",
                }}
              >
                <AlertTriangle className="h-4 w-4 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            <button
              type="button"
              onClick={handleRunSimulation}
              disabled={isRunning}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--primary-color)] py-3 text-[14px] font-bold text-white dark:text-[#071426] shadow-sm transition-all hover:brightness-105 disabled:opacity-70 cursor-pointer disabled:cursor-not-allowed"
            >
              {isRunning ? (
                <>
                  <Loader2 className="h-4.5 w-4.5 animate-spin" />
                  Calculating Scenario…
                </>
              ) : (
                <>
                  <Play className="h-4 w-4 fill-current" />
                  Run Simulation
                </>
              )}
            </button>
          </div>
        </section>

        {/* RIGHT: Simulation Results Comparison Bar Chart */}
        <section className={`lg:col-span-7 p-5 sm:p-6 flex flex-col ${cardCls}`}>
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2.5">
              <BarChart3 className="h-5 w-5 text-[var(--primary-color)]" strokeWidth={2.2} />
              <h3 className="text-[16.5px] font-bold text-[var(--text-primary)]">
                Simulation Results
              </h3>
              <span className="rounded-full bg-[var(--active-surface)] px-2.5 py-0.5 text-[11px] font-bold text-[var(--primary-color)]">
                {result.scenarioLabel} • {result.periodLabel}
              </span>
            </div>

            <div className="flex items-center gap-4 text-[12.5px] font-semibold text-[var(--text-secondary)]">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: currentColor }} />
                Current Plan
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: simColor }} />
                Simulated Plan
              </span>
            </div>
          </div>

          <div className="h-[290px] w-full flex-1">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={result.chartData}
                margin={{ top: 26, right: 12, left: -12, bottom: 4 }}
                barGap={8}
              >
                <defs>
                  <linearGradient id={barCurrentGrad} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={currentColor} stopOpacity={1} />
                    <stop offset="100%" stopColor={currentColor} stopOpacity={0.72} />
                  </linearGradient>
                  <linearGradient id={barSimGrad} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={simColor} stopOpacity={1} />
                    <stop offset="100%" stopColor={simColor} stopOpacity={0.72} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
                <XAxis
                  dataKey="metric"
                  tick={{ fill: axisColor, fontSize: 12.5, fontWeight: 600 }}
                  axisLine={false}
                  tickLine={false}
                  dy={4}
                />
                <YAxis
                  domain={[0, yMax]}
                  tickFormatter={(v) => `${Number(v).toFixed(1)}L`}
                  tick={{ fill: axisColor, fontSize: 11.5 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  cursor={{
                    fill: isDark ? "rgba(56, 189, 248, 0.08)" : "rgba(33, 150, 243, 0.06)",
                  }}
                  contentStyle={{
                    backgroundColor: tooltipBg,
                    border: `1px solid ${tooltipBorder}`,
                    borderRadius: "12px",
                    fontSize: "12.5px",
                    color: tooltipText,
                  }}
                  formatter={(
                    value: number | string,
                    name: string
                  ) => [`₹${Math.round(Number(value) * 100000).toLocaleString("en-IN")}`, name]}
                />
                <Bar
                  dataKey="current"
                  name="Current Plan"
                  fill={`url(#${barCurrentGrad})`}
                  radius={[7, 7, 0, 0]}
                  maxBarSize={44}
                >
                  <LabelList
                    dataKey="currentLabel"
                    position="top"
                    offset={7}
                    style={{ fill: tooltipText, fontSize: "11px", fontWeight: 700 }}
                  />
                </Bar>
                <Bar
                  dataKey="simulated"
                  name="Simulated Plan"
                  fill={`url(#${barSimGrad})`}
                  radius={[7, 7, 0, 0]}
                  maxBarSize={44}
                >
                  <LabelList
                    dataKey="simulatedLabel"
                    position="top"
                    offset={7}
                    style={{ fill: tooltipText, fontSize: "11px", fontWeight: 700 }}
                  />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>
      </div>

      {/* Bottom Row: 3 Result Summary Cards */}
      <section
        aria-label="Simulation outcome summary"
        className="grid grid-cols-1 md:grid-cols-3 gap-4"
      >
        {/* Card 1: Projected Net Profit */}
        <div className={`flex items-center justify-between gap-3 p-5 transition-all hover:-translate-y-0.5 hover:border-[var(--primary-color)] ${cardCls}`}>
          <div className="flex items-center gap-3.5 min-w-0">
            <span
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl"
              style={{
                backgroundColor: "var(--badge-success-bg)",
                color: "var(--success-color)",
              }}
            >
              <TrendingUp className="h-6 w-6" strokeWidth={2.2} />
            </span>
            <div className="min-w-0">
              <p className="text-[12.5px] font-semibold text-[var(--text-secondary)]">
                Projected Net Profit
              </p>
              <p
                className="mt-0.5 text-[23px] font-extrabold tracking-tight leading-tight"
                style={{
                  color: result.simProfit >= 0 ? "var(--text-primary)" : "var(--error-color)",
                }}
              >
                {formatINR(result.simProfit)}
              </p>
            </div>
          </div>

          <span
            className="shrink-0 rounded-full px-2.5 py-1 text-[11.5px] font-bold"
            style={{
              backgroundColor:
                result.profitGrowthPct >= 0
                  ? "var(--badge-success-bg)"
                  : "var(--badge-error-bg)",
              color:
                result.profitGrowthPct >= 0
                  ? "var(--success-color)"
                  : "var(--error-color)",
            }}
          >
            {result.profitGrowthPct >= 0 ? "↑ +" : "↓ "}
            {result.profitGrowthPct.toFixed(1)}%
          </span>
        </div>

        {/* Card 2: Projected Cash Flow */}
        <div className={`flex items-center justify-between gap-3 p-5 transition-all hover:-translate-y-0.5 hover:border-[var(--primary-color)] ${cardCls}`}>
          <div className="flex items-center gap-3.5 min-w-0">
            <span
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl"
              style={{
                backgroundColor: "var(--badge-info-bg)",
                color: "var(--primary-color)",
              }}
            >
              <Database className="h-6 w-6" strokeWidth={2.2} />
            </span>
            <div className="min-w-0">
              <p className="text-[12.5px] font-semibold text-[var(--text-secondary)]">
                Projected Cash Flow
              </p>
              <p
                className="mt-0.5 text-[23px] font-extrabold tracking-tight leading-tight"
                style={{
                  color: result.simCashFlow >= 0 ? "var(--text-primary)" : "var(--error-color)",
                }}
              >
                {formatINR(result.simCashFlow)}
              </p>
            </div>
          </div>

          <span
            className="shrink-0 rounded-full px-2.5 py-1 text-[11.5px] font-bold"
            style={{
              backgroundColor:
                result.cashFlowGrowthPct >= 0
                  ? "var(--badge-success-bg)"
                  : "var(--badge-error-bg)",
              color:
                result.cashFlowGrowthPct >= 0
                  ? "var(--success-color)"
                  : "var(--error-color)",
            }}
          >
            {result.cashFlowGrowthPct >= 0 ? "↑ +" : "↓ "}
            {result.cashFlowGrowthPct.toFixed(1)}%
          </span>
        </div>

        {/* Card 3: AI Recommendation */}
        <button
          type="button"
          onClick={() => setShowRationale((prev) => !prev)}
          className={`group flex items-center justify-between gap-3 p-5 text-left transition-all hover:-translate-y-0.5 hover:border-[var(--primary-color)] cursor-pointer ${cardCls}`}
        >
          <div className="flex items-center gap-3.5 min-w-0">
            <span
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl"
              style={{ backgroundColor: "rgba(168, 85, 247, 0.16)", color: "#A855F7" }}
            >
              <Target className="h-6 w-6" strokeWidth={2.2} />
            </span>
            <div className="min-w-0">
              <p className="text-[12.5px] font-semibold text-[var(--text-secondary)]">
                Recommendation
              </p>
              <p
                className="mt-0.5 text-[16.5px] font-extrabold leading-snug truncate"
                style={{ color: recColor }}
              >
                {result.recommendationTitle}
              </p>
            </div>
          </div>

          <ChevronRight className="h-5 w-5 shrink-0 text-[var(--text-secondary)] transition-transform group-hover:translate-x-1 group-hover:text-[var(--primary-color)]" />
        </button>
      </section>

      {/* Expandable Recommendation Rationale */}
      {showRationale && (
        <div
          role="region"
          aria-label="Simulation recommendation rationale"
          className={`flex items-start justify-between gap-4 p-4.5 border-[var(--primary-color)]/40 ${cardCls}`}
        >
          <div>
            <p className="text-[14px] font-bold text-[var(--text-primary)]">
              Why CashFlow Rescue AI recommends: {result.recommendationTitle}
            </p>
            <p className="mt-1 text-[13.5px] text-[var(--text-secondary)] leading-relaxed">
              {result.recommendationReason}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowRationale(false)}
            aria-label="Close rationale"
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-[var(--text-secondary)] hover:bg-[var(--hover-surface)] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
}
