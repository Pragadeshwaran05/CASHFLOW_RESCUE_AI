"use client";

import React from "react";
import {
  BarChart3,
  Coins,
  Receipt,
  ShieldAlert,
} from "lucide-react";
import { BusinessDataset } from "@/data/dashboardData";

interface KpiCardsProps {
  business: BusinessDataset;
  onCardClick?: (card: "sales" | "expenses" | "profit" | "risk") => void;
}

export function KpiCards({ business, onCardClick }: KpiCardsProps) {
  const { sales, expenses, profit, risk } = business.kpis;

  const riskBadgeColor =
    risk.level === "Low"
      ? "text-emerald-600 dark:text-emerald-400"
      : risk.level === "Medium"
      ? "text-amber-500 dark:text-amber-400"
      : "text-rose-600 dark:text-rose-400";

  const riskBorderColor =
    risk.level === "Low"
      ? "border-emerald-200 dark:border-emerald-500/45"
      : risk.level === "Medium"
      ? "border-amber-300/90 dark:border-amber-400/55"
      : "border-rose-300 dark:border-rose-500/55";

  return (
    <section
      aria-label="Key Financial Metrics"
      className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4"
    >
      {/* Card 1: Total Sales */}
      <button
        type="button"
        onClick={() => onCardClick?.("sales")}
        className="group flex items-center gap-4 rounded-2xl border border-[#C7EBD9] bg-gradient-to-br from-[#F3FCF7] to-[#FFFFFF] p-4.5 text-left shadow-[0_8px_22px_-12px_rgba(16,185,129,0.2)] transition-all duration-200 hover:-translate-y-1 hover:border-emerald-400 dark:border-[#1E5348] dark:bg-gradient-to-br dark:from-[#0C2B2D] dark:to-[#102640] dark:hover:border-emerald-400/80 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
      >
        <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 to-emerald-600 text-white shadow-[0_8px_16px_-6px_rgba(16,185,129,0.5)] transition-transform group-hover:scale-105">
          <Coins className="h-6.5 w-6.5" strokeWidth={2.1} />
        </div>
        <div className="min-w-0">
          <p className="text-[13px] font-semibold text-[#4B6186] dark:text-[#A9C2DF]">
            Total Sales
          </p>
          <p className="mt-0.5 text-[24px] font-extrabold tracking-tight text-[#101B46] dark:text-white leading-tight">
            {sales.value}
          </p>
          <p className="mt-1 text-[12px] font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
            <span>▲ {sales.growth}</span>
            <span className="font-medium text-[#5A7094] dark:text-[#9BB5D6]">
              {sales.label}
            </span>
          </p>
        </div>
      </button>

      {/* Card 2: Total Expenses */}
      <button
        type="button"
        onClick={() => onCardClick?.("expenses")}
        className="group flex items-center gap-4 rounded-2xl border border-[#F5CAD6] bg-gradient-to-br from-[#FFF4F7] to-[#FFFFFF] p-4.5 text-left shadow-[0_8px_22px_-12px_rgba(225,29,72,0.18)] transition-all duration-200 hover:-translate-y-1 hover:border-rose-400 dark:border-[#5D2A42] dark:bg-gradient-to-br dark:from-[#29172E] dark:to-[#102640] dark:hover:border-rose-400/80 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
      >
        <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-rose-400 to-rose-600 text-white shadow-[0_8px_16px_-6px_rgba(225,29,72,0.5)] transition-transform group-hover:scale-105">
          <Receipt className="h-6.5 w-6.5" strokeWidth={2.1} />
        </div>
        <div className="min-w-0">
          <p className="text-[13px] font-semibold text-[#4B6186] dark:text-[#A9C2DF]">
            Total Expenses
          </p>
          <p className="mt-0.5 text-[24px] font-extrabold tracking-tight text-[#101B46] dark:text-white leading-tight">
            {expenses.value}
          </p>
          <p className="mt-1 text-[12px] font-semibold text-rose-600 dark:text-rose-400 flex items-center gap-1.5">
            <span>▲ {expenses.growth}</span>
            <span className="font-medium text-[#5A7094] dark:text-[#9BB5D6]">
              {expenses.label}
            </span>
          </p>
        </div>
      </button>

      {/* Card 3: Net Profit */}
      <button
        type="button"
        onClick={() => onCardClick?.("profit")}
        className="group flex items-center gap-4 rounded-2xl border border-[#C6DFFF] bg-gradient-to-br from-[#F2F8FF] to-[#FFFFFF] p-4.5 text-left shadow-[0_8px_22px_-12px_rgba(18,100,232,0.22)] transition-all duration-200 hover:-translate-y-1 hover:border-[#1264E8] dark:border-[#1D4E85] dark:bg-gradient-to-br dark:from-[#0C2B54] dark:to-[#102640] dark:hover:border-[#00D9FF] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1264E8]"
      >
        <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#20C4E8] to-[#1264E8] text-white shadow-[0_8px_16px_-6px_rgba(18,100,232,0.5)] transition-transform group-hover:scale-105">
          <BarChart3 className="h-6.5 w-6.5" strokeWidth={2.1} />
        </div>
        <div className="min-w-0">
          <p className="text-[13px] font-semibold text-[#4B6186] dark:text-[#A9C2DF]">
            Net Profit
          </p>
          <p className="mt-0.5 text-[24px] font-extrabold tracking-tight text-[#101B46] dark:text-white leading-tight">
            {profit.value}
          </p>
          <p
            className={`mt-1 text-[12px] font-semibold flex items-center gap-1.5 ${
              profit.positive
                ? "text-emerald-600 dark:text-emerald-400"
                : "text-rose-600 dark:text-rose-400"
            }`}
          >
            <span>
              {profit.positive ? "▲" : "▼"} {profit.growth}
            </span>
            <span className="font-medium text-[#5A7094] dark:text-[#9BB5D6]">
              {profit.label}
            </span>
          </p>
        </div>
      </button>

      {/* Card 4: Financial Risk */}
      <button
        type="button"
        onClick={() => onCardClick?.("risk")}
        className={`group flex items-center gap-4 rounded-2xl border bg-gradient-to-br from-[#F9F4FF] to-[#FFFFFF] p-4.5 text-left shadow-[0_8px_22px_-12px_rgba(124,58,237,0.2)] transition-all duration-200 hover:-translate-y-1 dark:from-[#1B1F42] dark:to-[#102640] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${riskBorderColor}`}
      >
        <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-400 to-purple-600 text-white shadow-[0_8px_16px_-6px_rgba(124,58,237,0.5)] transition-transform group-hover:scale-105">
          <ShieldAlert className="h-6.5 w-6.5" strokeWidth={2.1} />
        </div>
        <div className="min-w-0">
          <p className="text-[13px] font-semibold text-[#4B6186] dark:text-[#A9C2DF]">
            Financial Risk
          </p>
          <p className={`mt-0.5 text-[24px] font-extrabold tracking-tight leading-tight ${riskBadgeColor}`}>
            {risk.level}
          </p>
          <p className="mt-1 text-[12px] font-semibold text-[#3C5278] dark:text-[#BDD2EB] truncate">
            {risk.level === "High" ? "↑" : "↓"} {risk.previous}
          </p>
        </div>
      </button>
    </section>
  );
}
