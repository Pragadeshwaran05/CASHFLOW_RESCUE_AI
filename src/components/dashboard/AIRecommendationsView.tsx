"use client";

import React, { useEffect, useId, useMemo, useRef, useState } from "react";
import {
  Activity,
  BarChart3,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Megaphone,
  Package,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  Wallet,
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
  AIRecommendation,
  APPLIED_RECS_STORAGE_KEY,
  formatINR,
  generateRecommendations,
  RecBadgeType,
  RecIconKey,
} from "@/data/aiRecommendationsData";
import { useTheme } from "@/components/ThemeProvider";

interface AIRecommendationsViewProps {
  business: BusinessDataset;
}

const cardCls =
  "rounded-2xl border border-[var(--border-color)] bg-[var(--card-background)] shadow-[0_6px_20px_-10px_var(--shadow-color)] theme-surface";

function getIconComponent(icon: RecIconKey) {
  switch (icon) {
    case "trending":
      return TrendingUp;
    case "expense":
      return Wallet;
    case "marketing":
      return Megaphone;
    case "inventory":
      return Package;
    case "shield":
      return ShieldCheck;
  }
}

function getIconPalette(icon: RecIconKey) {
  switch (icon) {
    case "trending":
      return { bg: "rgba(0, 214, 143, 0.14)", color: "#00D68F" };
    case "expense":
      return { bg: "rgba(168, 85, 247, 0.15)", color: "#A855F7" };
    case "marketing":
      return { bg: "rgba(56, 189, 248, 0.16)", color: "#38BDF8" };
    case "inventory":
      return { bg: "rgba(245, 158, 11, 0.16)", color: "#F59E0B" };
    case "shield":
      return { bg: "rgba(8, 217, 242, 0.15)", color: "#08D9F2" };
  }
}

function getBadgeStyle(badge: RecBadgeType, isDark: boolean) {
  switch (badge) {
    case "High Impact":
      return {
        bg: "rgba(0, 214, 143, 0.14)",
        color: isDark ? "#34D399" : "#059669",
        border: "rgba(0, 214, 143, 0.4)",
      };
    case "Cost Saving":
      return {
        bg: "rgba(56, 189, 248, 0.14)",
        color: isDark ? "#38BDF8" : "#0284C7",
        border: "rgba(56, 189, 248, 0.4)",
      };
    case "Growth":
      return {
        bg: "rgba(168, 85, 247, 0.16)",
        color: isDark ? "#C084FC" : "#7E22CE",
        border: "rgba(168, 85, 247, 0.4)",
      };
    case "Efficiency":
      return {
        bg: "rgba(245, 158, 11, 0.16)",
        color: isDark ? "#FBBF24" : "#B45309",
        border: "rgba(245, 158, 11, 0.4)",
      };
    case "Risk Control":
      return {
        bg: "rgba(244, 63, 117, 0.14)",
        color: isDark ? "#FB7185" : "#BE123C",
        border: "rgba(244, 63, 117, 0.4)",
      };
  }
}

