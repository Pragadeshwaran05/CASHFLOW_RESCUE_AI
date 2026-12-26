"use client";

import React, { useId } from "react";
import { Calendar, TrendingUp } from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  LabelList,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { BusinessDataset, TimeframeKey } from "@/data/dashboardData";
import { useTheme } from "@/components/ThemeProvider";

interface ChartsSectionProps {
  business: BusinessDataset;
  timeframe: TimeframeKey;
  onTimeframeChange: (tf: TimeframeKey) => void;
}

const cardCls =
  "rounded-2xl border border-[var(--border-color)] bg-[var(--card-background)] p-5 shadow-[0_6px_20px_-10px_var(--shadow-color)] theme-surface";

export function ChartsSection({
  business,
  timeframe,
  onTimeframeChange,
}: ChartsSectionProps) {
  const { theme, mounted } = useTheme();
  const isDark = mounted && theme === "dark";

  const salesAreaGrad = useId();
  const expAreaGrad = useId();
  const inflowBarGrad = useId();

  const trendData = business.trends[timeframe];
  const values = trendData.flatMap((d) => [d.sales, d.expenses]);
  const minVal = Math.max(0, Math.floor(Math.min(...values) - 0.8));
  const maxVal = Math.ceil(Math.max(...values) + 0.8);

  const forecastMax = Math.max(...business.forecast.map((f) => f.value)) * 1.25;

  // Aligned with centralized CSS tokens
  const axisColor = isDark ? "#A8B8CC" : "#64748B";
  const gridColor = isDark ? "#263D56" : "#E5EDF7";
  const salesColor = isDark ? "#38BDF8" : "#2196F3";
  const expenseColor = isDark ? "#C084FC" : "#9333EA";
  const successColor = isDark ? "#22C58B" : "#16A36A";
  const tooltipBg = isDark ? "#10243D" : "#FFFFFF";
  const tooltipBorder = isDark ? "#294663" : "#D9E6F5";
  const tooltipText = isDark ? "#F1F5F9" : "#172B4D";

  return (
    <section
      aria-label="Financial Charts"
      className="grid grid-cols-1 lg:grid-cols-12 gap-4"
    >
      {/* Left: Sales vs Expenses Trend AreaChart */}
      <div className={`lg:col-span-8 ${cardCls}`}>
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2.5">
            <span
              className="flex h-8 w-8 items-center justify-center rounded-lg"
              style={{
                backgroundColor: "var(--badge-info-bg)",
                color: "var(--primary-color)",
              }}
            >
              <TrendingUp className="h-4.5 w-4.5" strokeWidth={2.2} />
            </span>
            <h3 className="text-[16px] font-bold text-[var(--text-primary)]">
              Sales vs Expenses Trend
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-3.5 text-[12.5px] font-semibold">
            <span className="inline-flex items-center gap-1.5 text-[var(--text-secondary)]">
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: salesColor }}
              />
              Sales
            </span>
            <span className="inline-flex items-center gap-1.5 text-[var(--text-secondary)]">
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: expenseColor }}
              />
              Expenses
            </span>

            <select
              aria-label="Filter chart time period"
              value={timeframe}
              onChange={(e) => onTimeframeChange(e.target.value as TimeframeKey)}
              className="rounded-lg border border-[var(--input-border)] bg-[var(--input-background)] px-3 py-1.5 text-[12.5px] font-semibold text-[var(--text-primary)] focus:border-[var(--primary-color)] focus:outline-none cursor-pointer"
            >
              <option value="3m" className="bg-[var(--card-background)] text-[var(--text-primary)]">
                Last 3 Months
              </option>
              <option value="6m" className="bg-[var(--card-background)] text-[var(--text-primary)]">
                Last 6 Months
              </option>
              <option value="12m" className="bg-[var(--card-background)] text-[var(--text-primary)]">
                Last 12 Months
              </option>
            </select>
          </div>
        </div>

        <div className="h-[250px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={trendData}
              margin={{ top: 10, right: 14, left: -12, bottom: 2 }}
            >
              <defs>
                <linearGradient id={salesAreaGrad} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={salesColor} stopOpacity={isDark ? 0.28 : 0.22} />
                  <stop offset="100%" stopColor={salesColor} stopOpacity={0.01} />
                </linearGradient>
                <linearGradient id={expAreaGrad} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={expenseColor} stopOpacity={isDark ? 0.26 : 0.2} />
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
                domain={[minVal, maxVal]}
                tickFormatter={(v) => `${v.toFixed(1)}L`}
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
                  boxShadow: "0 10px 24px rgba(0, 0, 0, 0.16)",
                }}
                formatter={(value: number | string, name: string) => [
                  `₹${Number(value).toFixed(2)}L`,
                  name,
                ]}
              />
              <Area
                type="monotone"
                dataKey="sales"
                name="Sales"
                stroke={salesColor}
                strokeWidth={2.6}
                fill={`url(#${salesAreaGrad})`}
                dot={{ r: 4, fill: isDark ? "#10243D" : "#FFFFFF", stroke: salesColor, strokeWidth: 2.2 }}
                activeDot={{ r: 6, fill: salesColor, stroke: "#FFFFFF", strokeWidth: 2 }}
              />
              <Area
                type="monotone"
                dataKey="expenses"
                name="Expenses"
                stroke={expenseColor}
                strokeWidth={2.4}
                fill={`url(#${expAreaGrad})`}
                dot={{ r: 4, fill: isDark ? "#10243D" : "#FFFFFF", stroke: expenseColor, strokeWidth: 2.2 }}
                activeDot={{ r: 6, fill: expenseColor, stroke: "#FFFFFF", strokeWidth: 2 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Right: Cash Flow Forecast BarChart */}
      <div className={`lg:col-span-4 flex flex-col ${cardCls}`}>
        <div className="flex items-center gap-2.5 mb-3">
          <span
            className="flex h-8 w-8 items-center justify-center rounded-lg"
            style={{
              backgroundColor: "var(--badge-info-bg)",
              color: "var(--primary-color)",
            }}
          >
            <Calendar className="h-4.5 w-4.5" strokeWidth={2.2} />
          </span>
          <h3 className="text-[16px] font-bold text-[var(--text-primary)]">
            Cash Flow Forecast
          </h3>
        </div>

        <div className="h-[222px] w-full flex-1">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={business.forecast}
              margin={{ top: 26, right: 8, left: 8, bottom: 2 }}
            >
              <defs>
                <linearGradient id={inflowBarGrad} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={successColor} stopOpacity={1} />
                  <stop offset="100%" stopColor={successColor} stopOpacity={0.78} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
              <XAxis
                dataKey="month"
                tick={{ fill: axisColor, fontSize: 12, fontWeight: 600 }}
                axisLine={false}
                tickLine={false}
                dy={4}
              />
              <YAxis hide domain={[0, forecastMax]} />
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
                  _name: string,
                  props: { payload?: { isActual?: boolean } }
                ) => [
                  `₹${Number(value).toFixed(2)}L`,
                  props?.payload?.isActual ? "Projected Inflow" : "Forecast (AI)",
                ]}
              />
              <Bar dataKey="value" radius={[8, 8, 4, 4]} maxBarSize={54}>
                {business.forecast.map((item) => (
                  <Cell
                    key={item.month}
                    fill={
                      item.isActual
                        ? `url(#${inflowBarGrad})`
                        : isDark
                        ? "rgba(56, 189, 248, 0.14)"
                        : "rgba(33, 150, 243, 0.1)"
                    }
                    stroke={item.isActual ? undefined : salesColor}
                    strokeWidth={item.isActual ? 0 : 2}
                    strokeDasharray={item.isActual ? undefined : "5 4"}
                  />
                ))}
                <LabelList
                  dataKey="label"
                  position="top"
                  offset={8}
                  style={{
                    fill: tooltipText,
                    fontSize: "12px",
                    fontWeight: 700,
                  }}
                />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Bottom Legend */}
        <div className="mt-2 pt-2.5 border-t border-[var(--divider-color)] flex flex-wrap items-center justify-center gap-5 text-[12px] font-semibold text-[var(--text-secondary)]">
          <span className="inline-flex items-center gap-2">
            <span
              className="h-3 w-3 rounded-[4px]"
              style={{ backgroundColor: successColor }}
            />
            Projected Inflow
          </span>
          <span className="inline-flex items-center gap-2">
            <span
              className="h-3 w-3 rounded-[4px] border-2 border-dashed"
              style={{
                borderColor: salesColor,
                backgroundColor: isDark
                  ? "rgba(56, 189, 248, 0.14)"
                  : "rgba(33, 150, 243, 0.1)",
              }}
            />
            Forecast (AI)
          </span>
        </div>
      </div>
    </section>
  );
}
