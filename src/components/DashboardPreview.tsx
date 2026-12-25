"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  Bell,
  CheckCircle2,
  Database,
  FileText,
  LayoutDashboard,
  Lightbulb,
  LineChart as LineChartIcon,
  Settings,
  ShieldAlert,
  Sliders,
  Sparkles,
  TrendingDown,
  TrendingUp,
  UserCheck,
  Wallet,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  LabelList,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { BrandLogo } from "./BrandLogo";
import { ScrollReveal } from "./ScrollReveal";
import { useTheme } from "./ThemeProvider";

const checklist = [
  "Live financial metrics",
  "Sales vs Expenses trends",
  "Cash flow forecast",
  "AI-powered insights and recommendations",
];

const sidebarGroups = [
  {
    items: [{ id: "dashboard", label: "Dashboard", icon: LayoutDashboard }],
  },
  {
    heading: "Business Management",
    items: [
      { id: "profile", label: "Business Profile", icon: UserCheck },
      { id: "data", label: "Financial Data", icon: Database },
    ],
  },
  {
    heading: "Financial Analytics",
    items: [
      { id: "sales", label: "Sales & Expenses", icon: Wallet },
      { id: "forecast", label: "Cash Flow Forecast", icon: LineChartIcon },
    ],
  },
  {
    heading: "AI Intelligence",
    items: [
      { id: "risk", label: "Risk Prediction", icon: ShieldAlert },
      { id: "simulator", label: "Business Simulator", icon: Sliders },
      { id: "recommendations", label: "AI Recommendations", icon: Lightbulb },
    ],
  },
  {
    heading: "Reports & System",
    items: [
      { id: "reports", label: "Financial Reports", icon: FileText },
      { id: "settings", label: "Settings", icon: Settings },
    ],
  },
];

const trendData6M = [
  { month: "Jul", sales: 4.1, expenses: 3.4 },
  { month: "Aug", sales: 4.35, expenses: 3.55 },
  { month: "Sep", sales: 4.28, expenses: 3.48 },
  { month: "Oct", sales: 4.62, expenses: 3.74 },
  { month: "Nov", sales: 4.78, expenses: 3.88 },
  { month: "Dec", sales: 5.05, expenses: 4.08 },
];

const trendData3M = trendData6M.slice(-3);

const forecastData = [
  { month: "Jan", value: 1.02, label: "₹1.02L", projected: true },
  { month: "Feb", value: 1.08, label: "₹1.08L", projected: true },
  { month: "Mar", value: 1.15, label: "₹1.15L", projected: false },
  { month: "Apr", value: 1.21, label: "₹1.21L", projected: false },
];

const healthMetrics = [
  { label: "Sales Trend", ok: true },
  { label: "Expense Control", ok: true },
  { label: "Cash Flow", ok: true },
  { label: "Risk Level", ok: false },
];

const notifications = [
  "Utility expenses rose 8.4% vs last month.",
  "Cash flow forecast for Apr updated (+12.0%).",
  "New AI recommendation ready for review.",
];

