"use client";

import React, { useId } from "react";
import {
  AlertTriangle,
  Brain,
  CheckCircle2,
  ChevronRight,
  HeartPulse,
  Lightbulb,
} from "lucide-react";
import { BusinessDataset } from "@/data/dashboardData";

interface BottomInsightsRowProps {
  business: BusinessDataset;
  completedRecIds: string[];
  onToggleRecommendation: (recId: string) => void;
  onOpenInsightDetail: () => void;
}

export function BottomInsightsRow({
  business,
  completedRecIds,
  onToggleRecommendation,
  onOpenInsightDetail,
}: BottomInsightsRowProps) {
  const gaugeGrad = useId();

  // Dynamically calculate Business Health Score from base + completed actions
  const bonus = business.recommendations
    .filter((rec) => completedRecIds.includes(rec.id))
    .reduce((sum, rec) => sum + rec.healthBoost, 0);
  const healthScore = Math.min(99, business.baseHealthScore + bonus);

  const healthLabel =
    healthScore >= 85
      ? "Excellent"
      : healthScore >= 70
      ? "Good"
      : healthScore >= 55
      ? "Fair"
      : "Needs Care";

  const radius = 46;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - healthScore / 100);

  return (
    <section
      aria-label="AI Insights, Recommendations, and Business Health"
      className="grid grid-cols-1 lg:grid-cols-12 gap-4"
    >
      {/* A. AI Insights */}
      <div className="lg:col-span-4 rounded-2xl border border-[#D4E3FA] bg-white p-5 shadow-[0_10px_28px_-14px_rgba(16,27,70,0.14)] dark:border-[#1E3F6B] dark:bg-[#102640] dark:shadow-[0_12px_30px_-14px_rgba(0,0,0,0.55)] theme-surface flex flex-col">
        <div className="flex items-center gap-2.5 mb-4">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#EAF2FF] text-[#1264E8] dark:bg-[#16365E] dark:text-[#00D9FF]">
            <Brain className="h-4.5 w-4.5" strokeWidth={2.2} />
          </span>
          <h3 className="text-[16px] font-bold text-[#101B46] dark:text-white">
            AI Insights
          </h3>
        </div>

        <button
          type="button"
          onClick={onOpenInsightDetail}
          className="group flex flex-1 items-center gap-3.5 rounded-xl border border-amber-200/90 bg-gradient-to-r from-amber-50/90 to-[#FFFBF2] p-4 text-left transition-all duration-200 hover:border-amber-400 hover:shadow-md dark:border-[#245084] dark:bg-[#0B1E36] dark:hover:border-[#00D9FF] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1264E8]"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-500 dark:bg-amber-500/18 dark:text-amber-400">
            <AlertTriangle className="h-5 w-5" strokeWidth={2.2} />
          </span>

          <div className="min-w-0 flex-1">
            <p className="text-[14.5px] font-bold text-[#101B46] dark:text-white">
              {business.insight.title}
            </p>
            <p className="mt-1 text-[12.5px] leading-snug text-[#4B6186] dark:text-[#B5CBE6]">
              {business.insight.summary}
            </p>
          </div>

          <ChevronRight className="h-5 w-5 shrink-0 text-[#5A7094] transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[#1264E8] dark:text-[#8FB0D8] dark:group-hover:text-[#00D9FF]" />
        </button>

        <button
          type="button"
          onClick={onOpenInsightDetail}
          className="mt-3 text-left text-[12px] font-bold text-[#1264E8] hover:underline dark:text-[#00D9FF] cursor-pointer"
        >
          View detailed AI breakdown →
        </button>
      </div>

      {/* B. Top Recommendations */}
      <div className="lg:col-span-4 rounded-2xl border border-[#D4E3FA] bg-white p-5 shadow-[0_10px_28px_-14px_rgba(16,27,70,0.14)] dark:border-[#1E3F6B] dark:bg-[#102640] dark:shadow-[0_12px_30px_-14px_rgba(0,0,0,0.55)] theme-surface">
        <div className="flex items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#EAF2FF] text-[#1264E8] dark:bg-[#16365E] dark:text-[#00D9FF]">
              <Lightbulb className="h-4.5 w-4.5" strokeWidth={2.2} />
            </span>
            <h3 className="text-[16px] font-bold text-[#101B46] dark:text-white">
              Top Recommendations
            </h3>
          </div>
          <span className="text-[11px] font-semibold text-[#5A7094] dark:text-[#9BB5D6]">
            {completedRecIds.filter((id) =>
              business.recommendations.some((r) => r.id === id)
            ).length}
            /{business.recommendations.length} done
          </span>
        </div>

        <ul className="space-y-2.5">
          {business.recommendations.map((rec) => {
            const done = completedRecIds.includes(rec.id);
            return (
              <li key={rec.id}>
                <button
                  type="button"
                  onClick={() => onToggleRecommendation(rec.id)}
                  className={`flex w-full items-start gap-2.5 rounded-xl p-2 text-left transition-colors cursor-pointer ${
                    done
                      ? "bg-emerald-50/80 dark:bg-emerald-500/12"
                      : "hover:bg-[#F4F8FF] dark:hover:bg-[#143054]"
                  }`}
                >
                  <CheckCircle2
                    className={`mt-0.5 h-5 w-5 shrink-0 transition-colors ${
                      done
                        ? "text-emerald-600 dark:text-emerald-300"
                        : "text-emerald-500 dark:text-[#22E89B]"
                    }`}
                    strokeWidth={2.2}
                  />
                  <span className="min-w-0 flex-1">
                    <span
                      className={`block text-[13.5px] font-medium leading-snug ${
                        done
                          ? "line-through text-[#647B99] dark:text-[#8FB0D8]"
                          : "text-[#16274C] dark:text-[#E8F1FC]"
                      }`}
                    >
                      {rec.text}
                    </span>
                    <span className="mt-0.5 block text-[11px] font-semibold text-emerald-600 dark:text-[#20C4E8]">
                      {done
                        ? `Applied (+${rec.healthBoost} health pts)`
                        : rec.estimatedImpact}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* C. Business Health Score */}
      <div className="lg:col-span-4 rounded-2xl border border-[#D4E3FA] bg-white p-5 shadow-[0_10px_28px_-14px_rgba(16,27,70,0.14)] dark:border-[#1E3F6B] dark:bg-[#102640] dark:shadow-[0_12px_30px_-14px_rgba(0,0,0,0.55)] theme-surface">
        <div className="flex items-center gap-2.5 mb-4">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#EAF2FF] text-[#1264E8] dark:bg-[#16365E] dark:text-[#00D9FF]">
            <HeartPulse className="h-4.5 w-4.5" strokeWidth={2.2} />
          </span>
          <h3 className="text-[16px] font-bold text-[#101B46] dark:text-white">
            Business Health Score
          </h3>
        </div>

        <div className="flex items-center gap-5">
          {/* Circular Progress Gauge */}
          <div className="relative h-[116px] w-[116px] shrink-0">
            <svg
              viewBox="0 0 116 116"
              className="h-full w-full -rotate-90"
              role="img"
              aria-label={`Business health score ${healthScore} percent, ${healthLabel}`}
            >
              <defs>
                <linearGradient id={gaugeGrad} x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#00D9FF" />
                  <stop offset="100%" stopColor="#10D981" />
                </linearGradient>
              </defs>
              <circle
                cx="58"
                cy="58"
                r={radius}
                fill="none"
                className="stroke-[#E3EEFF] dark:stroke-[#1B3A63]"
                strokeWidth="11"
              />
              <circle
                cx="58"
                cy="58"
                r={radius}
                fill="none"
                stroke={`url(#${gaugeGrad})`}
                strokeWidth="11"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                className="transition-all duration-500 ease-out"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-[24px] font-extrabold tracking-tight text-[#101B46] dark:text-white leading-none">
                {healthScore}%
              </span>
              <span className="mt-1 text-[12px] font-bold text-emerald-600 dark:text-[#00D9FF]">
                {healthLabel}
              </span>
            </div>
          </div>

          {/* 4 Health Indicators */}
          <ul className="space-y-2.5 flex-1 min-w-0">
            {business.baseHealthIndicators.map((indicator) => {
              const effectiveStatus =
                indicator.id === "risk" && bonus >= 6 ? "good" : indicator.status;
              return (
                <li
                  key={indicator.id}
                  title={indicator.detail}
                  className="flex items-center gap-2 text-[13px] font-semibold text-[#1E2E52] dark:text-[#DCE8F8]"
                >
                  {effectiveStatus === "good" ? (
                    <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-emerald-500 dark:text-[#22E89B]" />
                  ) : (
                    <AlertTriangle
                      className={`h-4.5 w-4.5 shrink-0 ${
                        effectiveStatus === "critical"
                          ? "text-rose-500"
                          : "text-amber-500 dark:text-amber-400"
                      }`}
                    />
                  )}
                  <span className="truncate">{indicator.label}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
