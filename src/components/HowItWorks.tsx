"use client";

import React from "react";
import { ArrowRight, Database, Layers, Sparkles } from "lucide-react";
import { ScrollReveal } from "./ScrollReveal";

const steps = [
  {
    step: "01",
    title: "Connect Business",
    description: "Add business details and financial data.",
    icon: Layers,
    iconStyle:
      "bg-gradient-to-br from-[#DCEBFF] to-[#BBD8FF] text-[#0D6EFD] shadow-[0_8px_18px_-6px_rgba(13,110,253,0.35)] dark:from-[#00E5FF]/25 dark:to-[#0284C7]/20 dark:text-[#00E5FF] dark:border dark:border-[#00E5FF]/50 dark:shadow-[0_0_20px_rgba(0,229,255,0.28)]",
  },
  {
    step: "02",
    title: "Analyze Financial Data",
    description: "Process sales, expenses and cash flow using AI.",
    icon: Database,
    iconStyle:
      "bg-gradient-to-br from-[#D8F3FF] to-[#B7E3FF] text-[#0284C7] shadow-[0_8px_18px_-6px_rgba(2,132,199,0.35)] dark:from-[#0EA5E9]/25 dark:to-[#00E5FF]/15 dark:text-[#38BDF8] dark:border dark:border-[#38BDF8]/50 dark:shadow-[0_0_20px_rgba(56,189,248,0.26)]",
  },
  {
    step: "03",
    title: "Get AI Insights",
    description: "Receive forecasts, risk alerts and actionable recommendations.",
    icon: Sparkles,
    iconStyle:
      "bg-gradient-to-br from-[#EAE0FF] to-[#D6C2FF] text-[#7C3AED] shadow-[0_8px_18px_-6px_rgba(124,58,237,0.32)] dark:from-[#00E5FF]/22 dark:to-[#8B5CF6]/25 dark:text-[#00E5FF] dark:border dark:border-[#00E5FF]/45 dark:shadow-[0_0_22px_rgba(0,229,255,0.25)]",
  },
];

export function HowItWorks() {
  return (
    <section
      id="about"
      className="relative py-14 sm:py-18 bg-gradient-to-b from-[#F7FAFF] to-[#EFF6FF] dark:from-[#020D20] dark:to-[#04142B] theme-surface"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-[34px] font-extrabold tracking-tight text-[#0B1C39] dark:text-white">
            How It <span className="text-[#0D6EFD] dark:text-[#00E5FF]">Works?</span>
          </h2>
          <p className="mt-2 text-[15px] sm:text-[16px] text-[#4A607D] dark:text-slate-300">
            Get started in three simple steps and unlock AI-powered financial insights.
          </p>
        </ScrollReveal>

        <div className="mt-10 flex flex-col lg:flex-row items-stretch justify-center gap-4 lg:gap-0">
          {steps.map((item, idx) => {
            const Icon = item.icon;
            return (
              <React.Fragment key={item.title}>
                <ScrollReveal className="flex-1">
                  <div className="group flex h-full items-center gap-4 rounded-2xl border border-blue-200/80 bg-gradient-to-r from-[#F4F9FF] via-white to-[#EDF5FF] p-5 shadow-[0_8px_28px_-14px_rgba(13,71,161,0.2)] transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/70 dark:border-cyan-400/35 dark:from-[#071E3B] dark:via-[#061A35] dark:to-[#082447] dark:shadow-[0_0_24px_rgba(0,229,255,0.1)] dark:hover:border-[#00E5FF]/80 dark:hover:shadow-[0_0_30px_rgba(0,229,255,0.22)]">
                    <div
                      className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-full transition-transform duration-300 group-hover:scale-105 ${item.iconStyle}`}
                    >
                      <Icon className="h-7 w-7" strokeWidth={2} />
                    </div>
                    <div className="min-w-0">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#0D6EFD] dark:text-[#00E5FF]">
                        Step {item.step}
                      </span>
                      <h3 className="text-[18px] font-bold text-[#0B1C39] dark:text-white leading-snug">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-[13.5px] leading-relaxed text-[#4A607D] dark:text-slate-300">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>

                {idx < steps.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="flex items-center justify-center px-3 py-1 lg:py-0 text-[#0D6EFD] dark:text-[#00E5FF]"
                  >
                    <ArrowRight
                      className="h-6 w-6 rotate-90 lg:rotate-0 opacity-85 drop-shadow-[0_0_8px_rgba(0,229,255,0.45)]"
                      strokeWidth={2.5}
                    />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </section>
  );
}
