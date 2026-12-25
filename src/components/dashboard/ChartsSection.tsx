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

  const axisColor = isDark ? "#9DB7D8" : "#4E658C";
  const gridColor = isDark ? "rgba(120, 175, 240, 0.14)" : "rgba(18, 100, 232, 0.09)";
  const salesColor = isDark ? "#00D9FF" : "#1264E8";
  const expenseColor = isDark ? "#C084FC" : "#9333EA";
  const tooltipBg = isDark ? "#0A1B33" : "#FFFFFF";
  const tooltipBorder = isDark ? "#1E4C82" : "#CFE0FB";
  const tooltipText = isDark ? "#F4F8FF" : "#101B46";

  return (
    <section
      aria-label="Financial Charts"
      className="grid grid-cols-1 lg:grid-cols-12 gap-4"
    >
      {/* Left: Sales vs Expenses Trend AreaChart */}
      <div className="lg:col-span-8 rounded-2xl border border-[#D4E3FA] bg-white p-5 shadow-[0_10px_28px_-14px_rgba(16,27,70,0.14)] dark:border-[#1E3F6B] dark:bg-[#102640] dark:shadow-[0_12px_30px_-14px_rgba(0,0,0,0.55)] theme-surface">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#EAF2FF] text-[#1264E8] dark:bg-[#16365E] dark:text-[#00D9FF]">
              <TrendingUp className="h-4.5 w-4.5" strokeWidth={2.2} />
            </span>
            <h3 className="text-[16.5px] font-bold text-[#101B46] dark:text-white">
              Sales vs Expenses Trend
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-3.5 text-[12.5px] font-semibold">
            <span className="inline-flex items-center gap-1.5 text-[#3B527A] dark:text-[#C5D8EE]">
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: salesColor }}
              />
              Sales
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#3B527A] dark:text-[#C5D8EE]">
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
              className="rounded-lg border border-[#CFE0FB] bg-[#F4F8FF] px-3 py-1.5 text-[12.5px] font-semibold text-[#101B46] focus:border-[#1264E8] focus:outline-none dark:border-[#245084] dark:bg-[#0B203B] dark:text-white dark:focus:border-[#00D9FF] cursor-pointer"
            >
              <option value="3m">Last 3 Months</option>
              <option value="6m">Last 6 Months</option>
              <option value="12m">Last 12 Months</option>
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
                  <stop offset="0%" stopColor={salesColor} stopOpacity={isDark ? 0.34 : 0.28} />
                  <stop offset="100%" stopColor={salesColor} stopOpacity={0.02} />
                </linearGradient>
                <linearGradient id={expAreaGrad} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={expenseColor} stopOpacity={isDark ? 0.32 : 0.26} />
                  <stop offset="100%" stopColor={expenseColor} stopOpacity={0.02} />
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
                  boxShadow: "0 10px 26px rgba(10, 27, 51, 0.22)",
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
                strokeWidth={2.8}
                fill={`url(#${salesAreaGrad})`}
                dot={{ r: 4.5, fill: isDark ? "#0A1B33" : "#FFFFFF", stroke: salesColor, strokeWidth: 2.5 }}
                activeDot={{ r: 6.5, fill: salesColor, stroke: "#FFFFFF", strokeWidth: 2 }}
              />
              <Area
                type="monotone"
                dataKey="expenses"
                name="Expenses"
                stroke={expenseColor}
                strokeWidth={2.6}
                fill={`url(#${expAreaGrad})`}
                dot={{ r: 4.5, fill: isDark ? "#0A1B33" : "#FFFFFF", stroke: expenseColor, strokeWidth: 2.5 }}
                activeDot={{ r: 6.5, fill: expenseColor, stroke: "#FFFFFF", strokeWidth: 2 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Right: Cash Flow Forecast BarChart */}
      <div className="lg:col-span-4 rounded-2xl border border-[#D4E3FA] bg-white p-5 shadow-[0_10px_28px_-14px_rgba(16,27,70,0.14)] dark:border-[#1E3F6B] dark:bg-[#102640] dark:shadow-[0_12px_30px_-14px_rgba(0,0,0,0.55)] theme-surface flex flex-col">
        <div className="flex items-center gap-2.5 mb-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#EAF2FF] text-[#1264E8] dark:bg-[#16365E] dark:text-[#00D9FF]">
            <Calendar className="h-4.5 w-4.5" strokeWidth={2.2} />
          </span>
          <h3 className="text-[16.5px] font-bold text-[#101B46] dark:text-white">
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
                  <stop offset="0%" stopColor={isDark ? "#22E89B" : "#10D981"} />
                  <stop offset="100%" stopColor={isDark ? "#059669" : "#059669"} />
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
                cursor={{ fill: isDark ? "rgba(0, 217, 255, 0.08)" : "rgba(18, 100, 232, 0.06)" }}
                contentStyle={{
                  backgroundColor: tooltipBg,
                  border: `1px solid ${tooltipBorder}`,
                  borderRadius: "12px",
                  fontSize: "12.5px",
                  color: tooltipText,
                }}
                formatter={(value: number | string, _name: string, props: { payload?: { isActual?: boolean } }) => [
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
                        ? "rgba(22, 133, 255, 0.16)"
                        : "rgba(18, 100, 232, 0.1)"
                    }
                    stroke={
                      item.isActual
                        ? undefined
                        : isDark
                        ? "#00D9FF"
                        : "#1264E8"
                    }
                    strokeWidth={item.isActual ? 0 : 2}
                    strokeDasharray={item.isActual ? undefined : "5 4"}
                  />
                ))}
                <LabelList
                  dataKey="label"
                  position="top"
                  offset={8}
                  style={{
                    fill: isDark ? "#F1F7FF" : "#101B46",
                    fontSize: "12px",
                    fontWeight: 700,
                  }}
                />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Bottom Legend */}
        <div className="mt-2 pt-2 border-t border-[#E6EFFC] dark:border-[#1D3E68] flex flex-wrap items-center justify-center gap-5 text-[12px] font-semibold text-[#425A7D] dark:text-[#BDD2EB]">
          <span className="inline-flex items-center gap-2">
            <span className="h-3 w-3 rounded-[4px] bg-gradient-to-b from-emerald-400 to-emerald-600" />
            Projected Inflow
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="h-3 w-3 rounded-[4px] border-2 border-dashed border-[#1264E8] bg-[#1264E8]/10 dark:border-[#00D9FF] dark:bg-[#00D9FF]/15" />
            Forecast (AI)
          </span>
        </div>
      </div>
    </section>
  );
}
