"use client";

import React, { useState } from "react";
import {
  Download,
  FileText,
} from "lucide-react";
import {
  BusinessDataset,
  NavSectionId,
  NotificationItem,
  REPORT_TEMPLATES,
  TimeframeKey,
} from "@/data/dashboardData";
import { AIRecommendationsView } from "./AIRecommendationsView";
import { AnomalyDetectionView } from "./AnomalyDetectionView";
import { BusinessProfileView } from "./BusinessProfileView";
import { BusinessSimulatorView } from "./BusinessSimulatorView";
import { CashFlowForecastView } from "./CashFlowForecastView";
import { FinancialDataView } from "./FinancialDataView";
import { RiskPredictionView } from "./RiskPredictionView";
import { SalesExpensesView } from "./SalesExpensesView";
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
  const [downloadedId, setDownloadedId] = useState<string | null>(null);
  const [alertThreshold, setAlertThreshold] = useState(10);

  if (section === "sales-expenses") {
    return <SalesExpensesView businessName={business.name} />;
  }

  if (section === "cash-flow-forecast") {
    return <CashFlowForecastView businessName={business.name} />;
  }

  if (section === "business-profile") {
    return <BusinessProfileView businessId={business.id} />;
  }

  if (section === "financial-data") {
    return <FinancialDataView businessId={business.id} />;
  }

  if (section === "risk-prediction") {
    return <RiskPredictionView businessName={business.name} />;
  }

  if (section === "anomaly-detection") {
    return <AnomalyDetectionView businessName={business.name} />;
  }

  if (section === "business-simulator") {
    return <BusinessSimulatorView business={business} />;
  }

  if (section === "ai-recommendations") {
    return <AIRecommendationsView business={business} />;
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
