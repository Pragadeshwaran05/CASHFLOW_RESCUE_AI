"use client";

import React, { useState } from "react";
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  Download,
  FileText,
  Layers,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  BusinessDataset,
  NavSectionId,
  NotificationItem,
  REPORT_TEMPLATES,
  TimeframeKey,
} from "@/data/dashboardData";
import { BusinessProfileView } from "./BusinessProfileView";
import { ChartsSection } from "./ChartsSection";
import { FinancialDataView } from "./FinancialDataView";
import { KpiCards } from "./KpiCards";
import { useTheme } from "@/components/ThemeProvider";

interface SecondaryViewsProps {
  section: Exclude<NavSectionId, "dashboard">;
  business: BusinessDataset;
  timeframe: TimeframeKey;
  onTimeframeChange: (tf: TimeframeKey) => void;
  completedRecIds: string[];
  onToggleRecommendation: (id: string) => void;
  notifications: NotificationItem[];
  onMarkAllRead: () => void;
  onBackToOverview: () => void;
}

const panelCls =
  "rounded-2xl border border-[var(--border-color)] bg-[var(--card-background)] p-6 shadow-[0_6px_20px_-10px_var(--shadow-color)] theme-surface";

const subCardCls =
  "rounded-xl border border-[var(--border-color)] bg-[var(--form-background)] p-4 theme-surface";

