"use client";

import React from "react";
import { ArrowRight, BarChart3, ShieldAlert, TrendingUp, Wallet } from "lucide-react";
import { ScrollReveal } from "./ScrollReveal";

interface FeaturesSectionProps {
  onSelectFeature?: (featureTitle: string) => void;
}

const features = [
  {
    title: "Cash Flow Forecasting",
    points: ["Predict future cash flow.", "Plan funds better."],
    icon: BarChart3,
    lightCard:
      "bg-gradient-to-br from-[#F0F7FF] via-[#EBF4FF] to-[#DFEEFF] border-[#C6DFFF] hover:border-[#63A4FF] shadow-[0_8px_24px_-12px_rgba(13,110,253,0.22)]",
    darkCard:
      "dark:bg-gradient-to-br dark:from-[#06223D] dark:via-[#051B33] dark:to-[#041428] dark:border-[#00E5FF]/45 dark:hover:border-[#00E5FF] dark:shadow-[0_0_24px_rgba(0,229,255,0.12)] dark:hover:shadow-[0_0_30px_rgba(0,229,255,0.26)]",
    iconBox:
      "bg-gradient-to-br from-[#DCEBFF] to-[#C2DCFF] text-[#0D6EFD] dark:from-[#00E5FF]/20 dark:to-[#0077FF]/20 dark:text-[#00E5FF] dark:border dark:border-[#00E5FF]/35",
    arrowBtn:
      "bg-[#D7E8FF] text-[#0D6EFD] group-hover:bg-[#0D6EFD] group-hover:text-white dark:bg-[#00E5FF]/20 dark:text-[#00E5FF] dark:group-hover:bg-[#00E5FF] dark:group-hover:text-[#021226]",
  },
  {
    title: "Risk Prediction",
    points: ["Identify potential financial risks.", "Receive early alerts."],
    icon: ShieldAlert,
    lightCard:
      "bg-gradient-to-br from-[#F5F1FF] via-[#F1EBFF] to-[#EAE0FF] border-[#D9C7FF] hover:border-[#9B72FF] shadow-[0_8px_24px_-12px_rgba(124,58,237,0.2)]",
    darkCard:
      "dark:bg-gradient-to-br dark:from-[#17163B] dark:via-[#111532] dark:to-[#0A142B] dark:border-[#8B5CF6]/55 dark:hover:border-[#A78BFA] dark:shadow-[0_0_24px_rgba(139,92,246,0.16)] dark:hover:shadow-[0_0_30px_rgba(139,92,246,0.3)]",
    iconBox:
      "bg-gradient-to-br from-[#E6DBFF] to-[#D4BFFF] text-[#7C3AED] dark:from-[#8B5CF6]/25 dark:to-[#6366F1]/20 dark:text-[#C4B5FD] dark:border dark:border-[#8B5CF6]/40",
    arrowBtn:
      "bg-[#E4D8FF] text-[#6D28D9] group-hover:bg-[#7C3AED] group-hover:text-white dark:bg-[#8B5CF6]/25 dark:text-[#C4B5FD] dark:group-hover:bg-[#8B5CF6] dark:group-hover:text-white",
  },
  {
    title: "Sales Analytics",
    points: ["Track sales performance.", "Discover trends and growth opportunities."],
    icon: TrendingUp,
    lightCard:
      "bg-gradient-to-br from-[#ECFDF7] via-[#E5FBF3] to-[#D8F7EC] border-[#B4EBDA] hover:border-[#34C69B] shadow-[0_8px_24px_-12px_rgba(16,185,129,0.2)]",
    darkCard:
      "dark:bg-gradient-to-br dark:from-[#062833] dark:via-[#061F30] dark:to-[#051626] dark:border-[#14B8A6]/50 dark:hover:border-[#2DD4BF] dark:shadow-[0_0_24px_rgba(20,184,166,0.14)] dark:hover:shadow-[0_0_30px_rgba(45,212,191,0.28)]",
    iconBox:
      "bg-gradient-to-br from-[#C8F5E6] to-[#A7EBD4] text-[#059669] dark:from-[#14B8A6]/22 dark:to-[#0EA5E9]/18 dark:text-[#2DD4BF] dark:border dark:border-[#14B8A6]/40",
    arrowBtn:
      "bg-[#C9F4E5] text-[#047857] group-hover:bg-[#059669] group-hover:text-white dark:bg-[#14B8A6]/22 dark:text-[#2DD4BF] dark:group-hover:bg-[#2DD4BF] dark:group-hover:text-[#021226]",
  },
  {
    title: "Expense Tracking",
    points: ["Monitor and categorize business expenses.", "Identify unnecessary spending."],
    icon: Wallet,
    lightCard:
      "bg-gradient-to-br from-[#FDF1F8] via-[#FCEAF5] to-[#F6E1F7] border-[#F0C2E6] hover:border-[#D96BC2] shadow-[0_8px_24px_-12px_rgba(219,39,119,0.18)]",
    darkCard:
      "dark:bg-gradient-to-br dark:from-[#1C1438] dark:via-[#141432] dark:to-[#0B142A] dark:border-[#A855F7]/50 dark:hover:border-[#C084FC] dark:shadow-[0_0_24px_rgba(168,85,247,0.14)] dark:hover:shadow-[0_0_30px_rgba(192,132,252,0.28)]",
    iconBox:
      "bg-gradient-to-br from-[#FAD7ED] to-[#F1BFE3] text-[#C0267D] dark:from-[#C084FC]/22 dark:to-[#8B5CF6]/22 dark:text-[#E9D5FF] dark:border dark:border-[#A855F7]/40",
    arrowBtn:
      "bg-[#F4D2EE] text-[#9D174D] group-hover:bg-[#C0267D] group-hover:text-white dark:bg-[#A855F7]/25 dark:text-[#D8B4FE] dark:group-hover:bg-[#A855F7] dark:group-hover:text-white",
  },
];

