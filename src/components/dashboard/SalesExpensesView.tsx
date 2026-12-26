"use client";

import React, { useId, useMemo, useState } from "react";
import {
  ArrowRight,
  BarChart3,
  Calendar,
  Percent,
  PieChart as PieChartIcon,
  Receipt,
  ShoppingCart,
  TrendingUp,
} from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  computeExpenseBreakdown,
  DATE_RANGE_OPTIONS,
  DateRangePreset,
  formatAxisINR,
  formatINR,
  MONTHLY_SERIES_6M,
  MONTHLY_SERIES_YTD,
  PERIOD_SUMMARIES,
  SALES_EXPENSES_TRANSACTIONS,
  WEEKLY_SERIES_7D,
} from "@/data/salesExpensesData";
import { useTheme } from "@/components/ThemeProvider";

interface SalesExpensesViewProps {
  businessName?: string;
}

const cardCls =
  "rounded-2xl border border-[var(--border-color)] bg-[var(--card-background)] shadow-[0_6px_20px_-10px_var(--shadow-color)] theme-surface";

const selectCls =
  "rounded-xl border border-[var(--input-border)] bg-[var(--input-background)] px-3.5 py-2 text-[13px] font-semibold text-[var(--text-primary)] focus:border-[var(--primary-color)] focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)]/20 cursor-pointer";

