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
  Store,
} from "lucide-react";
import {
  BusinessDataset,
  NavSectionId,
  NotificationItem,
  REPORT_TEMPLATES,
  TimeframeKey,
} from "@/data/dashboardData";
import { ChartsSection } from "./ChartsSection";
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
    return (
      <div className="rounded-2xl border border-[#D4E3FA] bg-white p-6 dark:border-[#1E3F6B] dark:bg-[#102640] shadow-sm">
        <div className="flex items-center gap-3 pb-4 border-b border-[#E5EEFB] dark:border-[#1D3E68]">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF2FF] text-[#1264E8] dark:bg-[#16365E] dark:text-[#00D9FF]">
            <Store className="h-5.5 w-5.5" />
          </span>
          <div>
            <h2 className="text-[19px] font-extrabold text-[#101B46] dark:text-white">
              {business.name}
            </h2>
            <p className="text-[13px] text-[#566A8F] dark:text-[#9BB5D6]">
              Active business entity connected to CashFlow Rescue AI
            </p>
          </div>
        </div>

        <dl className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: "Industry", value: business.industry },
            { label: "Location", value: business.location },
            { label: "GST / Tax ID", value: business.gstId },
            { label: "Reporting Currency", value: business.currency },
          ].map((field) => (
            <div
              key={field.label}
              className="rounded-xl border border-[#E3EEFF] bg-[#F5F9FF] p-4 dark:border-[#1C3D66] dark:bg-[#0B1E36]"
            >
              <dt className="text-[11.5px] font-semibold uppercase tracking-wider text-[#5A7094] dark:text-[#8FB0D8]">
                {field.label}
              </dt>
              <dd className="mt-1.5 text-[15px] font-bold text-[#101B46] dark:text-white">
                {field.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    );
  }

  if (section === "financial-data") {
    const rows = business.trends["6m"];
    return (
      <div className="rounded-2xl border border-[#D4E3FA] bg-white p-6 dark:border-[#1E3F6B] dark:bg-[#102640] shadow-sm overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <h2 className="text-[18px] font-extrabold text-[#101B46] dark:text-white">
            Monthly Financial Ledger — {business.name}
          </h2>
          <span className="rounded-full bg-emerald-100 px-3 py-1 text-[11.5px] font-bold text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300">
            Synced & Verified
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#E3EEFF] dark:border-[#1C3D66] text-[12px] font-bold uppercase tracking-wider text-[#566A8F] dark:text-[#8FB0D8]">
                <th className="py-3 pr-4">Month</th>
                <th className="py-3 px-4">Sales</th>
                <th className="py-3 px-4">Expenses</th>
                <th className="py-3 px-4">Net Profit</th>
                <th className="py-3 pl-4">Margin</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EEF4FE] dark:divide-[#17345A] text-[13.5px]">
              {rows.map((r) => {
                const net = r.sales - r.expenses;
                const margin = ((net / r.sales) * 100).toFixed(1);
                return (
                  <tr key={r.month} className="hover:bg-[#F5F9FF] dark:hover:bg-[#142F52]">
                    <td className="py-3 pr-4 font-bold text-[#101B46] dark:text-white">{r.month} 2026</td>
                    <td className="py-3 px-4 text-[#16274C] dark:text-[#DCE8F8]">₹{r.sales.toFixed(2)}L</td>
                    <td className="py-3 px-4 text-rose-600 dark:text-rose-300">₹{r.expenses.toFixed(2)}L</td>
                    <td className="py-3 px-4 font-bold text-emerald-600 dark:text-emerald-300">₹{net.toFixed(2)}L</td>
                    <td className="py-3 pl-4 font-semibold text-[#1264E8] dark:text-[#00D9FF]">{margin}%</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  if (section === "risk-prediction") {
    return (
      <div className="space-y-5">
        <KpiCards business={business} />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {business.baseHealthIndicators.map((ind) => (
            <div
              key={ind.id}
              className="rounded-2xl border border-[#D4E3FA] bg-white p-5 dark:border-[#1E3F6B] dark:bg-[#102640] flex items-start gap-3.5"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF2FF] text-[#1264E8] dark:bg-[#16365E] dark:text-[#00D9FF]">
                <ShieldCheck className="h-5 w-5" />
              </span>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-[15.5px] font-bold text-[#101B46] dark:text-white">
                    {ind.label}
                  </h3>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-bold capitalize ${
                      ind.status === "good"
                        ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300"
                        : ind.status === "warning"
                        ? "bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300"
                        : "bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300"
                    }`}
                  >
                    {ind.status}
                  </span>
                </div>
                <p className="mt-1 text-[13px] text-[#4B6186] dark:text-[#B5CBE6]">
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
      <div className="rounded-2xl border border-[#D4E3FA] bg-white p-6 dark:border-[#1E3F6B] dark:bg-[#102640]">
        <div className="flex items-center gap-2.5 mb-4">
          <Activity className="h-5 w-5 text-[#1264E8] dark:text-[#00D9FF]" />
          <h2 className="text-[18px] font-extrabold text-[#101B46] dark:text-white">
            Detected Spending Anomalies
          </h2>
        </div>
        <div className="space-y-3">
          {business.anomalies.map((item) => (
            <div
              key={item.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-[#E3EEFF] bg-[#F5F9FF] p-4 dark:border-[#1D3E68] dark:bg-[#0B1E36]"
            >
              <div className="flex items-start gap-3">
                <AlertTriangle
                  className={`h-5 w-5 shrink-0 mt-0.5 ${
                    item.severity === "High"
                      ? "text-rose-500"
                      : item.severity === "Medium"
                      ? "text-amber-500"
                      : "text-sky-500"
                  }`}
                />
                <div>
                  <p className="text-[14.5px] font-bold text-[#101B46] dark:text-white">
                    {item.category} • {item.amount}
                  </p>
                  <p className="mt-0.5 text-[12.5px] text-[#4B6186] dark:text-[#B5CBE6]">
                    {item.note}
                  </p>
                  <p className="mt-1 text-[11.5px] font-semibold text-[#647B99] dark:text-[#8FB0D8]">
                    Detected on {item.date}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className="rounded-lg bg-rose-100 px-2.5 py-1 text-[12px] font-bold text-rose-600 dark:bg-rose-500/20 dark:text-rose-300">
                  {item.variance} vs avg
                </span>
                <span className="rounded-lg border border-blue-200 px-2.5 py-1 text-[12px] font-bold text-[#101B46] dark:border-[#245084] dark:text-white">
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
      <div className="rounded-2xl border border-[#D4E3FA] bg-white p-6 dark:border-[#1E3F6B] dark:bg-[#102640]">
        <div className="flex items-center gap-2.5 mb-5">
          <Layers className="h-5 w-5 text-[#1264E8] dark:text-[#00D9FF]" />
          <h2 className="text-[18px] font-extrabold text-[#101B46] dark:text-white">
            What-If Financial Simulator
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-5">
            <div>
              <div className="flex justify-between text-[13.5px] font-bold text-[#101B46] dark:text-white mb-2">
                <label htmlFor="sim-sales">Projected Sales Change</label>
                <span className="text-[#1264E8] dark:text-[#00D9FF]">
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
                className="w-full accent-[#1264E8] dark:accent-[#00D9FF] cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-[13.5px] font-bold text-[#101B46] dark:text-white mb-2">
                <label htmlFor="sim-expenses">Expense Optimization</label>
                <span className="text-emerald-600 dark:text-[#22E89B]">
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
                className="w-full accent-[#1264E8] dark:accent-[#00D9FF] cursor-pointer"
              />
            </div>

            <button
              type="button"
              onClick={() => {
                setSalesDelta(0);
                setExpenseDelta(0);
              }}
              className="rounded-xl border border-[#CFE0FB] px-4 py-2 text-[13px] font-semibold text-[#3B527A] hover:bg-[#F4F8FF] dark:border-[#245084] dark:text-slate-200 dark:hover:bg-[#143054] cursor-pointer"
            >
              Reset Baseline
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="rounded-xl border border-[#DCE7FA] bg-[#F4F8FF] p-4 dark:border-[#1D406D] dark:bg-[#0B1E36]">
              <p className="text-[12px] font-semibold text-[#566A8F] dark:text-[#9BB5D6]">
                Simulated Sales
              </p>
              <p className="mt-1 text-[22px] font-extrabold text-[#101B46] dark:text-white">
                ₹{projectedSales.toLocaleString("en-IN")}
              </p>
            </div>
            <div className="rounded-xl border border-[#DCE7FA] bg-[#F4F8FF] p-4 dark:border-[#1D406D] dark:bg-[#0B1E36]">
              <p className="text-[12px] font-semibold text-[#566A8F] dark:text-[#9BB5D6]">
                Simulated Expenses
              </p>
              <p className="mt-1 text-[22px] font-extrabold text-[#101B46] dark:text-white">
                ₹{projectedExpenses.toLocaleString("en-IN")}
              </p>
            </div>
            <div className="sm:col-span-2 rounded-xl border border-[#20C4E8]/50 bg-gradient-to-r from-[#EAF3FF] to-[#E6FAFF] p-4 dark:border-[#00D9FF]/45 dark:from-[#0C2B54] dark:to-[#0A2F4A]">
              <p className="text-[12px] font-semibold text-[#3B527A] dark:text-[#A5F3FC]">
                Simulated Monthly Net Profit
              </p>
              <div className="mt-1 flex flex-wrap items-baseline gap-3">
                <p className="text-[28px] font-extrabold text-[#101B46] dark:text-white">
                  ₹{projectedProfit.toLocaleString("en-IN")}
                </p>
                <span
                  className={`text-[13px] font-bold ${
                    profitDiff >= 0
                      ? "text-emerald-600 dark:text-emerald-300"
                      : "text-rose-600 dark:text-rose-300"
                  }`}
                >
                  {profitDiff >= 0 ? "▲ +" : "▼ −"}₹{Math.abs(profitDiff).toLocaleString("en-IN")} vs current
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
      <div className="rounded-2xl border border-[#D4E3FA] bg-white p-6 dark:border-[#1E3F6B] dark:bg-[#102640]">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2.5">
            <Sparkles className="h-5 w-5 text-[#1264E8] dark:text-[#00D9FF]" />
            <h2 className="text-[18px] font-extrabold text-[#101B46] dark:text-white">
              Prioritized AI Recommendations
            </h2>
          </div>
          <button
            type="button"
            onClick={onBackToOverview}
            className="text-[13px] font-bold text-[#1264E8] hover:underline dark:text-[#00D9FF] cursor-pointer"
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
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-[#E3EEFF] bg-[#F5F9FF] p-4 dark:border-[#1D3E68] dark:bg-[#0B1E36]"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className={`h-5.5 w-5.5 shrink-0 mt-0.5 ${
                      done ? "text-emerald-600 dark:text-[#22E89B]" : "text-slate-400 dark:text-slate-500"
                    }`}
                  />
                  <div>
                    <p className="text-[15px] font-bold text-[#101B46] dark:text-white">
                      {rec.text}
                    </p>
                    <p className="mt-0.5 text-[12.5px] text-[#566A8F] dark:text-[#9BB5D6]">
                      Category: {rec.category} • Est. Impact: {rec.estimatedImpact} (+{rec.healthBoost} health pts)
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onToggleRecommendation(rec.id)}
                  className={`shrink-0 rounded-xl px-4 py-2 text-[12.5px] font-bold transition-colors cursor-pointer ${
                    done
                      ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300"
                      : "bg-[#1264E8] text-white hover:bg-[#0E52C4] dark:bg-[#00D9FF] dark:text-[#041428]"
                  }`}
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
      <div className="rounded-2xl border border-[#D4E3FA] bg-white p-6 dark:border-[#1E3F6B] dark:bg-[#102640]">
        <div className="flex items-center gap-2.5 mb-4">
          <FileText className="h-5 w-5 text-[#1264E8] dark:text-[#00D9FF]" />
          <h2 className="text-[18px] font-extrabold text-[#101B46] dark:text-white">
            Generated Financial Reports
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {REPORT_TEMPLATES.map((rep) => (
            <div
              key={rep.id}
              className="flex items-center justify-between gap-3 rounded-xl border border-[#E3EEFF] bg-[#F5F9FF] p-4 dark:border-[#1D3E68] dark:bg-[#0B1E36]"
            >
              <div>
                <p className="text-[14.5px] font-bold text-[#101B46] dark:text-white">
                  {rep.title}
                </p>
                <p className="mt-0.5 text-[12px] text-[#566A8F] dark:text-[#9BB5D6]">
                  {rep.period} • {rep.size}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setDownloadedId(rep.id)}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[#EAF2FF] px-3.5 py-2 text-[12px] font-bold text-[#1264E8] hover:bg-[#1264E8] hover:text-white dark:bg-[#16365E] dark:text-[#00D9FF] dark:hover:bg-[#00D9FF] dark:hover:text-[#041428] transition-colors cursor-pointer"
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
      <div className="rounded-2xl border border-[#D4E3FA] bg-white p-6 dark:border-[#1E3F6B] dark:bg-[#102640]">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <h2 className="text-[18px] font-extrabold text-[#101B46] dark:text-white">
            All Alerts & Notifications
          </h2>
          <button
            type="button"
            onClick={onMarkAllRead}
            className="rounded-xl bg-[#EAF2FF] px-3.5 py-1.5 text-[12.5px] font-bold text-[#1264E8] dark:bg-[#16365E] dark:text-[#00D9FF] cursor-pointer"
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
                  ? "border-[#E3EEFF] bg-[#F8FBFF] dark:border-[#1A3860] dark:bg-[#0B1E36]/60"
                  : "border-[#B9D6FA] bg-[#EFF5FF] dark:border-[#00D9FF]/40 dark:bg-[#122F54]"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <p className="text-[14.5px] font-bold text-[#101B46] dark:text-white">
                  {n.title}
                </p>
                <span className="text-[11.5px] text-[#5A7094] dark:text-[#9BB5D6]">
                  {n.time}
                </span>
              </div>
              <p className="mt-1 text-[13px] text-[#4B6186] dark:text-[#C0D5EE]">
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
    <div className="rounded-2xl border border-[#D4E3FA] bg-white p-6 dark:border-[#1E3F6B] dark:bg-[#102640] space-y-6">
      <div>
        <h2 className="text-[18px] font-extrabold text-[#101B46] dark:text-white">
          Workspace Settings
        </h2>
        <p className="mt-1 text-[13px] text-[#566A8F] dark:text-[#9BB5D6]">
          Customize appearance and automated risk alert thresholds.
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#E3EEFF] bg-[#F5F9FF] p-4 dark:border-[#1D3E68] dark:bg-[#0B1E36]">
        <div>
          <p className="text-[14.5px] font-bold text-[#101B46] dark:text-white">
            Interface Theme
          </p>
          <p className="text-[12.5px] text-[#566A8F] dark:text-[#9BB5D6]">
            Active theme: <span className="capitalize font-semibold">{theme}</span>
          </p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setTheme("light")}
            className={`rounded-lg px-4 py-2 text-[13px] font-bold cursor-pointer ${
              theme === "light"
                ? "bg-[#1264E8] text-white"
                : "border border-[#CFE0FB] text-[#3B527A] dark:border-[#245084] dark:text-slate-200"
            }`}
          >
            Light
          </button>
          <button
            type="button"
            onClick={() => setTheme("dark")}
            className={`rounded-lg px-4 py-2 text-[13px] font-bold cursor-pointer ${
              theme === "dark"
                ? "bg-[#00D9FF] text-[#041428]"
                : "border border-[#CFE0FB] text-[#3B527A] dark:border-[#245084] dark:text-slate-200"
            }`}
          >
            Dark
          </button>
        </div>
      </div>

      <div className="rounded-xl border border-[#E3EEFF] bg-[#F5F9FF] p-4 dark:border-[#1D3E68] dark:bg-[#0B1E36]">
        <div className="flex justify-between text-[14px] font-bold text-[#101B46] dark:text-white mb-2">
          <label htmlFor="alert-threshold">Expense Spike Alert Threshold</label>
          <span className="text-[#1264E8] dark:text-[#00D9FF]">{alertThreshold}%</span>
        </div>
        <input
          id="alert-threshold"
          type="range"
          min={5}
          max={30}
          value={alertThreshold}
          onChange={(e) => setAlertThreshold(Number(e.target.value))}
          className="w-full accent-[#1264E8] dark:accent-[#00D9FF] cursor-pointer"
        />
        <p className="mt-1.5 text-[12px] text-[#566A8F] dark:text-[#9BB5D6]">
          Notify automatically when monthly category expenses exceed {alertThreshold}% above rolling average.
        </p>
      </div>
    </div>
  );
}