export function FeaturesSection({ onSelectFeature }: FeaturesSectionProps) {
  return (
    <section
      id="features"
      className="relative py-16 sm:py-20 bg-[#F7FAFF] dark:bg-[#020D20] theme-surface"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-[36px] font-extrabold tracking-tight text-[#0B1C39] dark:text-white">
            Powerful Features for{" "}
            <span className="text-[#0D6EFD] dark:text-[#00E5FF]">Your Business</span>
          </h2>
          <p className="mt-2.5 text-[15.5px] sm:text-[16.5px] text-[#4A607D] dark:text-slate-300">
            A complete AI-driven finance solution built for small and medium businesses.
          </p>
        </ScrollReveal>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <ScrollReveal key={feature.title}>
                <button
                  type="button"
                  onClick={() => onSelectFeature?.(feature.title)}
                  className={`group relative flex h-full w-full flex-col justify-between rounded-2xl border p-5 text-left transition-all duration-300 hover:-translate-y-1.5 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:focus-visible:ring-cyan-400 ${feature.lightCard} ${feature.darkCard}`}
                >
                  <div>
                    <div className="flex items-start gap-3.5">
                      <div
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-105 ${feature.iconBox}`}
                      >
                        <Icon className="h-6 w-6" strokeWidth={2} />
                      </div>
                      <h3 className="text-[17.5px] leading-snug font-bold text-[#0B1C39] dark:text-white pt-0.5">
                        {feature.title}
                      </h3>
                    </div>

                    <div className="mt-3.5 space-y-1 text-[13.5px] leading-relaxed text-[#425A78] dark:text-slate-300">
                      {feature.points.map((point) => (
                        <p key={point}>{point}</p>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4 flex justify-end">
                    <span
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-full transition-all duration-200 ${feature.arrowBtn}`}
                    >
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                        strokeWidth={2.4}
                      />
                    </span>
                  </div>
                </button>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
