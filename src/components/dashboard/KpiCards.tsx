"use client";

import React from "react";
import { BarChart3, Coins, Receipt, ShieldAlert } from "lucide-react";
import { BusinessDataset } from "@/data/dashboardData";

interface KpiCardsProps {
  business: BusinessDataset;
  onCardClick?: (card: "sales" | "expenses" | "profit" | "risk") => void;
}

const kpiCardBase =
  "group flex items-center gap-4 rounded-2xl border border-[var(--border-color)] bg-[var(--card-background)] p-4.5 text-left shadow-[0_6px_20px_-10px_var(--shadow-color)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--primary-color)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-color)] theme-surface";

export function KpiCards({ business, onCardClick }: KpiCardsProps) {
  const { sales, expenses, profit, risk } = business.kpis;

  const riskColor =
    risk.level === "Low"
      ? "var(--success-color)"
      : risk.level === "Medium"
      ? "var(--warning-color)"
      : "var(--error-color)";

  return (
    <section
      aria-label="Key Financial Metrics"
      className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4"
    >
      {/* Card 1: Total Sales */}
      <button
        type="button"
        onClick={() => onCardClick?.("sales")}
        className={kpiCardBase}
      >
        <div
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-transform group-hover:scale-105"
          style={{
            backgroundColor: "var(--badge-success-bg)",
            color: "var(--success-color)",
          }}
        >
          <Coins className="h-6 w-6" strokeWidth={2.1} />
        </div>
        <div className="min-w-0">
          <p className="text-[12.5px] font-semibold text-[var(--text-secondary)]">
            Total Sales
          </p>
          <p className="mt-0.5 text-[23px] font-extrabold tracking-tight text-[var(--text-primary)] leading-tight">
            {sales.value}
          </p>
          <p
            className="mt-1 text-[12px] font-semibold flex items-center gap-1.5"
            style={{ color: "var(--success-color)" }}
          >
            <span>▲ {sales.growth}</span>
            <span className="font-medium text-[var(--text-secondary)]">
              {sales.label}
            </span>
          </p>
        </div>
      </button>

      {/* Card 2: Total Expenses */}
      <button
        type="button"
        onClick={() => onCardClick?.("expenses")}
        className={kpiCardBase}
      >
        <div
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-transform group-hover:scale-105"
          style={{
            backgroundColor: "var(--badge-error-bg)",
            color: "var(--error-color)",
          }}
        >
          <Receipt className="h-6 w-6" strokeWidth={2.1} />
        </div>
        <div className="min-w-0">
          <p className="text-[12.5px] font-semibold text-[var(--text-secondary)]">
            Total Expenses
          </p>
          <p className="mt-0.5 text-[23px] font-extrabold tracking-tight text-[var(--text-primary)] leading-tight">
            {expenses.value}
          </p>
          <p
            className="mt-1 text-[12px] font-semibold flex items-center gap-1.5"
            style={{ color: "var(--error-color)" }}
          >
            <span>▲ {expenses.growth}</span>
            <span className="font-medium text-[var(--text-secondary)]">
              {expenses.label}
            </span>
          </p>
        </div>
      </button>

      {/* Card 3: Net Profit */}
      <button
        type="button"
        onClick={() => onCardClick?.("profit")}
        className={kpiCardBase}
      >
        <div
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-transform group-hover:scale-105"
          style={{
            backgroundColor: "var(--badge-info-bg)",
            color: "var(--primary-color)",
          }}
        >
          <BarChart3 className="h-6 w-6" strokeWidth={2.1} />
        </div>
        <div className="min-w-0">
          <p className="text-[12.5px] font-semibold text-[var(--text-secondary)]">
            Net Profit
          </p>
          <p className="mt-0.5 text-[23px] font-extrabold tracking-tight text-[var(--text-primary)] leading-tight">
            {profit.value}
          </p>
          <p
            className="mt-1 text-[12px] font-semibold flex items-center gap-1.5"
            style={{
              color: profit.positive ? "var(--success-color)" : "var(--error-color)",
            }}
          >
            <span>
              {profit.positive ? "▲" : "▼"} {profit.growth}
            </span>
            <span className="font-medium text-[var(--text-secondary)]">
              {profit.label}
            </span>
          </p>
        </div>
      </button>

      {/* Card 4: Financial Risk */}
      <button
        type="button"
        onClick={() => onCardClick?.("risk")}
        className={kpiCardBase}
      >
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-violet-500/12 text-violet-600 dark:bg-violet-400/18 dark:text-violet-300 transition-transform group-hover:scale-105">
          <ShieldAlert className="h-6 w-6" strokeWidth={2.1} />
        </div>
        <div className="min-w-0">
          <p className="text-[12.5px] font-semibold text-[var(--text-secondary)]">
            Financial Risk
          </p>
          <p
            className="mt-0.5 text-[23px] font-extrabold tracking-tight leading-tight"
            style={{ color: riskColor }}
          >
            {risk.level}
          </p>
          <p className="mt-1 text-[12px] font-semibold text-[var(--text-secondary)] truncate">
            {risk.level === "High" ? "↑" : "↓"} {risk.previous}
          </p>
        </div>
      </button>
    </section>
  );
}
