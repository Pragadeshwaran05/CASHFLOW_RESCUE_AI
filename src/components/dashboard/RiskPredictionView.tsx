"use client";

import React, { useId, useState } from "react";
import {
  AlertTriangle,
  BarChart3,
  CheckCircle2,
  Database,
  Layers,
  Lightbulb,
  Package,
  ShieldCheck,
  TrendingDown,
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
  RISK_CATEGORIES,
  RISK_PROBABILITY_30D,
  RISK_RECOMMENDATIONS,
  RISK_TIMEFRAME_OPTIONS,
  RISK_TREND_SERIES,
  RiskTimeframeKey,
} from "@/data/riskPredictionData";
import { useTheme } from "@/components/ThemeProvider";

interface RiskPredictionViewProps {
  businessName?: string;
}

const cardCls =
  "rounded-2xl border border-[var(--border-color)] bg-[var(--card-background)] shadow-[0_6px_20px_-10px_var(--shadow-color)] theme-surface";

export function RiskPredictionView({ businessName }: RiskPredictionViewProps) {
  const { theme, mounted } = useTheme();
  const isDark = mounted && theme === "dark";

  const bannerWave1 = useId();
  const bannerWave2 = useId();
  const botBodyGrad = useId();
  const riskAreaGrad = useId();
  const shieldGrad = useId();

  const [timeframe, setTimeframe] = useState<RiskTimeframeKey>("6m");
  const trendData = RISK_TREND_SERIES[timeframe];
  const latestScore = trendData[trendData.length - 1]?.score ?? 42;

  const axisColor = isDark ? "#A8B8CC" : "#64748B";
  const gridColor = isDark ? "#263D56" : "#E5EDF7";
  const lineColor = isDark ? "#08D9F2" : "#0EA5E9";
  const tooltipBg = isDark ? "#10243D" : "#FFFFFF";
  const tooltipBorder = isDark ? "#294663" : "#D9E6F5";
  const tooltipText = isDark ? "#F1F5F9" : "#172B4D";

  const getCategoryIcon = (id: string) => {
    if (id === "cashflow") return Wallet;
    if (id === "expense") return Database;
    if (id === "revenue") return BarChart3;
    return Package;
  };

  const getLevelStyles = (level: "High" | "Medium" | "Low") => {
    if (level === "High") {
      return {
        color: isDark ? "#FB7185" : "#E5484D",
        bg: "var(--badge-error-bg)",
        bar: isDark ? "#F43F5E" : "#E5484D",
      };
    }
    if (level === "Medium") {
      return {
        color: isDark ? "#FBBF24" : "#D97706",
        bg: "var(--badge-warning-bg)",
        bar: isDark ? "#FBBF24" : "#F59E0B",
      };
    }
    return {
      color: "var(--success-color)",
      bg: "var(--badge-success-bg)",
      bar: isDark ? "#22C58B" : "#16A36A",
    };
  };

  return (
    <div className="space-y-5 text-[var(--text-primary)]">
      {/* Hero Banner */}
      <header className={`relative overflow-hidden px-6 py-5 sm:px-7 sm:py-6 ${cardCls}`}>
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
              <stop offset="100%" style={{ stopColor: "var(--secondary-color)" }} stopOpacity="0.22" />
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
          <div className="max-w-xl">
            <h2 className="text-[22px] sm:text-[26px] font-extrabold tracking-tight text-[var(--text-primary)] leading-tight">
              Financial Risk Prediction <span aria-hidden="true">🎯</span>
            </h2>
            <p className="mt-1.5 text-[13.5px] sm:text-[14.5px] text-[var(--text-secondary)]">
              Predicts upcoming financial risks, assesses their impact and helps you take preventive action.
              {businessName ? ` • ${businessName}` : ""}
            </p>
          </div>

          {/* Right Illustration: Growth Chart + Shield + AI Robot */}
          <div className="flex items-end justify-end gap-3.5 shrink-0 self-end sm:self-center">
            {/* Growth Chart */}
            <svg width="64" height="52" viewBox="0 0 64 52" fill="none" aria-hidden="true" className="hidden sm:block">
              <rect x="6" y="34" width="9" height="14" rx="2" fill="#1685FF" opacity="0.6" />
              <rect x="19" y="27" width="9" height="21" rx="2" fill="#1685FF" opacity="0.78" />
              <rect x="32" y="20" width="9" height="28" rx="2" fill="#0EA5E9" opacity="0.92" />
              <rect x="45" y="13" width="9" height="35" rx="2" fill="#08D9F2" />
              <path
                d="M6 29 L 28 20 L 52 7"
                stroke={isDark ? "#08D9F2" : "#1264E8"}
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path d="M44 6 L 56 5 L 53 16 Z" fill={isDark ? "#08D9F2" : "#1264E8"} />
            </svg>

            {/* Glowing Shield */}
            <svg width="56" height="62" viewBox="0 0 56 62" fill="none" aria-hidden="true" className="hidden sm:block">
              <defs>
                <linearGradient id={shieldGrad} x1="6" y1="6" x2="50" y2="58" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#08D9F2" />
                  <stop offset="100%" stopColor="#1685FF" />
                </linearGradient>
              </defs>
              <path
                d="M28 4 L48 12 V29 C48 42.5 39.2 52.8 28 58 C16.8 52.8 8 42.5 8 29 V12 L28 4 Z"
                fill={`url(#${shieldGrad})`}
                fillOpacity="0.22"
                stroke={`url(#${shieldGrad})`}
                strokeWidth="2.8"
              />
              <path
                d="M20 31 L25.5 36.5 L37 24"
                stroke={isDark ? "#FFFFFF" : "#1264E8"}
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            {/* AI Robot Assistant */}
            <svg width="78" height="68" viewBox="0 0 104 86" fill="none" aria-hidden="true">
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

      {/* 4 Risk Summary Cards */}
      <section
        aria-label="Risk summary metrics"
        className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4"
      >
        {/* Overall Risk Score */}
        <div className={`flex items-center gap-4 p-4.5 transition-all hover:-translate-y-0.5 hover:border-[var(--primary-color)] ${cardCls}`}>
          <span
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl"
            style={{ backgroundColor: "var(--badge-success-bg)", color: "var(--success-color)" }}
          >
            <ShieldCheck className="h-6 w-6" strokeWidth={2.2} />
          </span>
          <div className="min-w-0">
            <p className="text-[12.5px] font-semibold text-[var(--text-secondary)]">
              Overall Risk Score
            </p>
            <p className="mt-0.5 text-[23px] font-extrabold tracking-tight text-[var(--text-primary)] leading-tight">
              42 <span className="text-[16px] font-bold text-[var(--text-secondary)]">/ 100</span>
            </p>
            <p
              className="mt-1 text-[11.5px] font-semibold truncate"
              style={{ color: "var(--success-color)" }}
            >
              ↓ -18 pts vs last month
            </p>
          </div>
        </div>

        {/* Cash Flow Risk */}
        <div className={`flex items-center gap-4 p-4.5 transition-all hover:-translate-y-0.5 hover:border-[var(--primary-color)] ${cardCls}`}>
          <span
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl"
            style={{ backgroundColor: "var(--badge-error-bg)", color: "var(--error-color)" }}
          >
            <Database className="h-6 w-6" strokeWidth={2.2} />
          </span>
          <div className="min-w-0">
            <p className="text-[12.5px] font-semibold text-[var(--text-secondary)]">
              Cash Flow Risk
            </p>
            <p className="mt-0.5 text-[23px] font-extrabold tracking-tight text-[var(--text-primary)] leading-tight">
              68%
            </p>
            <p
              className="mt-1 text-[11.5px] font-semibold truncate"
              style={{ color: "var(--error-color)" }}
            >
              ▲ +12% vs last month
            </p>
          </div>
        </div>

        {/* Expense Risk */}
        <div className={`flex items-center gap-4 p-4.5 transition-all hover:-translate-y-0.5 hover:border-[var(--primary-color)] ${cardCls}`}>
          <span
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl"
            style={{ backgroundColor: "var(--badge-warning-bg)", color: "var(--warning-color)" }}
          >
            <BarChart3 className="h-6 w-6" strokeWidth={2.2} />
          </span>
          <div className="min-w-0">
            <p className="text-[12.5px] font-semibold text-[var(--text-secondary)]">
              Expense Risk
            </p>
            <p className="mt-0.5 text-[23px] font-extrabold tracking-tight text-[var(--text-primary)] leading-tight">
              37%
            </p>
            <p
              className="mt-1 text-[11.5px] font-semibold truncate"
              style={{ color: "var(--success-color)" }}
            >
              ▼ -8% vs last month
            </p>
          </div>
        </div>

        {/* Revenue Risk */}
        <div className={`flex items-center gap-4 p-4.5 transition-all hover:-translate-y-0.5 hover:border-[var(--primary-color)] ${cardCls}`}>
          <span
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl"
            style={{ backgroundColor: "var(--badge-info-bg)", color: "var(--primary-color)" }}
          >
            <TrendingUp className="h-6 w-6" strokeWidth={2.2} />
          </span>
          <div className="min-w-0">
            <p className="text-[12.5px] font-semibold text-[var(--text-secondary)]">
              Revenue Risk
            </p>
            <p className="mt-0.5 text-[23px] font-extrabold tracking-tight text-[var(--text-primary)] leading-tight">
              28%
            </p>
            <p
              className="mt-1 text-[11.5px] font-semibold truncate"
              style={{ color: "var(--success-color)" }}
            >
              ▼ -6% vs last month
            </p>
          </div>
        </div>
      </section>

      {/* Row 2: Risk Trend Analysis (Left) + Predicted Risk Categories (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Risk Trend Analysis */}
        <section className={`lg:col-span-7 p-5 flex flex-col ${cardCls}`}>
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2.5">
              <TrendingUp className="h-5 w-5 text-[var(--primary-color)]" strokeWidth={2.2} />
              <h3 className="text-[16.5px] font-bold text-[var(--text-primary)]">
                Risk Trend Analysis
              </h3>
            </div>

            <div className="flex items-center gap-2.5">
              <span
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--primary-color)]/45 px-2.5 py-1 text-[12px] font-bold"
                style={{
                  backgroundColor: "var(--badge-info-bg)",
                  color: "var(--primary-color)",
                }}
              >
                Risk Score: {latestScore}
              </span>
              <select
                aria-label="Select risk trend period"
                value={timeframe}
                onChange={(e) => setTimeframe(e.target.value as RiskTimeframeKey)}
                className="rounded-lg border border-[var(--input-border)] bg-[var(--input-background)] px-3 py-1.5 text-[12px] font-semibold text-[var(--text-primary)] focus:border-[var(--primary-color)] focus:outline-none cursor-pointer"
              >
                {RISK_TIMEFRAME_OPTIONS.map((opt) => (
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
              <AreaChart data={trendData} margin={{ top: 14, right: 16, left: -16, bottom: 2 }}>
                <defs>
                  <linearGradient id={riskAreaGrad} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={lineColor} stopOpacity={isDark ? 0.34 : 0.24} />
                    <stop offset="100%" stopColor={lineColor} stopOpacity={0.02} />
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
                  domain={[0, 100]}
                  ticks={[0, 20, 40, 60, 80, 100]}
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
                  labelFormatter={(_label, payload) =>
                    payload?.[0]?.payload?.fullMonth ?? _label
                  }
                  formatter={(value: number | string) => [`${value} / 100`, "Risk Score"]}
                />
                <Area
                  type="monotone"
                  dataKey="score"
                  name="Risk Score"
                  stroke={lineColor}
                  strokeWidth={2.8}
                  fill={`url(#${riskAreaGrad})`}
                  dot={{
                    r: 4.5,
                    fill: isDark ? "#10243D" : "#FFFFFF",
                    stroke: lineColor,
                    strokeWidth: 2.5,
                  }}
                  activeDot={{
                    r: 6.5,
                    fill: lineColor,
                    stroke: "#FFFFFF",
                    strokeWidth: 2,
                  }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </section>

        {/* Predicted Risk Categories */}
        <section className={`lg:col-span-5 p-5 flex flex-col ${cardCls}`}>
          <div className="flex items-center gap-2.5 pb-3.5 border-b border-[var(--divider-color)]">
            <Layers className="h-5 w-5 text-[var(--primary-color)]" strokeWidth={2.2} />
            <h3 className="text-[16.5px] font-bold text-[var(--text-primary)]">
              Predicted Risk Categories
            </h3>
          </div>

          <ul className="mt-4 flex-1 flex flex-col justify-between gap-4">
            {RISK_CATEGORIES.map((cat) => {
              const Icon = getCategoryIcon(cat.id);
              const style = getLevelStyles(cat.level);
              return (
                <li key={cat.id} className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2.5 min-w-0">
                      <span
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
                        style={{ backgroundColor: style.bg, color: style.color }}
                      >
                        <Icon className="h-4 w-4" strokeWidth={2.1} />
                      </span>
                      <span className="truncate text-[13.5px] font-semibold text-[var(--text-primary)]">
                        {cat.label}
                      </span>
                    </span>

                    <span className="inline-flex items-center gap-2.5 shrink-0">
                      <span className="text-[13px] font-extrabold text-[var(--text-primary)]">
                        {cat.percentage}%
                      </span>
                      <span
                        className="inline-flex w-[64px] justify-center rounded-full py-0.5 text-[11.5px] font-bold"
                        style={{ backgroundColor: style.bg, color: style.color }}
                      >
                        {cat.level}
                      </span>
                    </span>
                  </div>

                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-[var(--divider-color)]">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${cat.percentage}%`,
                        backgroundColor: style.bar,
                      }}
                    />
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      </div>

      {/* Row 3: Risk Probability (Next 30 Days) + AI Insights & Recommendations */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Risk Probability (Next 30 Days) */}
        <section className={`lg:col-span-7 p-5 ${cardCls}`}>
          <div className="flex items-center gap-2.5 mb-4">
            <ShieldCheck className="h-5 w-5 text-[var(--primary-color)]" strokeWidth={2.2} />
            <h3 className="text-[16.5px] font-bold text-[var(--text-primary)]">
              Risk Probability{" "}
              <span className="font-medium text-[14px] text-[var(--text-secondary)]">
                (Next 30 Days)
              </span>
            </h3>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
            {RISK_PROBABILITY_30D.map((item) => {
              const Icon =
                item.id === "high"
                  ? AlertTriangle
                  : item.id === "medium"
                  ? AlertTriangle
                  : item.id === "low"
                  ? CheckCircle2
                  : TrendingDown;
              const accent =
                item.id === "high"
                  ? { bg: "var(--badge-error-bg)", color: "var(--error-color)" }
                  : item.id === "medium"
                  ? { bg: "var(--badge-warning-bg)", color: "var(--warning-color)" }
                  : item.id === "low"
                  ? { bg: "var(--badge-success-bg)", color: "var(--success-color)" }
                  : { bg: "var(--badge-info-bg)", color: "var(--success-color)" };

              return (
                <div
                  key={item.id}
                  className="flex flex-col justify-between rounded-xl border border-[var(--border-color)] bg-[var(--form-background)] p-4 transition-all hover:-translate-y-0.5 hover:border-[var(--primary-color)]"
                >
                  <div className="flex items-center gap-2">
                    <span
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg"
                      style={{ backgroundColor: accent.bg, color: accent.color }}
                    >
                      <Icon className="h-4 w-4" strokeWidth={2.2} />
                    </span>
                    <span className="text-[12px] font-semibold text-[var(--text-secondary)] leading-tight">
                      {item.label}
                    </span>
                  </div>
                  <p
                    className="mt-3 text-[24px] font-extrabold tracking-tight leading-none"
                    style={{
                      color: item.id === "change" ? "var(--success-color)" : "var(--text-primary)",
                    }}
                  >
                    {item.value}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* AI Insights & Recommendations */}
        <section className={`lg:col-span-5 p-5 flex flex-col justify-between ${cardCls}`}>
          <div>
            <div className="flex items-center gap-2.5 pb-3.5 border-b border-[var(--divider-color)]">
              <Lightbulb className="h-5 w-5 text-[var(--primary-color)]" strokeWidth={2.2} />
              <h3 className="text-[16.5px] font-bold text-[var(--text-primary)]">
                AI Insights &amp; Recommendations
              </h3>
            </div>

            <ul className="mt-4 space-y-3">
              {RISK_RECOMMENDATIONS.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-[var(--text-primary)]"
                >
                  <CheckCircle2
                    className="h-5 w-5 shrink-0 mt-0.5"
                    style={{ color: "var(--success-color)" }}
                    strokeWidth={2.2}
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
}