export function AIRecommendationsView({ business }: AIRecommendationsViewProps) {
  const { theme, mounted } = useTheme();
  const isDark = mounted && theme === "dark";

  const bannerWave1 = useId();
  const bannerWave2 = useId();
  const botBodyGrad = useId();
  const barCurrentGrad = useId();
  const barAfterGrad = useId();

  const [appliedIds, setAppliedIds] = useState<string[]>([]);
  const [selectedRec, setSelectedRec] = useState<AIRecommendation | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const detailDialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(APPLIED_RECS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as string[];
        if (Array.isArray(parsed)) setAppliedIds(parsed);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 3000);
    return () => window.clearTimeout(t);
  }, [toast]);

  useEffect(() => {
    const dialog = detailDialogRef.current;
    if (!dialog) return;
    if (selectedRec && !dialog.open) dialog.showModal();
    else if (!selectedRec && dialog.open) dialog.close();
  }, [selectedRec]);

  const result = useMemo(
    () => generateRecommendations(business, appliedIds),
    [business, appliedIds]
  );

  const toggleApplied = (rec: AIRecommendation) => {
    setAppliedIds((prev) => {
      const exists = prev.includes(rec.id);
      const next = exists ? prev.filter((id) => id !== rec.id) : [...prev, rec.id];
      try {
        window.localStorage.setItem(APPLIED_RECS_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      setToast(
        exists
          ? `Removed "${rec.title}" from applied plan.`
          : `Applied "${rec.title}" — Expected Impact chart updated.`
      );
      return next;
    });
  };

  const handleRefreshAnalysis = () => {
    setRefreshing(true);
    window.setTimeout(() => {
      setRefreshing(false);
      setToast(`Recommendations refreshed for ${business.name}.`);
    }, 350);
  };

  const appliedForBusiness = result.recommendations.filter((r) =>
    appliedIds.includes(r.id)
  ).length;

  // Chart theming synced to global CSS tokens
  const axisColor = isDark ? "#A8B8CC" : "#64748B";
  const gridColor = isDark ? "#263D56" : "#E5EDF7";
  const currentColor = isDark ? "#08D9F2" : "#0EA5E9";
  const afterColor = isDark ? "#A855F7" : "#9333EA";
  const tooltipBg = isDark ? "#10243D" : "#FFFFFF";
  const tooltipBorder = isDark ? "#294663" : "#D9E6F5";
  const tooltipText = isDark ? "#F1F5F9" : "#172B4D";

  const yMax = Math.max(
    6,
    Math.ceil(
      Math.max(...result.chartData.flatMap((d) => [d.current, d.projected])) * 1.2
    )
  );

  const healthColor =
    result.businessHealthLabel === "Needs Attention"
      ? "var(--warning-color)"
      : "var(--success-color)";

  const riskColor =
    result.riskLevel === "Low"
      ? "var(--success-color)"
      : result.riskLevel === "Medium"
      ? "var(--warning-color)"
      : "var(--error-color)";

  return (
    <div className="space-y-5 text-[var(--text-primary)]">
      {/* Live Feedback Toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-xl border border-[var(--primary-color)] bg-[var(--card-background)] px-4 py-3 text-[13px] font-semibold text-[var(--text-primary)] shadow-lg"
        >
          <CheckCircle2 className="h-4.5 w-4.5 shrink-0" style={{ color: "var(--success-color)" }} />
          <span>{toast}</span>
          <button
            type="button"
            onClick={() => setToast(null)}
            aria-label="Dismiss notification"
            className="ml-1 opacity-70 hover:opacity-100 cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Hero Banner with AI Robot + Growth Chart */}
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
            <h2 className="inline-flex items-center gap-2.5 text-[23px] sm:text-[26px] font-extrabold tracking-tight text-[var(--text-primary)] leading-tight">
              <span>AI Recommendations</span>
              <Sparkles className="h-6 w-6 text-[var(--primary-color)]" strokeWidth={2.2} />
            </h2>
            <p className="mt-1.5 text-[13.5px] sm:text-[14.5px] text-[var(--text-secondary)]">
              Get personalized insights and actionable recommendations based on your business data.
            </p>
          </div>

          {/* Right: AI Robot + Financial Growth Chart */}
          <div className="flex items-end justify-end gap-3.5 shrink-0 self-end sm:self-center">
            <svg width="80" height="70" viewBox="0 0 104 86" fill="none" aria-hidden="true">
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

            <div className="hidden sm:flex h-[68px] w-[86px] items-center justify-center rounded-xl border border-[var(--border-color)] bg-[var(--active-surface)] p-2">
              <svg width="68" height="48" viewBox="0 0 68 48" fill="none" aria-hidden="true">
                <rect x="6" y="31" width="9" height="13" rx="2" fill="#1685FF" opacity="0.58" />
                <rect x="19" y="25" width="9" height="19" rx="2" fill="#1685FF" opacity="0.76" />
                <rect x="32" y="18" width="9" height="26" rx="2" fill="#0EA5E9" opacity="0.92" />
                <rect x="45" y="11" width="9" height="33" rx="2" fill="#08D9F2" />
                <path
                  d="M6 27 L 28 18 L 54 6"
                  stroke={isDark ? "#08D9F2" : "#1264E8"}
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <path d="M45 5 L 58 4 L 55 15 Z" fill={isDark ? "#08D9F2" : "#1264E8"} />
              </svg>
            </div>
          </div>
        </div>
      </header>

      {/* 4 Business Overview Cards */}
      <section
        aria-label="Business recommendation overview"
        className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4"
      >
        {/* Card 1: Overall Business Health */}
        <div className={`flex items-center gap-4 p-4.5 transition-all hover:-translate-y-0.5 hover:border-[var(--primary-color)] ${cardCls}`}>
          <span
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl"
            style={{ backgroundColor: "var(--badge-success-bg)", color: healthColor }}
          >
            <Activity className="h-6 w-6" strokeWidth={2.2} />
          </span>
          <div className="min-w-0">
            <p className="text-[12.5px] font-semibold text-[var(--text-secondary)]">
              Overall Business Health
            </p>
            <p
              className="mt-0.5 text-[22px] font-extrabold tracking-tight leading-tight"
              style={{ color: healthColor }}
            >
              {result.businessHealthLabel}
            </p>
          </div>
        </div>

        {/* Card 2: Expected Profit Growth (shows modeled sales/profit growth) */}
        <div className={`flex items-center gap-4 p-4.5 transition-all hover:-translate-y-0.5 hover:border-[var(--primary-color)] ${cardCls}`}>
          <span
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl"
            style={{ backgroundColor: "var(--badge-info-bg)", color: "var(--success-color)" }}
          >
            <TrendingUp className="h-6 w-6" strokeWidth={2.2} />
          </span>
          <div className="min-w-0">
            <p className="text-[12.5px] font-semibold text-[var(--text-secondary)]">
              Expected Profit Growth
            </p>
            <p
              className="mt-0.5 text-[22px] font-extrabold tracking-tight leading-tight"
              style={{ color: "var(--success-color)" }}
            >
              +{result.salesLiftTotalPct.toFixed(1)}%
            </p>
          </div>
        </div>

        {/* Card 3: Risk Level */}
        <div className={`flex items-center gap-4 p-4.5 transition-all hover:-translate-y-0.5 hover:border-[var(--primary-color)] ${cardCls}`}>
          <span
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl"
            style={{ backgroundColor: "rgba(168, 85, 247, 0.14)", color: "#A855F7" }}
          >
            <ShieldCheck className="h-6 w-6" strokeWidth={2.2} />
          </span>
          <div className="min-w-0">
            <p className="text-[12.5px] font-semibold text-[var(--text-secondary)]">
              Risk Level
            </p>
            <p
              className="mt-0.5 text-[22px] font-extrabold tracking-tight leading-tight"
              style={{ color: riskColor }}
            >
              {result.riskLevel}
            </p>
          </div>
        </div>

        {/* Card 4: Recommendation Count */}
        <div className={`flex items-center gap-4 p-4.5 transition-all hover:-translate-y-0.5 hover:border-[var(--primary-color)] ${cardCls}`}>
          <span
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl"
            style={{ backgroundColor: "var(--badge-info-bg)", color: "var(--primary-color)" }}
          >
            <Calendar className="h-6 w-6" strokeWidth={2.2} />
          </span>
          <div className="min-w-0">
            <p className="text-[12.5px] font-semibold text-[var(--text-secondary)]">
              Recommendation Count
            </p>
            <p className="mt-0.5 text-[22px] font-extrabold tracking-tight text-[var(--primary-color)] leading-tight">
              {result.recommendations.length} Actions
            </p>
          </div>
        </div>
      </section>

      {/* Main Two-Column Row: Top AI Recommendations (Left) + Expected Impact & Overall Suggestion (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* LEFT: Top AI Recommendations */}
        <section className={`lg:col-span-6 xl:col-span-7 p-5 flex flex-col ${cardCls}`}>
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5 border-b border-[var(--divider-color)]">
            <div className="flex items-center gap-2.5">
              <Sparkles className="h-5 w-5 text-[var(--primary-color)]" strokeWidth={2.2} />
              <h3 className="text-[16.5px] font-bold text-[var(--text-primary)]">
                Top AI Recommendations
              </h3>
              {appliedForBusiness > 0 && (
                <span
                  className="rounded-full px-2.5 py-0.5 text-[11px] font-bold"
                  style={{
                    backgroundColor: "var(--badge-success-bg)",
                    color: "var(--success-color)",
                  }}
                >
                  {appliedForBusiness} applied
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={handleRefreshAnalysis}
              disabled={refreshing}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--input-border)] bg-[var(--form-background)] px-2.5 py-1 text-[12px] font-semibold text-[var(--text-secondary)] hover:border-[var(--primary-color)] hover:text-[var(--primary-color)] cursor-pointer disabled:opacity-60"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}`} />
              Refresh
            </button>
          </div>

          <ul className="mt-2 divide-y divide-[var(--divider-color)] flex-1 flex flex-col justify-between">
            {result.recommendations.map((rec) => {
              const Icon = getIconComponent(rec.icon);
              const iconPalette = getIconPalette(rec.icon);
              const badgeStyle = getBadgeStyle(rec.badge, isDark);
              const isApplied = appliedIds.includes(rec.id);

              return (
                <li key={rec.id}>
                  <button
                    type="button"
                    onClick={() => setSelectedRec(rec)}
                    className="group flex w-full items-center justify-between gap-3 py-3.5 px-2 -mx-2 rounded-xl text-left transition-colors hover:bg-[var(--hover-surface)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-color)]"
                  >
                    <div className="flex items-start gap-3.5 min-w-0">
                      <span
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-transform group-hover:scale-105"
                        style={{
                          backgroundColor: iconPalette.bg,
                          color: iconPalette.color,
                        }}
                      >
                        <Icon className="h-5.5 w-5.5" strokeWidth={2.1} />
                      </span>

                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h4 className="text-[14.5px] font-bold text-[var(--text-primary)] leading-snug">
                            {rec.title}
                          </h4>
                          {isApplied && (
                            <span
                              className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10.5px] font-bold"
                              style={{
                                backgroundColor: "var(--badge-success-bg)",
                                color: "var(--success-color)",
                              }}
                            >
                              <CheckCircle2 className="h-3 w-3" />
                              Applied
                            </span>
                          )}
                        </div>
                        <p className="mt-0.5 text-[12.5px] leading-snug text-[var(--text-secondary)]">
                          {rec.description}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5 shrink-0">
                      <span
                        className="hidden sm:inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-bold whitespace-nowrap"
                        style={{
                          backgroundColor: badgeStyle.bg,
                          color: badgeStyle.color,
                          borderColor: badgeStyle.border,
                        }}
                      >
                        {rec.badge}
                      </span>
                      <ChevronRight className="h-4.5 w-4.5 text-[var(--text-secondary)] transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--primary-color)]" />
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>

        {/* RIGHT: Expected Impact Chart + Overall Suggestion */}
        <div className="lg:col-span-6 xl:col-span-5 flex flex-col gap-5">
          {/* Expected Impact Comparison Bar Chart */}
          <section className={`p-5 flex-1 flex flex-col ${cardCls}`}>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2.5">
                <BarChart3 className="h-5 w-5 text-[var(--primary-color)]" strokeWidth={2.2} />
                <h3 className="text-[16.5px] font-bold text-[var(--text-primary)]">
                  Expected Impact
                </h3>
              </div>

              <div className="flex items-center gap-3.5 text-[11.5px] font-semibold text-[var(--text-secondary)]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: currentColor }} />
                  Current
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: afterColor }} />
                  After AI Actions
                </span>
              </div>
            </div>

            <div className="h-[250px] w-full flex-1">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={result.chartData}
                  margin={{ top: 24, right: 8, left: -16, bottom: 2 }}
                  barGap={6}
                >
                  <defs>
                    <linearGradient id={barCurrentGrad} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={currentColor} stopOpacity={1} />
                      <stop offset="100%" stopColor={currentColor} stopOpacity={0.72} />
                    </linearGradient>
                    <linearGradient id={barAfterGrad} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={afterColor} stopOpacity={1} />
                      <stop offset="100%" stopColor={afterColor} stopOpacity={0.72} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
                  <XAxis
                    dataKey="metric"
                    tick={{ fill: axisColor, fontSize: 11.5, fontWeight: 600 }}
                    axisLine={false}
                    tickLine={false}
                    dy={4}
                  />
                  <YAxis
                    domain={[0, yMax]}
                    tickFormatter={(v) => `${Number(v).toFixed(1)}L`}
                    tick={{ fill: axisColor, fontSize: 11 }}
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
                      fontSize: "12px",
                      color: tooltipText,
                    }}
                    formatter={(value: number | string, name: string) => [
                      `₹${Math.round(Number(value) * 100000).toLocaleString("en-IN")}`,
                      name,
                    ]}
                  />
                  <Bar
                    dataKey="current"
                    name="Current"
                    fill={`url(#${barCurrentGrad})`}
                    radius={[6, 6, 0, 0]}
                    maxBarSize={32}
                  >
                    <LabelList
                      dataKey="currentLabel"
                      position="top"
                      offset={6}
                      style={{ fill: tooltipText, fontSize: "10px", fontWeight: 700 }}
                    />
                  </Bar>
                  <Bar
                    dataKey="projected"
                    name="After AI Actions"
                    fill={`url(#${barAfterGrad})`}
                    radius={[6, 6, 0, 0]}
                    maxBarSize={32}
                  >
                    <LabelList
                      dataKey="projectedLabel"
                      position="top"
                      offset={6}
                      style={{ fill: tooltipText, fontSize: "10px", fontWeight: 700 }}
                    />
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </section>

          {/* Overall Suggestion Card */}
          <button
            type="button"
            onClick={() => setSelectedRec(result.recommendations[0] ?? null)}
            className={`group flex items-center justify-between gap-3.5 p-5 text-left transition-all hover:-translate-y-0.5 hover:border-[var(--primary-color)] cursor-pointer ${cardCls}`}
            style={{
              background: isDark
                ? "linear-gradient(135deg, rgba(16,36,61,0.96), rgba(76,29,149,0.22))"
                : "linear-gradient(135deg, rgba(245,243,255,0.92), rgba(255,255,255,0.98))",
            }}
          >
            <div className="flex items-start gap-3.5 min-w-0">
              <span
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl"
                style={{ backgroundColor: "rgba(168, 85, 247, 0.18)", color: "#A855F7" }}
              >
                <Target className="h-6 w-6" strokeWidth={2.2} />
              </span>
              <div className="min-w-0">
                <h3 className="text-[16px] font-bold text-[var(--text-primary)]">
                  Overall Suggestion
                </h3>
                <p
                  className="mt-1 text-[13.5px] font-bold leading-snug"
                  style={{ color: isDark ? "#FBBF24" : "#B45309" }}
                >
                  Implement the{" "}
                  {result.usingAppliedSubset ? "applied" : "recommended"} actions to
                  increase profit by ~{result.profitLiftPct.toFixed(1)}% (
                  {formatINR(result.projectedProfit)} projected).
                </p>
              </div>
            </div>

            <ChevronRight className="h-5 w-5 shrink-0 text-[var(--text-secondary)] transition-transform group-hover:translate-x-1 group-hover:text-[var(--primary-color)]" />
          </button>
        </div>
      </div>

      {/* Recommendation Detail Modal */}
      <dialog
        ref={detailDialogRef}
        onClose={() => setSelectedRec(null)}
        onClick={(e) => {
          if (e.target === detailDialogRef.current) setSelectedRec(null);
        }}
        className="app-modal max-w-[540px]"
        aria-modal="true"
      >
        {selectedRec && (() => {
          const Icon = getIconComponent(selectedRec.icon);
          const iconPalette = getIconPalette(selectedRec.icon);
          const badgeStyle = getBadgeStyle(selectedRec.badge, isDark);
          const isApplied = appliedIds.includes(selectedRec.id);

          return (
            <div className="relative rounded-2xl border border-[var(--border-color)] bg-[var(--card-background)] p-6 text-[var(--text-primary)] shadow-2xl">
              <button
                type="button"
                onClick={() => setSelectedRec(null)}
                aria-label="Close recommendation details"
                className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-color)] text-[var(--text-secondary)] hover:bg-[var(--hover-surface)] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex items-start gap-3.5 pr-8">
                <span
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl"
                  style={{ backgroundColor: iconPalette.bg, color: iconPalette.color }}
                >
                  <Icon className="h-6 w-6" />
                </span>
                <div>
                  <span
                    className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-bold"
                    style={{
                      backgroundColor: badgeStyle.bg,
                      color: badgeStyle.color,
                      borderColor: badgeStyle.border,
                    }}
                  >
                    {selectedRec.badge} • Priority #{selectedRec.priorityRank}
                  </span>
                  <h3 className="mt-1.5 text-[19px] font-extrabold text-[var(--text-primary)] leading-snug">
                    {selectedRec.title}
                  </h3>
                </div>
              </div>

              <p className="mt-3.5 text-[13.5px] leading-relaxed text-[var(--text-secondary)]">
                {selectedRec.explanation}
              </p>

              {/* Supporting Financial Metrics */}
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {selectedRec.supportingMetrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-xl border border-[var(--border-color)] bg-[var(--form-background)] p-3"
                  >
                    <p className="text-[11px] font-semibold text-[var(--text-secondary)]">
                      {m.label}
                    </p>
                    <p className="mt-1 text-[13.5px] font-extrabold text-[var(--text-primary)]">
                      {m.value}
                    </p>
                  </div>
                ))}
              </div>

              {/* Expected Impact */}
              <div
                className="mt-4 rounded-xl px-3.5 py-2.5 text-[13px] font-bold"
                style={{
                  backgroundColor: "var(--badge-success-bg)",
                  color: "var(--success-color)",
                }}
              >
                Expected Impact: {selectedRec.estimatedImpactText}
              </div>

              {/* Suggested Action */}
              <div className="mt-4 rounded-xl border border-[var(--border-color)] bg-[var(--form-background)] p-3.5">
                <p className="text-[11.5px] font-bold uppercase tracking-wider text-[var(--primary-color)]">
                  Suggested Action
                </p>
                <p className="mt-1 text-[13px] leading-relaxed text-[var(--text-primary)]">
                  {selectedRec.suggestedAction}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setSelectedRec(null)}
                  className="rounded-xl border border-[var(--input-border)] bg-[var(--form-background)] px-4 py-2 text-[13px] font-semibold text-[var(--text-primary)] hover:bg-[var(--hover-surface)] cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    toggleApplied(selectedRec);
                    setSelectedRec(null);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl px-4.5 py-2 text-[13px] font-bold transition-all cursor-pointer"
                  style={
                    isApplied
                      ? {
                          backgroundColor: "var(--badge-error-bg)",
                          color: "var(--error-color)",
                        }
                      : {
                          backgroundColor: "var(--primary-color)",
                          color: isDark ? "#071426" : "#FFFFFF",
                        }
                  }
                >
                  <CheckCircle2 className="h-4 w-4" />
                  {isApplied ? "Remove from Plan" : "Apply Recommendation"}
                </button>
              </div>
            </div>
          );
        })()}
      </dialog>
    </div>
  );
}
