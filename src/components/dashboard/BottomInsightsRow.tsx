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

const cardCls =
  "rounded-2xl border border-[var(--border-color)] bg-[var(--card-background)] p-5 shadow-[0_6px_20px_-10px_var(--shadow-color)] theme-surface";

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
      <div className={`lg:col-span-4 flex flex-col ${cardCls}`}>
        <div className="flex items-center gap-2.5 mb-4">
          <span
            className="flex h-8 w-8 items-center justify-center rounded-lg"
            style={{
              backgroundColor: "var(--badge-info-bg)",
              color: "var(--primary-color)",
            }}
          >
            <Brain className="h-4.5 w-4.5" strokeWidth={2.2} />
          </span>
          <h3 className="text-[16px] font-bold text-[var(--text-primary)]">
            AI Insights
          </h3>
        </div>

        <button
          type="button"
          onClick={onOpenInsightDetail}
          className="group flex flex-1 items-center gap-3.5 rounded-xl border border-[var(--border-color)] bg-[var(--form-background)] p-4 text-left transition-all duration-200 hover:border-[var(--primary-color)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-color)]"
        >
          <span
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
            style={{
              backgroundColor: "var(--badge-warning-bg)",
              color: "var(--warning-color)",
            }}
          >
            <AlertTriangle className="h-5 w-5" strokeWidth={2.2} />
          </span>

          <div className="min-w-0 flex-1">
            <p className="text-[14.5px] font-bold text-[var(--text-primary)]">
              {business.insight.title}
            </p>
            <p className="mt-1 text-[12.5px] leading-snug text-[var(--text-secondary)]">
              {business.insight.summary}
            </p>
          </div>

          <ChevronRight className="h-5 w-5 shrink-0 text-[var(--text-secondary)] transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[var(--primary-color)]" />
        </button>

        <button
          type="button"
          onClick={onOpenInsightDetail}
          className="mt-3 text-left text-[12px] font-bold text-[var(--primary-color)] hover:underline cursor-pointer"
        >
          View detailed AI breakdown →
        </button>
      </div>

      {/* B. Top Recommendations */}
      <div className={`lg:col-span-4 ${cardCls}`}>
        <div className="flex items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2.5">
            <span
              className="flex h-8 w-8 items-center justify-center rounded-lg"
              style={{
                backgroundColor: "var(--badge-info-bg)",
                color: "var(--primary-color)",
              }}
            >
              <Lightbulb className="h-4.5 w-4.5" strokeWidth={2.2} />
            </span>
            <h3 className="text-[16px] font-bold text-[var(--text-primary)]">
              Top Recommendations
            </h3>
          </div>
          <span className="text-[11px] font-semibold text-[var(--text-secondary)]">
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
                  className="flex w-full items-start gap-2.5 rounded-xl p-2 text-left transition-colors cursor-pointer hover:bg-[var(--hover-surface)]"
                  style={
                    done
                      ? { backgroundColor: "var(--badge-success-bg)" }
                      : undefined
                  }
                >
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0"
                    style={{ color: "var(--success-color)" }}
                    strokeWidth={2.2}
                  />
                  <span className="min-w-0 flex-1">
                    <span
                      className={`block text-[13.5px] font-medium leading-snug ${
                        done
                          ? "line-through text-[var(--text-secondary)]"
                          : "text-[var(--text-primary)]"
                      }`}
                    >
                      {rec.text}
                    </span>
                    <span
                      className="mt-0.5 block text-[11px] font-semibold"
                      style={{ color: "var(--success-color)" }}
                    >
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
      <div className={`lg:col-span-4 ${cardCls}`}>
        <div className="flex items-center gap-2.5 mb-4">
          <span
            className="flex h-8 w-8 items-center justify-center rounded-lg"
            style={{
              backgroundColor: "var(--badge-info-bg)",
              color: "var(--primary-color)",
            }}
          >
            <HeartPulse className="h-4.5 w-4.5" strokeWidth={2.2} />
          </span>
          <h3 className="text-[16px] font-bold text-[var(--text-primary)]">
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
                  <stop offset="0%" style={{ stopColor: "var(--secondary-color)" }} />
                  <stop offset="100%" style={{ stopColor: "var(--success-color)" }} />
                </linearGradient>
              </defs>
              <circle
                cx="58"
                cy="58"
                r={radius}
                fill="none"
                style={{ stroke: "var(--divider-color)" }}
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
              <span className="text-[24px] font-extrabold tracking-tight text-[var(--text-primary)] leading-none">
                {healthScore}%
              </span>
              <span
                className="mt-1 text-[12px] font-bold"
                style={{ color: "var(--success-color)" }}
              >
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
                  className="flex items-center gap-2 text-[13px] font-semibold text-[var(--text-primary)]"
                >
                  {effectiveStatus === "good" ? (
                    <CheckCircle2
                      className="h-4.5 w-4.5 shrink-0"
                      style={{ color: "var(--success-color)" }}
                    />
                  ) : (
                    <AlertTriangle
                      className="h-4.5 w-4.5 shrink-0"
                      style={{
                        color:
                          effectiveStatus === "critical"
                            ? "var(--error-color)"
                            : "var(--warning-color)",
                      }}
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