export function SalesExpensesView({ businessName }: SalesExpensesViewProps) {
  const { theme, mounted } = useTheme();
  const isDark = mounted && theme === "dark";

  const salesAreaGrad = useId();
  const expenseAreaGrad = useId();

  const [dateRange, setDateRange] = useState<DateRangePreset>("30d");
  const [customStart, setCustomStart] = useState("2026-12-01");
  const [customEnd, setCustomEnd] = useState("2026-12-26");
  const [showAllTx, setShowAllTx] = useState(false);
  const [txTypeFilter, setTxTypeFilter] = useState<"All" | "Sales" | "Expense">("All");

  // Filter transactions for custom range & type filter
  const customFilteredTransactions = useMemo(() => {
    if (dateRange !== "custom") return SALES_EXPENSES_TRANSACTIONS;
    return SALES_EXPENSES_TRANSACTIONS.filter((tx) => {
      if (customStart && tx.isoDate < customStart) return false;
      if (customEnd && tx.isoDate > customEnd) return false;
      return true;
    });
  }, [dateRange, customStart, customEnd]);

  // Dynamic Summary KPIs
  const summary = useMemo(() => {
    if (dateRange !== "custom") return PERIOD_SUMMARIES[dateRange];

    const sales = customFilteredTransactions
      .filter((t) => t.type === "Sales")
      .reduce((sum, t) => sum + t.amount, 0);
    const expenses = customFilteredTransactions
      .filter((t) => t.type === "Expense")
      .reduce((sum, t) => sum + t.amount, 0);
    const profit = sales - expenses;
    const margin = sales > 0 ? Number(((profit / sales) * 100).toFixed(1)) : 0;

    return {
      sales,
      salesDelta: "Custom date selection",
      expenses,
      expensesDelta: "Custom date selection",
      profit,
      profitDelta: "Custom date selection",
      margin,
      marginDelta: "Custom date selection",
    };
  }, [dateRange, customFilteredTransactions]);

  // Trend series synced with date range
  const trendSeries = useMemo(() => {
    if (dateRange === "7d") return WEEKLY_SERIES_7D;
    if (dateRange === "ytd") return MONTHLY_SERIES_YTD;
    return MONTHLY_SERIES_6M;
  }, [dateRange]);

  // Expense donut slices computed from active total expenses
  const expenseBreakdown = useMemo(
    () => computeExpenseBreakdown(summary.expenses),
    [summary.expenses]
  );

  // Filtered table rows
  const displayedTransactions = useMemo(() => {
    const base = customFilteredTransactions.filter((t) =>
      txTypeFilter === "All" ? true : t.type === txTypeFilter
    );
    return showAllTx ? base : base.slice(0, 4);
  }, [customFilteredTransactions, txTypeFilter, showAllTx]);

  // Theme-synced Recharts tokens
  const axisColor = isDark ? "#A8B8CC" : "#64748B";
  const gridColor = isDark ? "#263D56" : "#E5EDF7";
  const salesColor = isDark ? "#08D9F2" : "#0EA5E9";
  const expenseColor = isDark ? "#A855F7" : "#9333EA";
  const tooltipBg = isDark ? "#10243D" : "#FFFFFF";
  const tooltipBorder = isDark ? "#294663" : "#D9E6F5";
  const tooltipText = isDark ? "#F1F5F9" : "#172B4D";

  return (
    <div className="space-y-5 text-[var(--text-primary)]">
      {/* Page Header with Date-Range Filter */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--border-color)] bg-[var(--active-surface)] text-[var(--primary-color)]">
            <BarChart3 className="h-6 w-6" strokeWidth={2} />
          </span>
          <div>
            <h2 className="text-[22px] sm:text-[24px] font-extrabold tracking-tight text-[var(--text-primary)] leading-tight">
              Sales &amp; Expenses Overview
            </h2>
            <p className="mt-0.5 text-[13.5px] text-[var(--text-secondary)]">
              Analyze your revenue, spending and profitability over time.
              {businessName ? ` • ${businessName}` : ""}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative inline-flex items-center">
            <Calendar className="pointer-events-none absolute left-3 h-4 w-4 text-[var(--primary-color)]" />
            <select
              aria-label="Select date range"
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value as DateRangePreset)}
              className={`${selectCls} pl-9`}
            >
              {DATE_RANGE_OPTIONS.map((opt) => (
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

          {dateRange === "custom" && (
            <div className="flex flex-wrap items-center gap-2">
              <input
                type="date"
                aria-label="Start date"
                value={customStart}
                onChange={(e) => setCustomStart(e.target.value)}
                className={selectCls}
              />
              <span className="text-[12px] font-semibold text-[var(--text-secondary)]">
                to
              </span>
              <input
                type="date"
                aria-label="End date"
                value={customEnd}
                onChange={(e) => setCustomEnd(e.target.value)}
                className={selectCls}
              />
            </div>
          )}
        </div>
      </header>

      {/* 4 Financial KPI Cards */}
      <section
        aria-label="Sales and expenses KPI metrics"
        className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4"
      >
        {/* Card 1: Total Sales */}
        <div className={`flex items-center gap-4 p-4.5 transition-all hover:-translate-y-0.5 hover:border-[var(--primary-color)] ${cardCls}`}>
          <span
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl"
            style={{ backgroundColor: "rgba(8, 217, 242, 0.14)", color: "#00D68F" }}
          >
            <ShoppingCart className="h-6 w-6" strokeWidth={2.1} />
          </span>
          <div className="min-w-0">
            <p className="text-[12.5px] font-semibold text-[var(--text-secondary)]">
              Total Sales
            </p>
            <p className="mt-0.5 text-[23px] font-extrabold tracking-tight text-[var(--text-primary)] leading-tight">
              {formatINR(summary.sales)}
            </p>
            <p
              className="mt-1 text-[11.5px] font-semibold truncate"
              style={{ color: "var(--success-color)" }}
            >
              {dateRange === "custom" ? summary.salesDelta : `▲ ${summary.salesDelta}`}
            </p>
          </div>
        </div>

        {/* Card 2: Total Expenses */}
        <div className={`flex items-center gap-4 p-4.5 transition-all hover:-translate-y-0.5 hover:border-[var(--primary-color)] ${cardCls}`}>
          <span
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl"
            style={{ backgroundColor: "rgba(244, 63, 117, 0.14)", color: "#F43F75" }}
          >
            <Receipt className="h-6 w-6" strokeWidth={2.1} />
          </span>
          <div className="min-w-0">
            <p className="text-[12.5px] font-semibold text-[var(--text-secondary)]">
              Total Expenses
            </p>
            <p className="mt-0.5 text-[23px] font-extrabold tracking-tight text-[var(--text-primary)] leading-tight">
              {formatINR(summary.expenses)}
            </p>
            <p
              className="mt-1 text-[11.5px] font-semibold truncate"
              style={{ color: "var(--error-color)" }}
            >
              {dateRange === "custom" ? summary.expensesDelta : `▲ ${summary.expensesDelta}`}
            </p>
          </div>
        </div>

        {/* Card 3: Gross Profit */}
        <div className={`flex items-center gap-4 p-4.5 transition-all hover:-translate-y-0.5 hover:border-[var(--primary-color)] ${cardCls}`}>
          <span
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl"
            style={{ backgroundColor: "var(--badge-info-bg)", color: "var(--primary-color)" }}
          >
            <TrendingUp className="h-6 w-6" strokeWidth={2.1} />
          </span>
          <div className="min-w-0">
            <p className="text-[12.5px] font-semibold text-[var(--text-secondary)]">
              Gross Profit
            </p>
            <p className="mt-0.5 text-[23px] font-extrabold tracking-tight text-[var(--text-primary)] leading-tight">
              {formatINR(summary.profit)}
            </p>
            <p
              className="mt-1 text-[11.5px] font-semibold truncate"
              style={{
                color: summary.profit >= 0 ? "var(--success-color)" : "var(--error-color)",
              }}
            >
              {dateRange === "custom"
                ? summary.profitDelta
                : `${summary.profit >= 0 ? "▲" : "▼"} ${summary.profitDelta}`}
            </p>
          </div>
        </div>

        {/* Card 4: Profit Margin */}
        <div className={`flex items-center gap-4 p-4.5 transition-all hover:-translate-y-0.5 hover:border-[var(--primary-color)] ${cardCls}`}>
          <span
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl"
            style={{ backgroundColor: "rgba(168, 85, 247, 0.14)", color: "#A855F7" }}
          >
            <Percent className="h-6 w-6" strokeWidth={2.2} />
          </span>
          <div className="min-w-0">
            <p className="text-[12.5px] font-semibold text-[var(--text-secondary)]">
              Profit Margin
            </p>
            <p className="mt-0.5 text-[23px] font-extrabold tracking-tight text-[var(--text-primary)] leading-tight">
              {summary.margin.toFixed(1)}%
            </p>
            <p
              className="mt-1 text-[11.5px] font-semibold truncate"
              style={{ color: "var(--success-color)" }}
            >
              {dateRange === "custom" ? summary.marginDelta : `▲ ${summary.marginDelta}`}
            </p>
          </div>
        </div>
      </section>

      {/* Row 2: Sales & Expenses Trend (Left) + Expense Breakdown Donut (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Large Interactive Line/Area Chart */}
        <section className={`lg:col-span-7 xl:col-span-8 p-5 flex flex-col ${cardCls}`}>
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2.5">
              <TrendingUp className="h-5 w-5 text-[var(--primary-color)]" strokeWidth={2.2} />
              <h3 className="text-[16.5px] font-bold text-[var(--text-primary)]">
                Sales &amp; Expenses Trend
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-[12.5px] font-semibold">
              <span className="inline-flex items-center gap-1.5 text-[var(--text-secondary)]">
                <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: salesColor }} />
                Sales
              </span>
              <span className="inline-flex items-center gap-1.5 text-[var(--text-secondary)]">
                <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: expenseColor }} />
                Expenses
              </span>
              <select
                aria-label="Filter trend chart period"
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value as DateRangePreset)}
                className="rounded-lg border border-[var(--input-border)] bg-[var(--input-background)] px-2.5 py-1 text-[12px] font-semibold text-[var(--text-primary)] focus:border-[var(--primary-color)] focus:outline-none cursor-pointer"
              >
                {DATE_RANGE_OPTIONS.map((opt) => (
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
              <AreaChart data={trendSeries} margin={{ top: 10, right: 14, left: -6, bottom: 2 }}>
                <defs>
                  <linearGradient id={salesAreaGrad} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={salesColor} stopOpacity={isDark ? 0.3 : 0.22} />
                    <stop offset="100%" stopColor={salesColor} stopOpacity={0.01} />
                  </linearGradient>
                  <linearGradient id={expenseAreaGrad} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={expenseColor} stopOpacity={isDark ? 0.28 : 0.2} />
                    <stop offset="100%" stopColor={expenseColor} stopOpacity={0.01} />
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
                  tickFormatter={formatAxisINR}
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
                  dataKey="sales"
                  name="Sales"
                  stroke={salesColor}
                  strokeWidth={2.7}
                  fill={`url(#${salesAreaGrad})`}
                  dot={{ r: 4, fill: isDark ? "#10243D" : "#FFFFFF", stroke: salesColor, strokeWidth: 2.3 }}
                  activeDot={{ r: 6, fill: salesColor, stroke: "#FFFFFF", strokeWidth: 2 }}
                />
                <Area
                  type="monotone"
                  dataKey="expenses"
                  name="Expenses"
                  stroke={expenseColor}
                  strokeWidth={2.5}
                  fill={`url(#${expenseAreaGrad})`}
                  dot={{ r: 4, fill: isDark ? "#10243D" : "#FFFFFF", stroke: expenseColor, strokeWidth: 2.3 }}
                  activeDot={{ r: 6, fill: expenseColor, stroke: "#FFFFFF", strokeWidth: 2 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </section>

        {/* Expense Breakdown Donut Chart */}
        <section className={`lg:col-span-5 xl:col-span-4 p-5 flex flex-col ${cardCls}`}>
          <div className="flex items-center gap-2.5 pb-3 border-b border-[var(--divider-color)]">
            <PieChartIcon className="h-5 w-5 text-[var(--primary-color)]" strokeWidth={2.2} />
            <h3 className="text-[16.5px] font-bold text-[var(--text-primary)]">
              Expense Breakdown
            </h3>
          </div>

          <div className="mt-4 flex flex-col sm:flex-row lg:flex-col xl:flex-row items-center gap-4 flex-1">
            <div className="relative h-[182px] w-[182px] shrink-0">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={expenseBreakdown}
                    dataKey="amount"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={58}
                    outerRadius={82}
                    paddingAngle={2}
                    stroke="none"
                  >
                    {expenseBreakdown.map((slice) => (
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
                    formatter={(value: number | string, name: string) => [
                      formatINR(Number(value)),
                      name,
                    ]}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="text-[16.5px] font-extrabold tracking-tight text-[var(--text-primary)] leading-tight">
                  {formatINR(summary.expenses)}
                </span>
                <span className="mt-0.5 text-[10.5px] font-medium text-[var(--text-secondary)]">
                  Total Expenses
                </span>
              </div>
            </div>

            <ul className="w-full space-y-2 text-[12px]">
              {expenseBreakdown.map((item) => (
                <li key={item.name} className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 min-w-0 text-[var(--text-secondary)] font-medium">
                    <span
                      className="h-2.5 w-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="truncate">{item.name}</span>
                  </span>
                  <span className="shrink-0 text-right leading-tight">
                    <strong className="text-[var(--text-primary)]">{item.percentage}%</strong>
                    <span className="ml-1.5 text-[11px] text-[var(--text-secondary)]">
                      {formatINR(item.amount)}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>

      {/* Row 3: Monthly Comparison Grouped Bar Chart + Recent Transactions Table */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Monthly Comparison Grouped Bar Chart */}
        <section className={`lg:col-span-6 p-5 flex flex-col ${cardCls}`}>
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2.5">
              <BarChart3 className="h-5 w-5 text-[var(--primary-color)]" strokeWidth={2.2} />
              <h3 className="text-[16.5px] font-bold text-[var(--text-primary)]">
                Monthly Comparison
              </h3>
            </div>
            <div className="flex items-center gap-4 text-[12px] font-semibold text-[var(--text-secondary)]">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-sm" style={{ backgroundColor: salesColor }} />
                Sales
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-sm" style={{ backgroundColor: expenseColor }} />
                Expenses
              </span>
            </div>
          </div>

          <div className="h-[250px] w-full flex-1">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={MONTHLY_SERIES_6M}
                margin={{ top: 8, right: 10, left: -8, bottom: 2 }}
                barGap={6}
              >
                <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
                <XAxis
                  dataKey="month"
                  tick={{ fill: axisColor, fontSize: 12, fontWeight: 500 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tickFormatter={formatAxisINR}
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
                  formatter={(value: number | string, name: string) => [
                    formatINR(Number(value)),
                    name,
                  ]}
                />
                <Bar
                  dataKey="sales"
                  name="Monthly Sales"
                  fill={salesColor}
                  radius={[6, 6, 0, 0]}
                  maxBarSize={22}
                />
                <Bar
                  dataKey="expenses"
                  name="Monthly Expenses"
                  fill={expenseColor}
                  radius={[6, 6, 0, 0]}
                  maxBarSize={22}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        {/* Recent Transactions Table */}
        <section className={`lg:col-span-6 p-5 flex flex-col ${cardCls}`}>
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5 border-b border-[var(--divider-color)]">
            <div className="flex items-center gap-2.5">
              <Receipt className="h-5 w-5 text-[var(--primary-color)]" strokeWidth={2.2} />
              <h3 className="text-[16.5px] font-bold text-[var(--text-primary)]">
                Recent Transactions
              </h3>
            </div>

            <button
              type="button"
              onClick={() => setShowAllTx((prev) => !prev)}
              className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[var(--primary-color)] hover:underline cursor-pointer"
            >
              {showAllTx ? "Show Less" : "View All"}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          {showAllTx && (
            <div className="mt-3 flex flex-wrap items-center gap-2">
              {(["All", "Sales", "Expense"] as const).map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setTxTypeFilter(type)}
                  className={`rounded-lg px-3 py-1 text-[12px] font-bold transition-colors cursor-pointer ${
                    txTypeFilter === type
                      ? "bg-[var(--primary-color)] text-white dark:text-[#071426]"
                      : "border border-[var(--input-border)] bg-[var(--form-background)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          )}

          <div className="mt-3 overflow-x-auto dash-scroll flex-1">
            <table className="w-full min-w-[460px] text-left border-collapse">
              <thead>
                <tr className="bg-[var(--table-header-bg)] border-b border-[var(--divider-color)] text-[12px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                  <th className="py-2.5 px-3 rounded-tl-lg">Date</th>
                  <th className="py-2.5 px-3">Type</th>
                  <th className="py-2.5 px-3">Category</th>
                  <th className="py-2.5 px-3 text-right rounded-tr-lg">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--divider-color)] text-[13.5px]">
                {displayedTransactions.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="py-8 text-center text-[var(--text-secondary)]">
                      No transactions found in the selected range.
                    </td>
                  </tr>
                ) : (
                  displayedTransactions.map((tx) => {
                    const isSale = tx.type === "Sales";
                    return (
                      <tr
                        key={tx.id}
                        className="transition-colors hover:bg-[var(--hover-surface)]"
                      >
                        <td className="py-3.5 px-3 whitespace-nowrap text-[var(--text-secondary)]">
                          {tx.displayDate}
                        </td>
                        <td className="py-3.5 px-3">
                          <span
                            className="inline-flex items-center rounded-full px-2.5 py-0.5 text-[11.5px] font-bold"
                            style={{
                              backgroundColor: isSale
                                ? "var(--badge-success-bg)"
                                : "var(--badge-error-bg)",
                              color: isSale
                                ? "var(--success-color)"
                                : "var(--error-color)",
                            }}
                          >
                            {tx.type}
                          </span>
                        </td>
                        <td className="py-3.5 px-3 font-semibold text-[var(--text-primary)]">
                          {tx.category}
                        </td>
                        <td
                          className="py-3.5 px-3 text-right font-extrabold whitespace-nowrap"
                          style={{
                            color: isSale ? "var(--success-color)" : "var(--error-color)",
                          }}
                        >
                          {isSale ? "+" : "-"}
                          {formatINR(tx.amount)}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