export function DashboardPreview() {
  const { theme, mounted } = useTheme();
  const isDark = mounted && theme === "dark";

  const [activeNav, setActiveNav] = useState("dashboard");
  const [range, setRange] = useState<"6m" | "3m">("6m");
  const [notifOpen, setNotifOpen] = useState(false);

  const activeTrend = range === "6m" ? trendData6M : trendData3M;
  const activeNavLabel =
    sidebarGroups.flatMap((g) => g.items).find((i) => i.id === activeNav)?.label ??
    "Dashboard";

  // Theme-matched Recharts colors
  const axisColor = isDark ? "#94A3B8" : "#5B718F";
  const gridColor = isDark ? "rgba(0, 229, 255, 0.12)" : "rgba(13, 110, 253, 0.1)";
  const salesColor = isDark ? "#00E5FF" : "#0D6EFD";
  const expenseColor = isDark ? "#C084FC" : "#9333EA";
  const tooltipBg = isDark ? "#04162E" : "#FFFFFF";
  const tooltipBorder = isDark ? "rgba(0,229,255,0.45)" : "rgba(13,110,253,0.22)";
  const tooltipText = isDark ? "#F1F5F9" : "#0B1C39";

  // Health gauge math (78%)
  const radius = 26;
  const circumference = 2 * Math.PI * radius;
  const scoreOffset = circumference * (1 - 0.78);

  return (
    <section
      id="dashboard-preview"
      className="relative py-16 sm:py-20 bg-gradient-to-b from-[#EFF6FF] via-[#F7FBFF] to-[#F4F8FF] dark:from-[#04142B] dark:via-[#020E22] dark:to-[#020D20] theme-surface overflow-x-clip"
    >
      {/* Subtle Ambient Accent Behind Dashboard */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[4%] top-[18%] h-[360px] w-[480px] rounded-full bg-blue-200/35 blur-[100px] dark:bg-[#00E5FF]/12"
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Copy Column */}
          <ScrollReveal className="lg:col-span-4 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200/90 bg-white px-3.5 py-1.5 text-[12.5px] font-bold text-[#0B1C39] shadow-[0_4px_14px_rgba(13,110,253,0.08)] dark:border-cyan-400/35 dark:bg-[#061D3A] dark:text-[#A5F3FC]">
              <BarChart3 className="h-3.5 w-3.5 text-[#0D6EFD] dark:text-[#00E5FF]" strokeWidth={2.3} />
              <span>Interactive Dashboard</span>
            </div>

            <h2 className="mt-4 text-3xl sm:text-[34px] font-extrabold tracking-tight leading-[1.16] text-[#0B1C39] dark:text-white">
              Real-Time Business
              <br className="hidden sm:inline" /> Financial Overview
            </h2>

            <p className="mt-3.5 text-[15px] leading-relaxed text-[#4A607D] dark:text-slate-300 max-w-md mx-auto lg:mx-0">
              Visualize your sales, expenses, cash flow forecast, and financial health in a single, intuitive dashboard.
            </p>

            <ul className="mt-6 space-y-3 inline-flex flex-col items-start text-left">
              {checklist.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 text-[14.5px] font-semibold text-[#1B3150] dark:text-slate-200"
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white shadow-sm dark:bg-[#00E5FF] dark:text-[#021226]">
                    <CheckCircle2 className="h-3.5 w-3.5" strokeWidth={2.8} />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex justify-center lg:justify-start">
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-white px-5 py-2.5 text-[14px] font-bold text-[#0D6EFD] shadow-sm transition-all hover:bg-[#0D6EFD] hover:text-white dark:border-[#00E5FF]/45 dark:bg-[#061D3A] dark:text-[#00E5FF] dark:hover:bg-[#00E5FF] dark:hover:text-[#021226]"
              >
                Open Full Dashboard
                <ArrowRight className="h-4 w-4" strokeWidth={2.4} />
              </Link>
            </div>
          </ScrollReveal>

          {/* Right Dashboard Mockup Window */}
          <ScrollReveal className="lg:col-span-8">
            <div className="rounded-[20px] border border-blue-200/90 bg-white shadow-[0_24px_60px_-16px_rgba(13,71,161,0.22)] dark:border-[#00E5FF]/55 dark:bg-[#04152D] dark:shadow-[0_0_46px_rgba(0,229,255,0.18),0_20px_50px_rgba(0,0,0,0.6)] overflow-hidden theme-surface">
              <div className="flex flex-col md:flex-row">
                {/* Inner Sidebar */}
                <aside
                  aria-label="Dashboard preview navigation"
                  className="w-full md:w-[186px] shrink-0 border-b md:border-b-0 md:border-r border-blue-100 bg-[#F7FAFF] dark:border-cyan-400/20 dark:bg-[#031126] p-3"
                >
                  <div className="mb-3 px-1 hidden md:block">
                    <BrandLogo compact />
                  </div>

                  {/* Mobile horizontal scroll / Desktop vertical list */}
                  <div className="flex md:flex-col gap-1 overflow-x-auto md:overflow-visible dash-scroll pb-1 md:pb-0">
                    {sidebarGroups.map((group, gIdx) => (
                      <div key={gIdx} className="flex md:flex-col gap-0.5 md:mb-1.5 shrink-0 md:shrink">
                        {group.heading && (
                          <p className="hidden md:block px-2.5 pt-1.5 pb-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                            {group.heading}
                          </p>
                        )}
                        {group.items.map((item) => {
                          const Icon = item.icon;
                          const active = activeNav === item.id;
                          return (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => setActiveNav(item.id)}
                              className={`flex items-center gap-2 whitespace-nowrap rounded-lg px-2.5 py-1.5 text-[11.5px] font-semibold transition-all cursor-pointer ${
                                active
                                  ? "bg-[#0D6EFD] text-white shadow-sm dark:bg-gradient-to-r dark:from-[#00E5FF] dark:to-[#0EA5E9] dark:text-[#021226] dark:shadow-[0_0_14px_rgba(0,229,255,0.4)]"
                                  : "text-[#3D5574] hover:bg-blue-100/70 dark:text-slate-300 dark:hover:bg-cyan-500/12 dark:hover:text-[#00E5FF]"
                              }`}
                            >
                              <Icon className="h-3.5 w-3.5 shrink-0" strokeWidth={2.1} />
                              <span>{item.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    ))}
                  </div>
                </aside>

                {/* Main Dashboard Canvas */}
                <div className="flex-1 min-w-0 p-3.5 sm:p-4 bg-[#FAFCFF] dark:bg-[#051833]">
                  {/* Top Header */}
                  <div className="flex items-center justify-between gap-2 pb-3 border-b border-blue-100/90 dark:border-cyan-500/15">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="flex h-6 w-6 items-center justify-center rounded-md bg-blue-100 text-[#0D6EFD] dark:bg-[#00E5FF]/15 dark:text-[#00E5FF]">
                          <LayoutDashboard className="h-3.5 w-3.5" />
                        </span>
                        <h3 className="text-[14px] font-extrabold text-[#0B1C39] dark:text-white truncate">
                          {activeNavLabel}
                        </h3>
                      </div>
                      <p className="mt-0.5 text-[10.5px] text-[#5B718F] dark:text-slate-400 truncate">
                        Real-time financial health and AI insights for your business
                      </p>
                    </div>

                    <div className="relative flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => setNotifOpen((prev) => !prev)}
                        aria-label="Toggle notifications"
                        className="relative flex h-7 w-7 items-center justify-center rounded-full border border-blue-100 bg-white text-[#354E6E] hover:border-blue-300 dark:border-cyan-400/30 dark:bg-[#072042] dark:text-cyan-200 cursor-pointer"
                      >
                        <Bell className="h-3.5 w-3.5" />
                        <span className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-rose-500 dark:bg-[#00E5FF]" />
                      </button>

                      {notifOpen && (
                        <div className="absolute right-8 top-9 z-30 w-60 rounded-xl border border-blue-200 bg-white p-2.5 shadow-xl dark:border-cyan-400/40 dark:bg-[#04162E] text-left">
                          <p className="text-[11px] font-bold text-[#0B1C39] dark:text-white pb-1.5 border-b border-blue-100 dark:border-cyan-500/20">
                            Alerts & Updates
                          </p>
                          <ul className="mt-1.5 space-y-1.5">
                            {notifications.map((note) => (
                              <li
                                key={note}
                                className="text-[10.5px] leading-snug text-[#4A607D] dark:text-slate-300"
                              >
                                • {note}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      <span
                        title="User Profile"
                        className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-[#0D6EFD] to-[#38BDF8] text-[11px] font-bold text-white dark:from-[#00E5FF] dark:to-[#0284C7] dark:text-[#021226]"
                      >
                        U
                      </span>
                    </div>
                  </div>

                  {/* Welcome Banner — Strictly "Welcome back" only */}
                  <div className="relative mt-3 overflow-hidden rounded-xl border border-blue-100/90 bg-gradient-to-r from-[#EEF6FF] via-[#E4F1FF] to-[#D4EAFF] px-4 py-3 dark:border-[#00E5FF]/30 dark:from-[#072247] dark:via-[#082C56] dark:to-[#062145]">
                    <div className="relative z-10 flex items-center justify-between gap-3">
                      <div>
                        <p className="text-[15.5px] font-extrabold text-[#0B1C39] dark:text-white leading-tight">
                          Welcome back
                        </p>
                        <p className="mt-0.5 text-[11px] text-[#425A78] dark:text-slate-300">
                          Here&apos;s your business overview and CashFlow Rescue AI insights.
                        </p>
                      </div>
                      <svg
                        width="44"
                        height="30"
                        viewBox="0 0 44 30"
                        fill="none"
                        aria-hidden="true"
                        className="shrink-0 opacity-90"
                      >
                        <rect x="4" y="18" width="6" height="10" rx="1.5" fill="#0D6EFD" className="dark:fill-[#00E5FF]" opacity="0.7" />
                        <rect x="13" y="13" width="6" height="15" rx="1.5" fill="#0D6EFD" className="dark:fill-[#00E5FF]" opacity="0.85" />
                        <rect x="22" y="8" width="6" height="20" rx="1.5" fill="#0D6EFD" className="dark:fill-[#00E5FF]" />
                        <path d="M4 14 L24 4 L35 6" stroke="#22C55E" className="dark:stroke-[#5EFCE8]" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M31 2 L38 6 L32 10" stroke="#22C55E" className="dark:stroke-[#5EFCE8]" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                  </div>

                  {/* 4 Financial KPI Cards */}
                  <div className="mt-3 grid grid-cols-2 xl:grid-cols-4 gap-2.5">
                    {/* Total Sales */}
                    <div className="rounded-xl border border-emerald-200/80 bg-[#F2FBF7] p-2.5 dark:border-emerald-400/35 dark:bg-[#06242E]">
                      <div className="flex items-center gap-1.5">
                        <span className="flex h-6 w-6 items-center justify-center rounded-md bg-emerald-100 text-emerald-700 dark:bg-emerald-400/20 dark:text-emerald-300">
                          <TrendingUp className="h-3.5 w-3.5" />
                        </span>
                        <span className="text-[10.5px] font-semibold text-[#425A78] dark:text-slate-300">
                          Total Sales
                        </span>
                      </div>
                      <p className="mt-1.5 text-[15px] font-extrabold text-[#0B1C39] dark:text-white tracking-tight">
                        ₹4,85,000
                      </p>
                      <p className="mt-0.5 text-[10px] font-semibold text-emerald-600 dark:text-emerald-300">
                        ▲ +6.8% <span className="font-normal text-slate-500 dark:text-slate-400">vs last mo</span>
                      </p>
                    </div>

                    {/* Total Expenses */}
                    <div className="rounded-xl border border-rose-200/80 bg-[#FFF3F6] p-2.5 dark:border-rose-400/35 dark:bg-[#23142C]">
                      <div className="flex items-center gap-1.5">
                        <span className="flex h-6 w-6 items-center justify-center rounded-md bg-rose-100 text-rose-600 dark:bg-rose-400/20 dark:text-rose-300">
                          <Wallet className="h-3.5 w-3.5" />
                        </span>
                        <span className="text-[10.5px] font-semibold text-[#425A78] dark:text-slate-300">
                          Total Expenses
                        </span>
                      </div>
                      <p className="mt-1.5 text-[15px] font-extrabold text-[#0B1C39] dark:text-white tracking-tight">
                        ₹3,92,000
                      </p>
                      <p className="mt-0.5 text-[10px] font-semibold text-rose-600 dark:text-rose-300">
                        ▲ +8.4% <span className="font-normal text-slate-500 dark:text-slate-400">vs last mo</span>
                      </p>
                    </div>

                    {/* Net Profit */}
                    <div className="rounded-xl border border-sky-200/90 bg-[#F0F8FF] p-2.5 dark:border-cyan-400/40 dark:bg-[#062244]">
                      <div className="flex items-center gap-1.5">
                        <span className="flex h-6 w-6 items-center justify-center rounded-md bg-sky-100 text-[#0D6EFD] dark:bg-[#00E5FF]/20 dark:text-[#00E5FF]">
                          <BarChart3 className="h-3.5 w-3.5" />
                        </span>
                        <span className="text-[10.5px] font-semibold text-[#425A78] dark:text-slate-300">
                          Net Profit
                        </span>
                      </div>
                      <p className="mt-1.5 text-[15px] font-extrabold text-[#0B1C39] dark:text-white tracking-tight">
                        ₹93,000
                      </p>
                      <p className="mt-0.5 text-[10px] font-semibold text-[#0284C7] dark:text-[#00E5FF]">
                        ▲ +2.1% <span className="font-normal text-slate-500 dark:text-slate-400">vs last mo</span>
                      </p>
                    </div>

                    {/* Financial Risk */}
                    <div className="rounded-xl border border-amber-200/90 bg-[#FFF9EE] p-2.5 dark:border-purple-400/45 dark:bg-[#1A1638]">
                      <div className="flex items-center gap-1.5">
                        <span className="flex h-6 w-6 items-center justify-center rounded-md bg-purple-100 text-purple-600 dark:bg-purple-400/20 dark:text-purple-300">
                          <ShieldAlert className="h-3.5 w-3.5" />
                        </span>
                        <span className="text-[10.5px] font-semibold text-[#425A78] dark:text-slate-300">
                          Financial Risk
                        </span>
                      </div>
                      <p className="mt-1.5 text-[15px] font-extrabold text-amber-600 dark:text-amber-300 tracking-tight">
                        Medium
                      </p>
                      <p className="mt-0.5 text-[10px] font-semibold text-emerald-600 dark:text-emerald-300 flex items-center gap-0.5">
                        <TrendingDown className="h-2.5 w-2.5" />
                        Improved from High
                      </p>
                    </div>
                  </div>

                  {/* Charts Row (Recharts Responsive) */}
                  <div className="mt-3 grid grid-cols-1 md:grid-cols-12 gap-2.5">
                    {/* Sales vs Expenses Trend LineChart */}
                    <div className="md:col-span-7 rounded-xl border border-blue-100 bg-white p-3 dark:border-cyan-400/25 dark:bg-[#061C3B]">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <div className="flex items-center gap-1.5">
                          <LineChartIcon className="h-3.5 w-3.5 text-[#0D6EFD] dark:text-[#00E5FF]" />
                          <span className="text-[11.5px] font-bold text-[#0B1C39] dark:text-white">
                            Sales vs Expenses Trend
                          </span>
                        </div>

                        <div className="flex items-center gap-2 text-[9.5px]">
                          <span className="inline-flex items-center gap-1 text-[#425A78] dark:text-slate-300">
                            <span className="h-2 w-2 rounded-full bg-[#0D6EFD] dark:bg-[#00E5FF]" />
                            Sales
                          </span>
                          <span className="inline-flex items-center gap-1 text-[#425A78] dark:text-slate-300">
                            <span className="h-2 w-2 rounded-full bg-[#9333EA] dark:bg-[#C084FC]" />
                            Expenses
                          </span>
                          <select
                            aria-label="Select chart timeframe"
                            value={range}
                            onChange={(e) => setRange(e.target.value as "6m" | "3m")}
                            className="rounded border border-blue-200 bg-blue-50/60 px-1.5 py-0.5 text-[9.5px] font-semibold text-[#1E3354] focus:outline-none dark:border-cyan-400/35 dark:bg-[#0A254B] dark:text-cyan-100 cursor-pointer"
                          >
                            <option value="6m">Last 6 Months</option>
                            <option value="3m">Last 3 Months</option>
                          </select>
                        </div>
                      </div>

                      <div className="h-[140px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                          <LineChart data={activeTrend} margin={{ top: 6, right: 8, left: -24, bottom: 0 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
                            <XAxis
                              dataKey="month"
                              tick={{ fill: axisColor, fontSize: 10 }}
                              axisLine={false}
                              tickLine={false}
                            />
                            <YAxis
                              domain={[2.5, 5.5]}
                              tickFormatter={(v) => `${v}L`}
                              tick={{ fill: axisColor, fontSize: 10 }}
                              axisLine={false}
                              tickLine={false}
                            />
                            <Tooltip
                              contentStyle={{
                                backgroundColor: tooltipBg,
                                border: `1px solid ${tooltipBorder}`,
                                borderRadius: "10px",
                                fontSize: "11px",
                                color: tooltipText,
                              }}
                              formatter={(value: number | string) => [`₹${value}L`, ""]}
                            />
                            <Line
                              type="monotone"
                              dataKey="sales"
                              name="Sales"
                              stroke={salesColor}
                              strokeWidth={2.4}
                              dot={{ r: 3, fill: salesColor }}
                              activeDot={{ r: 4.5 }}
                            />
                            <Line
                              type="monotone"
                              dataKey="expenses"
                              name="Expenses"
                              stroke={expenseColor}
                              strokeWidth={2.2}
                              dot={{ r: 2.8, fill: expenseColor }}
                              activeDot={{ r: 4.2 }}
                            />
                          </LineChart>
                        </ResponsiveContainer>
                      </div>
                    </div>

                    {/* Cash Flow Forecast BarChart */}
                    <div className="md:col-span-5 rounded-xl border border-blue-100 bg-white p-3 dark:border-cyan-400/25 dark:bg-[#061C3B]">
                      <div className="flex items-center justify-between gap-1 mb-2">
                        <div className="flex items-center gap-1.5">
                          <Sparkles className="h-3.5 w-3.5 text-[#0D6EFD] dark:text-[#00E5FF]" />
                          <span className="text-[11.5px] font-bold text-[#0B1C39] dark:text-white">
                            Cash Flow Forecast
                          </span>
                        </div>
                      </div>

                      <div className="h-[118px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart data={forecastData} margin={{ top: 18, right: 4, left: -28, bottom: 0 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
                            <XAxis
                              dataKey="month"
                              tick={{ fill: axisColor, fontSize: 10 }}
                              axisLine={false}
                              tickLine={false}
                            />
                            <YAxis
                              domain={[0, 1.4]}
                              tickFormatter={(v) => `${v}L`}
                              tick={{ fill: axisColor, fontSize: 9.5 }}
                              axisLine={false}
                              tickLine={false}
                            />
                            <Tooltip
                              cursor={{ fill: isDark ? "rgba(0,229,255,0.08)" : "rgba(13,110,253,0.06)" }}
                              contentStyle={{
                                backgroundColor: tooltipBg,
                                border: `1px solid ${tooltipBorder}`,
                                borderRadius: "10px",
                                fontSize: "11px",
                                color: tooltipText,
                              }}
                              formatter={(value: number | string) => [`₹${value}L`, "Forecast"]}
                            />
                            <Bar dataKey="value" radius={[5, 5, 0, 0]} maxBarSize={28}>
                              {forecastData.map((entry) => (
                                <Cell
                                  key={entry.month}
                                  fill={
                                    entry.projected
                                      ? isDark
                                        ? "#14B8A6"
                                        : "#10B981"
                                      : isDark
                                      ? "rgba(0, 229, 255, 0.35)"
                                      : "rgba(13, 110, 253, 0.28)"
                                  }
                                  stroke={
                                    entry.projected
                                      ? isDark
                                        ? "#2DD4BF"
                                        : "#059669"
                                      : isDark
                                      ? "#00E5FF"
                                      : "#0D6EFD"
                                  }
                                  strokeWidth={entry.projected ? 0 : 1.5}
                                  strokeDasharray={entry.projected ? undefined : "3 2"}
                                />
                              ))}
                              <LabelList
                                dataKey="label"
                                position="top"
                                style={{
                                  fill: isDark ? "#E2E8F0" : "#0B1C39",
                                  fontSize: "9.5px",
                                  fontWeight: 700,
                                }}
                              />
                            </Bar>
                          </BarChart>
                        </ResponsiveContainer>
                      </div>

                      <div className="mt-1.5 flex items-center justify-center gap-3 text-[9.5px] text-[#4A607D] dark:text-slate-300">
                        <span className="inline-flex items-center gap-1">
                          <span className="h-2 w-2 rounded-sm bg-emerald-500 dark:bg-teal-400" />
                          Projected Inflow
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <span className="h-2 w-2 rounded-sm border border-dashed border-[#0D6EFD] bg-blue-100 dark:border-[#00E5FF] dark:bg-cyan-500/25" />
                          Forecast (AI)
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Bottom 3 Dashboard Cards */}
                  <div className="mt-3 grid grid-cols-1 md:grid-cols-12 gap-2.5">
                    {/* AI Insights */}
                    <div className="md:col-span-4 rounded-xl border border-blue-100 bg-white p-2.5 dark:border-cyan-400/25 dark:bg-[#061C3B]">
                      <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#0B1C39] dark:text-white">
                        <Lightbulb className="h-3.5 w-3.5 text-[#0D6EFD] dark:text-[#00E5FF]" />
                        AI Insights
                      </div>
                      <div className="mt-2 rounded-lg border border-amber-200/80 bg-amber-50/70 p-2 flex items-start gap-2 dark:border-amber-400/35 dark:bg-amber-500/10">
                        <AlertTriangle className="h-4 w-4 shrink-0 text-amber-500 mt-0.5" />
                        <div className="text-[10px] leading-snug">
                          <p className="font-bold text-[#0B1C39] dark:text-amber-200">
                            Profit margin is reducing
                          </p>
                          <p className="mt-0.5 text-[#4A607D] dark:text-slate-300">
                            Expenses increased by 8.4%, mainly due to inventory and utilities.
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Top Recommendations */}
                    <div className="md:col-span-4 rounded-xl border border-blue-100 bg-white p-2.5 dark:border-cyan-400/25 dark:bg-[#061C3B]">
                      <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#0B1C39] dark:text-white">
                        <Sparkles className="h-3.5 w-3.5 text-[#0D6EFD] dark:text-[#00E5FF]" />
                        Top Recommendations
                      </div>
                      <ul className="mt-2 space-y-1.5 text-[10px] leading-tight text-[#354E6E] dark:text-slate-200">
                        {[
                          "Reduce slow-moving inventory by 20%.",
                          "Negotiate better supplier rates.",
                          "Control utility expenses (₹8,000/month).",
                        ].map((rec) => (
                          <li key={rec} className="flex items-start gap-1.5">
                            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-500 dark:text-[#00E5FF] mt-0.5" />
                            <span>{rec}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Business Health Score */}
                    <div className="md:col-span-4 rounded-xl border border-blue-100 bg-white p-2.5 dark:border-cyan-400/25 dark:bg-[#061C3B]">
                      <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#0B1C39] dark:text-white">
                        <ShieldAlert className="h-3.5 w-3.5 text-[#0D6EFD] dark:text-[#00E5FF]" />
                        Business Health Score
                      </div>
                      <div className="mt-2 flex items-center gap-3">
                        <div className="relative h-[62px] w-[62px] shrink-0">
                          <svg viewBox="0 0 64 64" className="h-full w-full -rotate-90" aria-hidden="true">
                            <circle
                              cx="32"
                              cy="32"
                              r={radius}
                              fill="none"
                              stroke={isDark ? "rgba(0,229,255,0.16)" : "#E2EEFF"}
                              strokeWidth="6"
                            />
                            <circle
                              cx="32"
                              cy="32"
                              r={radius}
                              fill="none"
                              stroke={isDark ? "#00E5FF" : "#10B981"}
                              strokeWidth="6"
                              strokeLinecap="round"
                              strokeDasharray={circumference}
                              strokeDashoffset={scoreOffset}
                            />
                          </svg>
                          <div className="absolute inset-0 flex flex-col items-center justify-center leading-none">
                            <span className="text-[13px] font-extrabold text-[#0B1C39] dark:text-white">
                              78%
                            </span>
                            <span className="text-[8.5px] font-semibold text-emerald-600 dark:text-[#00E5FF]">
                              Good
                            </span>
                          </div>
                        </div>

                        <ul className="space-y-1 text-[9.5px] font-medium text-[#425A78] dark:text-slate-300">
                          {healthMetrics.map((m) => (
                            <li key={m.label} className="flex items-center gap-1.5">
                              <span
                                className={`h-2 w-2 rounded-full ${
                                  m.ok
                                    ? "bg-emerald-500 dark:bg-[#2DD4BF]"
                                    : "bg-amber-400 dark:bg-amber-300"
                                }`}
                              />
                              <span>{m.label}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
