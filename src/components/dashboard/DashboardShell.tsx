"use client";

import React, { useMemo, useState } from "react";
import {
  BUSINESS_DATASETS,
  INITIAL_NOTIFICATIONS,
  NavSectionId,
  NotificationItem,
  TimeframeKey,
} from "@/data/dashboardData";
import { DashboardSidebar } from "./DashboardSidebar";
import { DashboardHeader } from "./DashboardHeader";
import { WelcomeBanner } from "./WelcomeBanner";
import { KpiCards } from "./KpiCards";
import { ChartsSection } from "./ChartsSection";
import { BottomInsightsRow } from "./BottomInsightsRow";
import { InsightDetailModal } from "./InsightDetailModal";
import { SecondaryViews } from "./SecondaryViews";

export function DashboardShell() {
  const [activeSection, setActiveSection] = useState<NavSectionId>("dashboard");
  const [selectedBizId, setSelectedBizId] = useState(BUSINESS_DATASETS[0].id);
  const [timeframe, setTimeframe] = useState<TimeframeKey>("6m");
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [insightModalOpen, setInsightModalOpen] = useState(false);
  const [completedRecIds, setCompletedRecIds] = useState<string[]>([]);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);

  const selectedBusiness = useMemo(
    () => BUSINESS_DATASETS.find((b) => b.id === selectedBizId) ?? BUSINESS_DATASETS[0],
    [selectedBizId]
  );

  const unreadCount = useMemo(
    () => notifications.filter((n) => !n.read).length,
    [notifications]
  );

  const handleToggleRecommendation = (recId: string) => {
    setCompletedRecIds((prev) =>
      prev.includes(recId) ? prev.filter((id) => id !== recId) : [...prev, recId]
    );
  };

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  return (
    <div className="min-h-screen bg-[#F4F8FF] dark:bg-[#071426] text-[#101B46] dark:text-white theme-surface">
      {/* Fixed Left Sidebar */}
      <DashboardSidebar
        activeSection={activeSection}
        onSelectSection={setActiveSection}
        unreadCount={unreadCount}
        mobileOpen={mobileSidebarOpen}
        onCloseMobile={() => setMobileSidebarOpen(false)}
      />

      {/* Main Content Area */}
      <div className="lg:pl-[252px] flex min-h-screen flex-col">
        <DashboardHeader
          activeSection={activeSection}
          businesses={BUSINESS_DATASETS}
          selectedBusiness={selectedBusiness}
          onSelectBusiness={setSelectedBizId}
          notifications={notifications}
          onMarkAllRead={handleMarkAllRead}
          onOpenNotificationsPage={() => setActiveSection("notifications")}
          onOpenMobileSidebar={() => setMobileSidebarOpen(true)}
        />

        <main className="flex-1 px-4 py-5 sm:px-6 lg:px-7 space-y-5 max-w-[1440px] w-full mx-auto">
          {activeSection === "dashboard" ? (
            <>
              <WelcomeBanner />

              <KpiCards
                business={selectedBusiness}
                onCardClick={(card) => {
                  if (card === "risk") {
                    setActiveSection("risk-prediction");
                  } else {
                    setActiveSection("sales-expenses");
                  }
                }}
              />

              <ChartsSection
                business={selectedBusiness}
                timeframe={timeframe}
                onTimeframeChange={setTimeframe}
              />

              <BottomInsightsRow
                business={selectedBusiness}
                completedRecIds={completedRecIds}
                onToggleRecommendation={handleToggleRecommendation}
                onOpenInsightDetail={() => setInsightModalOpen(true)}
              />
            </>
          ) : (
            <SecondaryViews
              section={activeSection}
              business={selectedBusiness}
              timeframe={timeframe}
              onTimeframeChange={setTimeframe}
              completedRecIds={completedRecIds}
              onToggleRecommendation={handleToggleRecommendation}
              notifications={notifications}
              onMarkAllRead={handleMarkAllRead}
              onBackToOverview={() => setActiveSection("dashboard")}
            />
          )}
        </main>
      </div>

      {/* Detailed AI Insight Modal */}
      <InsightDetailModal
        open={insightModalOpen}
        insight={selectedBusiness.insight}
        businessName={selectedBusiness.name}
        onClose={() => setInsightModalOpen(false)}
        onApplyPlan={() => setActiveSection("ai-recommendations")}
      />
    </div>
  );
}
