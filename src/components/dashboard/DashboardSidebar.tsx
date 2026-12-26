"use client";

import React from "react";
import Link from "next/link";
import {
  Activity,
  BarChart3,
  Bell,
  Database,
  FileText,
  Home,
  Layers,
  Settings,
  ShieldCheck,
  Sparkles,
  Store,
  TrendingUp,
  X,
} from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { NavSectionId } from "@/data/dashboardData";

interface DashboardSidebarProps {
  activeSection: NavSectionId;
  onSelectSection: (section: NavSectionId) => void;
  unreadCount: number;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

interface NavGroup {
  heading?: string;
  items: {
    id: NavSectionId;
    label: string;
    icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
    badge?: boolean;
  }[];
}

const navGroups: NavGroup[] = [
  {
    items: [{ id: "dashboard", label: "Dashboard", icon: Home }],
  },
  {
    heading: "Business Management",
    items: [
      { id: "business-profile", label: "Business Profile", icon: Store },
      { id: "financial-data", label: "Financial Data", icon: Database },
    ],
  },
  {
    heading: "Financial Analytics",
    items: [
      { id: "sales-expenses", label: "Sales & Expenses", icon: BarChart3 },
      { id: "cash-flow-forecast", label: "Cash Flow Forecast", icon: TrendingUp },
    ],
  },
  {
    heading: "AI Intelligence",
    items: [
      { id: "risk-prediction", label: "Risk Prediction", icon: ShieldCheck },
      { id: "anomaly-detection", label: "Anomaly Detection", icon: Activity },
      { id: "business-simulator", label: "Business Simulator", icon: Layers },
      { id: "ai-recommendations", label: "AI Recommendations", icon: Sparkles },
    ],
  },
  {
    heading: "Reports & System",
    items: [
      { id: "financial-reports", label: "Financial Reports", icon: FileText },
      { id: "notifications", label: "Notifications", icon: Bell, badge: true },
      { id: "settings", label: "Settings", icon: Settings },
    ],
  },
];

export function DashboardSidebar({
  activeSection,
  onSelectSection,
  unreadCount,
  mobileOpen,
  onCloseMobile,
}: DashboardSidebarProps) {
  const sidebarContent = (
    <div className="relative flex h-full flex-col overflow-hidden bg-[var(--sidebar-background)] border-r border-[var(--border-color)] theme-surface">
      {/* Top Brand Logo */}
      <div className="flex h-[74px] shrink-0 items-center justify-between px-5 border-b border-[var(--divider-color)]/60">
        <Link
          href="/"
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-color)] rounded-lg"
          title="Back to CashFlow Rescue AI Home"
        >
          <BrandLogo />
        </Link>
        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Close sidebar"
          className="inline-flex lg:hidden h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-color)] text-[var(--text-primary)] hover:bg-[var(--hover-surface)] cursor-pointer"
        >
          <X className="h-4.5 w-4.5" />
        </button>
      </div>

      {/* Navigation List */}
      <nav
        aria-label="Dashboard navigation"
        className="relative z-10 flex-1 overflow-y-auto px-3.5 py-3 dash-scroll"
      >
        {navGroups.map((group, gIdx) => (
          <div key={gIdx} className={gIdx > 0 ? "mt-5" : ""}>
            {group.heading && (
              <p className="mb-1.5 px-3 text-[11px] font-bold uppercase tracking-wider text-[var(--primary-color)]">
                {group.heading}
              </p>
            )}
            <ul className="space-y-1">
              {group.items.map((item) => {
                const Icon = item.icon;
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => {
                        onSelectSection(item.id);
                        onCloseMobile();
                      }}
                      className={`group flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-[13.5px] font-semibold transition-all duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-color)] ${
                        isActive
                          ? "bg-[var(--primary-color)] text-white dark:text-[#071426] shadow-[0_6px_16px_-6px_var(--shadow-color)]"
                          : "text-[var(--text-primary)] hover:bg-[var(--hover-surface)] hover:text-[var(--primary-color)]"
                      }`}
                    >
                      <span className="flex items-center gap-3 min-w-0">
                        <Icon
                          className={`h-[18px] w-[18px] shrink-0 transition-colors ${
                            isActive
                              ? "text-white dark:text-[#071426]"
                              : "text-[var(--text-secondary)] group-hover:text-[var(--primary-color)]"
                          }`}
                          strokeWidth={2}
                        />
                        <span className="truncate">{item.label}</span>
                      </span>

                      {item.badge && unreadCount > 0 && (
                        <span
                          className={`ml-2 inline-flex h-5 min-w-5 items-center justify-center rounded-md px-1.5 text-[11px] font-bold ${
                            isActive
                              ? "bg-white text-[var(--primary-color)] dark:bg-[#071426] dark:text-[var(--primary-color)]"
                              : "bg-[var(--primary-color)] text-white dark:text-[#071426]"
                          }`}
                        >
                          {unreadCount}
                        </span>
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      {/* Subtle Bottom Wave Accent */}
      <svg
        aria-hidden="true"
        className="pointer-events-none h-14 w-full shrink-0 opacity-60 dark:opacity-35"
        viewBox="0 0 260 56"
        preserveAspectRatio="none"
      >
        <path
          d="M0 24 C 65 8, 125 46, 200 28 C 228 20, 246 30, 260 26 L 260 56 L 0 56 Z"
          style={{ fill: "var(--secondary-color)" }}
          opacity="0.16"
        />
        <path
          d="M0 36 C 70 20, 130 54, 210 38 C 232 34, 248 40, 260 38 L 260 56 L 0 56 Z"
          style={{ fill: "var(--primary-color)" }}
          opacity="0.2"
        />
      </svg>
    </div>
  );

  return (
    <>
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden lg:block fixed inset-y-0 left-0 z-40 w-[252px]">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer Overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#071426]/60 backdrop-blur-xs"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative z-10 h-full w-[264px] max-w-[85vw] shadow-2xl">
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
}
