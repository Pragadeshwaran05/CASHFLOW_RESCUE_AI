"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Bell,
  Check,
  ChevronDown,
  LayoutDashboard,
  Menu,
  Moon,
  Store,
  Sun,
} from "lucide-react";
import {
  BusinessDataset,
  NotificationItem,
  NavSectionId,
} from "@/data/dashboardData";
import { useTheme } from "@/components/ThemeProvider";

interface DashboardHeaderProps {
  activeSection: NavSectionId;
  businesses: BusinessDataset[];
  selectedBusiness: BusinessDataset;
  onSelectBusiness: (id: string) => void;
  notifications: NotificationItem[];
  onMarkAllRead: () => void;
  onOpenNotificationsPage: () => void;
  onOpenMobileSidebar: () => void;
}

const sectionMeta: Record<NavSectionId, { title: string; subtitle: string }> = {
  dashboard: {
    title: "Dashboard",
    subtitle: "Real-time financial health and AI insights for your business",
  },
  "business-profile": {
    title: "Business Profile",
    subtitle: "Manage business details, registration, and linked financial accounts",
  },
  "financial-data": {
    title: "Financial Data",
    subtitle: "Review monthly ledgers, imports, and verified balance records",
  },
  "sales-expenses": {
    title: "Sales & Expenses",
    subtitle: "Track revenue drivers and operational expenditure trends",
  },
  "cash-flow-forecast": {
    title: "Cash Flow Forecast",
    subtitle: "AI-projected inflows, outflows, and liquidity runway",
  },
  "risk-prediction": {
    title: "Risk Prediction",
    subtitle: "Continuous credit, liquidity, and margin risk scoring",
  },
  "anomaly-detection": {
    title: "Anomaly Detection",
    subtitle: "Unusual transactions and spending spikes flagged by AI",
  },
  "business-simulator": {
    title: "Business Simulator",
    subtitle: "Model what-if scenarios for revenue growth and cost optimization",
  },
  "ai-recommendations": {
    title: "AI Recommendations",
    subtitle: "Actionable steps ranked by estimated cash flow impact",
  },
  "financial-reports": {
    title: "Financial Reports",
    subtitle: "Generate and export audit-ready financial summaries",
  },
  notifications: {
    title: "Notifications",
    subtitle: "Alerts, forecast revisions, and system activity updates",
  },
  settings: {
    title: "Settings",
    subtitle: "Configure preferences, alert thresholds, and theme appearance",
  },
};

