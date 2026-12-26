"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Bell,
  Check,
  ChevronDown,
  LayoutDashboard,
  Menu,
  Moon,
  ShieldCheck,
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
    subtitle: "AI-powered risk analysis to identify, predict and prevent financial risks",
  },
  "anomaly-detection": {
    title: "Anomaly Detection",
    subtitle: "Detect unusual patterns and identify suspicious financial activities in real-time.",
  },
  "business-simulator": {
    title: "Business Simulator",
    subtitle: "Test business decisions, analyze outcomes and find the best strategy for your business.",
  },
  "ai-recommendations": {
    title: "AI Recommendations",
    subtitle: "Personalized, data-driven financial actions to improve your business health.",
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
    <header className="sticky top-0 z-30 border-b border-[var(--border-color)] bg-[var(--header-background)]/95 backdrop-blur-md theme-surface">
      <div className="flex h-[74px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-7">
        {/* Left: Hamburger + Title + Subtitle */}
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onOpenMobileSidebar}
            aria-label="Open navigation menu"
            className="inline-flex lg:hidden h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--input-border)] bg-[var(--input-background)] text-[var(--text-primary)] hover:border-[var(--primary-color)] cursor-pointer"
          >
            <Menu className="h-5 w-5" />
          </button>

          <div className="hidden sm:flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-color)] bg-[var(--active-surface)] text-[var(--primary-color)]">
            {activeSection === "business-profile" || activeSection === "financial-data" ? (
              <Store className="h-5 w-5" strokeWidth={2.1} />
            ) : activeSection === "risk-prediction" || activeSection === "anomaly-detection" ? (
              <ShieldCheck className="h-5 w-5" strokeWidth={2.1} />
            ) : (
              <LayoutDashboard className="h-5 w-5" strokeWidth={2.1} />
            )}
          </div>

          <div className="min-w-0">
            <h1 className="truncate text-[18px] sm:text-[20px] font-extrabold tracking-tight text-[var(--text-primary)] leading-tight">
              {meta.title}
            </h1>
            <p className="hidden md:block truncate text-[12.5px] text-[var(--text-secondary)]">
              {activeSection === "business-profile"
                ? "Business Management > Business Profile"
                : activeSection === "financial-data"
                ? "Business Management > Financial Data"
                : meta.subtitle}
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
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--input-border)] bg-[var(--input-background)] px-3 py-2 text-[13px] font-semibold text-[var(--text-primary)] hover:border-[var(--primary-color)] transition-colors cursor-pointer max-w-[180px] sm:max-w-[240px]"
            >
              <Store className="h-4 w-4 shrink-0 text-[var(--primary-color)]" />
              <span className="truncate">{selectedBusiness.name}</span>
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-[var(--text-secondary)] transition-transform ${
                  bizOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {bizOpen && (
              <div
                role="listbox"
                aria-label="Select business"
                className="absolute right-0 mt-2 w-72 rounded-2xl border border-[var(--border-color)] bg-[var(--card-background)] p-2 shadow-[0_18px_42px_-12px_var(--shadow-color)] z-40"
              >
                <p className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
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
                          ? "bg-[var(--active-surface)] text-[var(--primary-color)]"
                          : "text-[var(--text-primary)] hover:bg-[var(--hover-surface)]"
                      }`}
                    >
                      <div className="min-w-0">
                        <p className="truncate text-[13px] font-bold">{biz.name}</p>
                        <p className="truncate text-[11.5px] text-[var(--text-secondary)]">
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
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--input-border)] bg-[var(--input-background)] text-[var(--primary-color)] hover:border-[var(--primary-color)] transition-colors cursor-pointer"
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
              className="relative inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--input-border)] bg-[var(--input-background)] text-[var(--text-primary)] hover:border-[var(--primary-color)] transition-colors cursor-pointer"
            >
              <Bell className="h-[18px] w-[18px]" />
              {unreadCount > 0 && (
                <span className="absolute right-1.5 top-1.5 flex h-2.5 w-2.5">
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[var(--primary-color)]" />
                </span>
              )}
            </button>

            {notifOpen && (
              <div className="absolute right-0 mt-2 w-80 max-w-[90vw] rounded-2xl border border-[var(--border-color)] bg-[var(--card-background)] p-3 shadow-[0_18px_42px_-12px_var(--shadow-color)] z-40">
                <div className="flex items-center justify-between pb-2 border-b border-[var(--divider-color)]">
                  <span className="text-[13px] font-bold text-[var(--text-primary)]">
                    Notifications ({unreadCount})
                  </span>
                  {unreadCount > 0 && (
                    <button
                      type="button"
                      onClick={onMarkAllRead}
                      className="text-[11.5px] font-semibold text-[var(--primary-color)] hover:underline cursor-pointer"
                    >
                      Mark all read
                    </button>
                  )}
                </div>

                <ul className="mt-2 max-h-64 overflow-y-auto space-y-2 dash-scroll">
                  {notifications.map((n) => (
                    <li
                      key={n.id}
                      className={`rounded-xl p-2.5 text-left transition-colors border ${
                        n.read
                          ? "bg-[var(--form-background)] border-transparent"
                          : "bg-[var(--active-surface)] border-[var(--input-border)]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-[12.5px] font-bold text-[var(--text-primary)]">
                          {n.title}
                        </p>
                        <span className="text-[10.5px] text-[var(--text-secondary)] shrink-0">
                          {n.time}
                        </span>
                      </div>
                      <p className="mt-1 text-[11.5px] leading-snug text-[var(--text-secondary)]">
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
                  className="mt-2.5 w-full rounded-xl bg-[var(--active-surface)] py-2 text-[12px] font-bold text-[var(--primary-color)] hover:brightness-95 dark:hover:brightness-110 transition-all cursor-pointer"
                >
                  View all notifications
                </button>
              </div>
            )}
          </div>

          {/* Circular User Profile Avatar */}
          <span
            title="Account Profile"
            aria-label="User profile"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[var(--primary-color)] to-[var(--secondary-color)] text-[14px] font-extrabold text-white dark:text-[#071426] shadow-sm"
          >
            U
          </span>
        </div>
      </div>
    </header>
  );
}