export function SecondaryViews({
  section,
  business,
  timeframe,
  onTimeframeChange,
  completedRecIds,
  onToggleRecommendation,
  notifications,
  onMarkAllRead,
  onBackToOverview,
}: SecondaryViewsProps) {
  const { theme, setTheme } = useTheme();
  const [salesDelta, setSalesDelta] = useState(8);
  const [expenseDelta, setExpenseDelta] = useState(-5);
  const [downloadedId, setDownloadedId] = useState<string | null>(null);
  const [alertThreshold, setAlertThreshold] = useState(10);

  if (section === "sales-expenses" || section === "cash-flow-forecast") {
    return (
      <div className="space-y-5">
        <KpiCards business={business} />
        <ChartsSection
          business={business}
          timeframe={timeframe}
          onTimeframeChange={onTimeframeChange}
        />
      </div>
    );
  }

  if (section === "business-profile") {
    return <BusinessProfileView businessId={business.id} />;
  }

  if (section === "financial-data") {
    return <FinancialDataView businessId={business.id} />;
  }

  if (section === "risk-prediction") {
    return (
      <div className="space-y-5">
        <KpiCards business={business} />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {business.baseHealthIndicators.map((ind) => (
            <div
              key={ind.id}
              className="rounded-2xl border border-[var(--border-color)] bg-[var(--card-background)] p-5 shadow-[0_6px_20px_-10px_var(--shadow-color)] flex items-start gap-3.5 theme-surface"
            >
              <span
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                style={{
                  backgroundColor: "var(--badge-info-bg)",
                  color: "var(--primary-color)",
                }}
              >
                <ShieldCheck className="h-5 w-5" />
              </span>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-[15.5px] font-bold text-[var(--text-primary)]">
                    {ind.label}
                  </h3>
                  <span
                    className="rounded-full px-2 py-0.5 text-[11px] font-bold capitalize"
                    style={
                      ind.status === "good"
                        ? {
                            backgroundColor: "var(--badge-success-bg)",
                            color: "var(--success-color)",
                          }
                        : ind.status === "warning"
                        ? {
                            backgroundColor: "var(--badge-warning-bg)",
                            color: "var(--warning-color)",
                          }
                        : {
                            backgroundColor: "var(--badge-error-bg)",
                            color: "var(--error-color)",
                          }
                    }
                  >
                    {ind.status}
                  </span>
                </div>
                <p className="mt-1 text-[13px] text-[var(--text-secondary)]">
                  {ind.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (section === "anomaly-detection") {
    return (
      <div className={panelCls}>
        <div className="flex items-center gap-2.5 mb-4">
          <Activity className="h-5 w-5 text-[var(--primary-color)]" />
          <h2 className="text-[18px] font-extrabold text-[var(--text-primary)]">
            Detected Spending Anomalies
          </h2>
        </div>
        <div className="space-y-3">
          {business.anomalies.map((item) => (
            <div
              key={item.id}
              className={`flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${subCardCls}`}
            >
              <div className="flex items-start gap-3">
                <AlertTriangle
                  className="h-5 w-5 shrink-0 mt-0.5"
                  style={{
                    color:
                      item.severity === "High"
                        ? "var(--error-color)"
                        : item.severity === "Medium"
                        ? "var(--warning-color)"
                        : "var(--primary-color)",
                  }}
                />
                <div>
                  <p className="text-[14.5px] font-bold text-[var(--text-primary)]">
                    {item.category} • {item.amount}
                  </p>
                  <p className="mt-0.5 text-[12.5px] text-[var(--text-secondary)]">
                    {item.note}
                  </p>
                  <p className="mt-1 text-[11.5px] font-semibold text-[var(--text-secondary)]">
                    Detected on {item.date}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span
                  className="rounded-lg px-2.5 py-1 text-[12px] font-bold"
                  style={{
                    backgroundColor: "var(--badge-error-bg)",
                    color: "var(--error-color)",
                  }}
                >
                  {item.variance} vs avg
                </span>
                <span className="rounded-lg border border-[var(--border-color)] bg-[var(--card-background)] px-2.5 py-1 text-[12px] font-bold text-[var(--text-primary)]">
                  {item.severity}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (section === "business-simulator") {
    const projectedSales = Math.round(business.kpis.sales.raw * (1 + salesDelta / 100));
    const projectedExpenses = Math.round(business.kpis.expenses.raw * (1 + expenseDelta / 100));
    const projectedProfit = projectedSales - projectedExpenses;
    const profitDiff = projectedProfit - business.kpis.profit.raw;

    return (
      <div className={panelCls}>
        <div className="flex items-center gap-2.5 mb-5">
          <Layers className="h-5 w-5 text-[var(--primary-color)]" />
          <h2 className="text-[18px] font-extrabold text-[var(--text-primary)]">
            What-If Financial Simulator
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-5">
            <div>
              <div className="flex justify-between text-[13.5px] font-bold text-[var(--text-primary)] mb-2">
                <label htmlFor="sim-sales">Projected Sales Change</label>
                <span className="text-[var(--primary-color)]">
                  {salesDelta >= 0 ? "+" : ""}
                  {salesDelta}%
                </span>
              </div>
              <input
                id="sim-sales"
                type="range"
                min={-25}
                max={40}
                value={salesDelta}
                onChange={(e) => setSalesDelta(Number(e.target.value))}
                className="w-full accent-[var(--primary-color)] cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-[13.5px] font-bold text-[var(--text-primary)] mb-2">
                <label htmlFor="sim-expenses">Expense Optimization</label>
                <span style={{ color: "var(--success-color)" }}>
                  {expenseDelta >= 0 ? "+" : ""}
                  {expenseDelta}%
                </span>
              </div>
              <input
                id="sim-expenses"
                type="range"
                min={-25}
                max={25}
                value={expenseDelta}
                onChange={(e) => setExpenseDelta(Number(e.target.value))}
                className="w-full accent-[var(--primary-color)] cursor-pointer"
              />
            </div>

            <button
              type="button"
              onClick={() => {
                setSalesDelta(0);
                setExpenseDelta(0);
              }}
              className="rounded-xl border border-[var(--input-border)] bg-[var(--form-background)] px-4 py-2 text-[13px] font-semibold text-[var(--text-primary)] hover:bg-[var(--hover-surface)] hover:border-[var(--primary-color)] cursor-pointer"
            >
              Reset Baseline
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className={subCardCls}>
              <p className="text-[12px] font-semibold text-[var(--text-secondary)]">
                Simulated Sales
              </p>
              <p className="mt-1 text-[22px] font-extrabold text-[var(--text-primary)]">
                ₹{projectedSales.toLocaleString("en-IN")}
              </p>
            </div>
            <div className={subCardCls}>
              <p className="text-[12px] font-semibold text-[var(--text-secondary)]">
                Simulated Expenses
              </p>
              <p className="mt-1 text-[22px] font-extrabold text-[var(--text-primary)]">
                ₹{projectedExpenses.toLocaleString("en-IN")}
              </p>
            </div>
            <div className="sm:col-span-2 rounded-xl border border-[var(--primary-color)]/35 bg-[var(--active-surface)] p-4">
              <p className="text-[12px] font-semibold text-[var(--primary-color)]">
                Simulated Monthly Net Profit
              </p>
              <div className="mt-1 flex flex-wrap items-baseline gap-3">
                <p className="text-[28px] font-extrabold text-[var(--text-primary)]">
                  ₹{projectedProfit.toLocaleString("en-IN")}
                </p>
                <span
                  className="text-[13px] font-bold"
                  style={{
                    color: profitDiff >= 0 ? "var(--success-color)" : "var(--error-color)",
                  }}
                >
                  {profitDiff >= 0 ? "▲ +" : "▼ −"}₹
                  {Math.abs(profitDiff).toLocaleString("en-IN")} vs current
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (section === "ai-recommendations") {
    return (
      <div className={panelCls}>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2.5">
            <Sparkles className="h-5 w-5 text-[var(--primary-color)]" />
            <h2 className="text-[18px] font-extrabold text-[var(--text-primary)]">
              Prioritized AI Recommendations
            </h2>
          </div>
          <button
            type="button"
            onClick={onBackToOverview}
            className="text-[13px] font-bold text-[var(--primary-color)] hover:underline cursor-pointer"
          >
            ← Back to Dashboard
          </button>
        </div>

        <div className="space-y-3">
          {business.recommendations.map((rec) => {
            const done = completedRecIds.includes(rec.id);
            return (
              <div
                key={rec.id}
                className={`flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${subCardCls}`}
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="h-5.5 w-5.5 shrink-0 mt-0.5"
                    style={{
                      color: done ? "var(--success-color)" : "var(--text-secondary)",
                    }}
                  />
                  <div>
                    <p className="text-[15px] font-bold text-[var(--text-primary)]">
                      {rec.text}
                    </p>
                    <p className="mt-0.5 text-[12.5px] text-[var(--text-secondary)]">
                      Category: {rec.category} • Est. Impact: {rec.estimatedImpact} (+
                      {rec.healthBoost} health pts)
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onToggleRecommendation(rec.id)}
                  className="shrink-0 rounded-xl px-4 py-2 text-[12.5px] font-bold transition-all cursor-pointer"
                  style={
                    done
                      ? {
                          backgroundColor: "var(--badge-success-bg)",
                          color: "var(--success-color)",
                        }
                      : {
                          backgroundColor: "var(--primary-color)",
                          color: theme === "dark" ? "#071426" : "#FFFFFF",
                        }
                  }
                >
                  {done ? "Completed" : "Mark Applied"}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (section === "financial-reports") {
    return (
      <div className={panelCls}>
        <div className="flex items-center gap-2.5 mb-4">
          <FileText className="h-5 w-5 text-[var(--primary-color)]" />
          <h2 className="text-[18px] font-extrabold text-[var(--text-primary)]">
            Generated Financial Reports
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {REPORT_TEMPLATES.map((rep) => (
            <div
              key={rep.id}
              className={`flex items-center justify-between gap-3 ${subCardCls}`}
            >
              <div>
                <p className="text-[14.5px] font-bold text-[var(--text-primary)]">
                  {rep.title}
                </p>
                <p className="mt-0.5 text-[12px] text-[var(--text-secondary)]">
                  {rep.period} • {rep.size}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setDownloadedId(rep.id)}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[var(--active-surface)] px-3.5 py-2 text-[12px] font-bold text-[var(--primary-color)] hover:bg-[var(--primary-color)] hover:text-white dark:hover:text-[#071426] transition-colors cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" />
                {downloadedId === rep.id ? "Queued" : "Export"}
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (section === "notifications") {
    return (
      <div className={panelCls}>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <h2 className="text-[18px] font-extrabold text-[var(--text-primary)]">
            All Alerts &amp; Notifications
          </h2>
          <button
            type="button"
            onClick={onMarkAllRead}
            className="rounded-xl bg-[var(--active-surface)] px-3.5 py-1.5 text-[12.5px] font-bold text-[var(--primary-color)] hover:brightness-95 dark:hover:brightness-110 cursor-pointer"
          >
            Mark all as read
          </button>
        </div>
        <ul className="space-y-3">
          {notifications.map((n) => (
            <li
              key={n.id}
              className={`rounded-xl border p-4 ${
                n.read
                  ? "border-[var(--border-color)] bg-[var(--form-background)]"
                  : "border-[var(--primary-color)]/45 bg-[var(--active-surface)]"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <p className="text-[14.5px] font-bold text-[var(--text-primary)]">
                  {n.title}
                </p>
                <span className="text-[11.5px] text-[var(--text-secondary)]">
                  {n.time}
                </span>
              </div>
              <p className="mt-1 text-[13px] text-[var(--text-secondary)]">
                {n.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  // Settings view
  return (
    <div className={`${panelCls} space-y-5`}>
      <div>
        <h2 className="text-[18px] font-extrabold text-[var(--text-primary)]">
          Workspace Settings
        </h2>
        <p className="mt-1 text-[13px] text-[var(--text-secondary)]">
          Customize appearance and automated risk alert thresholds.
        </p>
      </div>

      <div className={`flex flex-wrap items-center justify-between gap-4 ${subCardCls}`}>
        <div>
          <p className="text-[14.5px] font-bold text-[var(--text-primary)]">
            Interface Theme
          </p>
          <p className="text-[12.5px] text-[var(--text-secondary)]">
            Active theme: <span className="capitalize font-semibold">{theme}</span>
          </p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setTheme("light")}
            className={`rounded-lg px-4 py-2 text-[13px] font-bold cursor-pointer transition-colors ${
              theme === "light"
                ? "bg-[var(--primary-color)] text-white"
                : "border border-[var(--input-border)] text-[var(--text-primary)] hover:bg-[var(--hover-surface)]"
            }`}
          >
            Light
          </button>
          <button
            type="button"
            onClick={() => setTheme("dark")}
            className={`rounded-lg px-4 py-2 text-[13px] font-bold cursor-pointer transition-colors ${
              theme === "dark"
                ? "bg-[var(--primary-color)] text-[#071426]"
                : "border border-[var(--input-border)] text-[var(--text-primary)] hover:bg-[var(--hover-surface)]"
            }`}
          >
            Dark
          </button>
        </div>
      </div>

      <div className={subCardCls}>
        <div className="flex justify-between text-[14px] font-bold text-[var(--text-primary)] mb-2">
          <label htmlFor="alert-threshold">Expense Spike Alert Threshold</label>
          <span className="text-[var(--primary-color)]">{alertThreshold}%</span>
        </div>
        <input
          id="alert-threshold"
          type="range"
          min={5}
          max={30}
          value={alertThreshold}
          onChange={(e) => setAlertThreshold(Number(e.target.value))}
          className="w-full accent-[var(--primary-color)] cursor-pointer"
        />
        <p className="mt-1.5 text-[12px] text-[var(--text-secondary)]">
          Notify automatically when monthly category expenses exceed {alertThreshold}% above rolling average.
        </p>
      </div>
    </div>
  );
}