export function DashboardHeader({
  activeSection,
  businesses,
  selectedBusiness,
  onSelectBusiness,
  notifications,
  onMarkAllRead,
  onOpenNotificationsPage,
  onOpenMobileSidebar,
}: DashboardHeaderProps) {
  const { theme, toggleTheme, mounted } = useTheme();
  const isDark = mounted && theme === "dark";

  const [bizOpen, setBizOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  const bizRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter((n) => !n.read).length;
  const meta = sectionMeta[activeSection];

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (bizRef.current && !bizRef.current.contains(e.target as Node)) {
        setBizOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotifOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setBizOpen(false);
        setNotifOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, []);

  return (
    <header className="sticky top-0 z-30 border-b border-[#DCE7FA] bg-white/92 backdrop-blur-md dark:border-[#1B3A63] dark:bg-[#0A1B33]/92 theme-surface">
      <div className="flex h-[74px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-7">
        {/* Left: Hamburger + Title + Subtitle */}
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onOpenMobileSidebar}
            aria-label="Open navigation menu"
            className="inline-flex lg:hidden h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#DCE7FA] bg-[#F4F8FF] text-[#101B46] dark:border-[#1D406D] dark:bg-[#102640] dark:text-white cursor-pointer"
          >
            <Menu className="h-5 w-5" />
          </button>

          <div className="hidden sm:flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF2FF] text-[#1264E8] dark:bg-[#102640] dark:text-[#00D9FF] border border-[#D4E4FC] dark:border-[#1F4A7D]">
            <LayoutDashboard className="h-5 w-5" strokeWidth={2.1} />
          </div>

          <div className="min-w-0">
            <h1 className="truncate text-[18px] sm:text-[21px] font-extrabold tracking-tight text-[#101B46] dark:text-white leading-tight">
              {meta.title}
            </h1>
            <p className="hidden md:block truncate text-[12.5px] text-[#566A8F] dark:text-[#9BB5D6]">
              {meta.subtitle}
            </p>
          </div>
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* Business Selector Dropdown */}
          <div ref={bizRef} className="relative">
            <button
              type="button"
              onClick={() => {
                setBizOpen((prev) => !prev);
                setNotifOpen(false);
              }}
              aria-haspopup="listbox"
              aria-expanded={bizOpen}
              className="inline-flex items-center gap-2 rounded-xl border border-[#D4E3FA] bg-[#F4F8FF] px-3 py-2 text-[13px] font-semibold text-[#101B46] hover:border-[#1264E8] dark:border-[#224A7A] dark:bg-[#102640] dark:text-white dark:hover:border-[#00D9FF] transition-colors cursor-pointer max-w-[180px] sm:max-w-[240px]"
            >
              <Store className="h-4 w-4 shrink-0 text-[#1264E8] dark:text-[#00D9FF]" />
              <span className="truncate">{selectedBusiness.name}</span>
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-[#566A8F] dark:text-[#9BB5D6] transition-transform ${
                  bizOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {bizOpen && (
              <div
                role="listbox"
                aria-label="Select business"
                className="absolute right-0 mt-2 w-72 rounded-2xl border border-[#D4E3FA] bg-white p-2 shadow-[0_18px_42px_-12px_rgba(16,27,70,0.22)] dark:border-[#224A7A] dark:bg-[#0E223D] dark:shadow-[0_18px_42px_-12px_rgba(0,0,0,0.65)] z-40"
              >
                <p className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#566A8F] dark:text-[#8FB0D8]">
                  Switch Business
                </p>
                {businesses.map((biz) => {
                  const active = biz.id === selectedBusiness.id;
                  return (
                    <button
                      key={biz.id}
                      type="button"
                      role="option"
                      aria-selected={active}
                      onClick={() => {
                        onSelectBusiness(biz.id);
                        setBizOpen(false);
                      }}
                      className={`flex w-full items-start justify-between gap-2 rounded-xl px-3 py-2.5 text-left transition-colors cursor-pointer ${
                        active
                          ? "bg-[#EBF3FF] text-[#1264E8] dark:bg-[#16365E] dark:text-[#00D9FF]"
                          : "text-[#101B46] hover:bg-[#F4F8FF] dark:text-slate-100 dark:hover:bg-[#132E50]"
                      }`}
                    >
                      <div className="min-w-0">
                        <p className="truncate text-[13px] font-bold">{biz.name}</p>
                        <p className="truncate text-[11.5px] text-[#566A8F] dark:text-[#9BB5D6]">
                          {biz.industry} • {biz.location}
                        </p>
                      </div>
                      {active && <Check className="h-4 w-4 shrink-0 mt-0.5" />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            role="switch"
            aria-checked={isDark}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            title={isDark ? "Switch to light mode" : "Switch to dark mode"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#D4E3FA] bg-[#F4F8FF] text-[#1264E8] hover:border-[#1264E8] dark:border-[#224A7A] dark:bg-[#102640] dark:text-[#00D9FF] dark:hover:border-[#00D9FF] transition-colors cursor-pointer"
          >
            {isDark ? <Sun className="h-[18px] w-[18px]" /> : <Moon className="h-[18px] w-[18px]" />}
          </button>

          {/* Notification Bell Popover */}
          <div ref={notifRef} className="relative">
            <button
              type="button"
              onClick={() => {
                setNotifOpen((prev) => !prev);
                setBizOpen(false);
              }}
              aria-label="Open notifications"
              aria-expanded={notifOpen}
              className="relative inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#D4E3FA] bg-[#F4F8FF] text-[#101B46] hover:border-[#1264E8] dark:border-[#224A7A] dark:bg-[#102640] dark:text-slate-100 dark:hover:border-[#00D9FF] transition-colors cursor-pointer"
            >
              <Bell className="h-[18px] w-[18px]" />
              {unreadCount > 0 && (
                <span className="absolute right-1.5 top-1.5 flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-[#1264E8] dark:bg-[#00D9FF] opacity-75 animate-ping" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#1264E8] dark:bg-[#00D9FF]" />
                </span>
              )}
            </button>

            {notifOpen && (
              <div className="absolute right-0 mt-2 w-80 max-w-[90vw] rounded-2xl border border-[#D4E3FA] bg-white p-3 shadow-[0_18px_42px_-12px_rgba(16,27,70,0.24)] dark:border-[#224A7A] dark:bg-[#0E223D] dark:shadow-[0_18px_42px_-12px_rgba(0,0,0,0.7)] z-40">
                <div className="flex items-center justify-between pb-2 border-b border-[#E5EEFB] dark:border-[#1D3E68]">
                  <span className="text-[13px] font-bold text-[#101B46] dark:text-white">
                    Notifications ({unreadCount})
                  </span>
                  {unreadCount > 0 && (
                    <button
                      type="button"
                      onClick={onMarkAllRead}
                      className="text-[11.5px] font-semibold text-[#1264E8] hover:underline dark:text-[#00D9FF] cursor-pointer"
                    >
                      Mark all read
                    </button>
                  )}
                </div>

                <ul className="mt-2 max-h-64 overflow-y-auto space-y-2 dash-scroll">
                  {notifications.map((n) => (
                    <li
                      key={n.id}
                      className={`rounded-xl p-2.5 text-left transition-colors ${
                        n.read
                          ? "bg-slate-50/70 dark:bg-[#102640]/50"
                          : "bg-[#EFF5FF] dark:bg-[#143257] border border-[#D4E4FC] dark:border-[#00D9FF]/30"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-[12.5px] font-bold text-[#101B46] dark:text-white">
                          {n.title}
                        </p>
                        <span className="text-[10.5px] text-[#647B99] dark:text-[#8FB0D8] shrink-0">
                          {n.time}
                        </span>
                      </div>
                      <p className="mt-1 text-[11.5px] leading-snug text-[#4B6186] dark:text-[#BCD0E8]">
                        {n.description}
                      </p>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => {
                    setNotifOpen(false);
                    onOpenNotificationsPage();
                  }}
                  className="mt-2.5 w-full rounded-xl bg-[#F4F8FF] py-2 text-[12px] font-bold text-[#1264E8] hover:bg-[#E6F0FF] dark:bg-[#102640] dark:text-[#00D9FF] dark:hover:bg-[#16365E] transition-colors cursor-pointer"
                >
                  View all notifications
                </button>
              </div>
            )}
          </div>

          {/* Circular User Profile Avatar (No Personal Name) */}
          <span
            title="Account Profile"
            aria-label="User profile"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#1264E8] to-[#20C4E8] text-[14px] font-extrabold text-white shadow-[0_6px_16px_-4px_rgba(18,100,232,0.45)] dark:from-[#1685FF] dark:to-[#00D9FF] dark:text-[#041428]"
          >
            U
          </span>
        </div>
      </div>
    </header>
  );
}
