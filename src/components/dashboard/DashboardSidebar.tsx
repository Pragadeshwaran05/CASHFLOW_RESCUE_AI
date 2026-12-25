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
    <div className="relative flex h-full flex-col overflow-hidden bg-white dark:bg-[#0A1B33] border-r border-[#DCE7FA] dark:border-[#1B3A63] theme-surface">
      {/* Top Brand Logo */}
      <div className="flex h-[74px] shrink-0 items-center justify-between px-5 border-b border-transparent">
        <Link
          href="/"
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1264E8] dark:focus-visible:ring-[#00D9FF] rounded-lg"
          title="Back to CashFlow Rescue AI Home"
        >
          <BrandLogo />
        </Link>
        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Close sidebar"
          className="inline-flex lg:hidden h-8 w-8 items-center justify-center rounded-lg border border-blue-100 text-[#101B46] dark:border-blue-800 dark:text-slate-200 cursor-pointer"
        >
          <X className="h-4.5 w-4.5" />
        </button>
      </div>

      {/* Navigation List */}
      <nav
        aria-label="Dashboard navigation"
        className="relative z-10 flex-1 overflow-y-auto px-3.5 py-2 dash-scroll"
      >
        {navGroups.map((group, gIdx) => (
          <div key={gIdx} className={gIdx > 0 ? "mt-4" : ""}>
            {group.heading && (
              <p className="mb-1.5 px-3 text-[11.5px] font-bold tracking-wide text-[#1264E8] dark:text-[#38BDF8]">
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
                      className={`group flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-[13.5px] font-semibold transition-all duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1264E8] dark:focus-visible:ring-[#00D9FF] ${
                        isActive
                          ? "bg-gradient-to-r from-[#1264E8] to-[#2094F3] text-white shadow-[0_8px_18px_-6px_rgba(18,100,232,0.55)] dark:from-[#0EA5E9] dark:to-[#00D9FF] dark:text-[#041428] dark:shadow-[0_0_20px_rgba(0,217,255,0.35)]"
                          : "text-[#1E2E52] hover:bg-[#EFF5FF] hover:text-[#1264E8] dark:text-[#CBD9EC] dark:hover:bg-[#122B4B] dark:hover:text-[#00D9FF]"
                      }`}
                    >
                      <span className="flex items-center gap-3 min-w-0">
                        <Icon
                          className={`h-[18px] w-[18px] shrink-0 transition-colors ${
                            isActive
                              ? "text-white dark:text-[#041428]"
                              : "text-[#354E7A] group-hover:text-[#1264E8] dark:text-[#94B3D8] dark:group-hover:text-[#00D9FF]"
                          }`}
                          strokeWidth={2}
                        />
                        <span className="truncate">{item.label}</span>
                      </span>

                      {item.badge && unreadCount > 0 && (
                        <span
                          className={`ml-2 inline-flex h-5 min-w-5 items-center justify-center rounded-md px-1.5 text-[11px] font-bold ${
                            isActive
                              ? "bg-white text-[#1264E8] dark:bg-[#041428] dark:text-[#00D9FF]"
                              : "bg-[#1264E8] text-white dark:bg-[#00D9FF] dark:text-[#041428]"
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

      {/* Bottom Decorative Wave Accent */}
      <svg
        aria-hidden="true"
        className="pointer-events-none h-20 w-full shrink-0"
        viewBox="0 0 260 80"
        preserveAspectRatio="none"
      >
        <path
          d="M0 32 C 65 10, 125 68, 200 40 C 228 30, 246 42, 260 36 L 260 80 L 0 80 Z"
          fill="#20C4E8"
          opacity="0.18"
        />
        <path
          d="M0 48 C 70 28, 130 78, 210 56 C 232 50, 248 56, 260 54 L 260 80 L 0 80 Z"
          fill="#1264E8"
          opacity="0.28"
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
