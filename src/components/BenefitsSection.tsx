"use client";

import React from "react";
import { Clock, Rocket, ShieldCheck, TrendingUp } from "lucide-react";
import { ScrollReveal } from "./ScrollReveal";

const benefits = [
  {
    title: "AI-Driven Decisions",
    description: "Get accurate and actionable financial insights.",
    icon: Rocket,
  },
  {
    title: "Early Risk Alerts",
    description: "Know financial issues before they become problems.",
    icon: ShieldCheck,
  },
  {
    title: "Business Growth",
    description: "Optimize cash flow and improve profitability.",
    icon: TrendingUp,
  },
  {
    title: "Save Time",
    description: "Automate analysis and focus on running your business.",
    icon: Clock,
  },
];

export function BenefitsSection() {
  return (
    <section className="relative py-16 sm:py-20 bg-[#F7FAFF] dark:bg-[#020D20] theme-surface">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-[34px] font-extrabold tracking-tight text-[#0B1C39] dark:text-white">
            Why Choose{" "}
            <span className="text-[#0D6EFD] dark:text-[#00E5FF]">CashFlow Rescue AI?</span>
          </h2>
          <p className="mt-2 text-[15px] sm:text-[16px] text-[#4A607D] dark:text-slate-300">
            Smarter finance management. Greater business stability. Higher growth.
          </p>
        </ScrollReveal>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {benefits.map((item) => {
            const Icon = item.icon;
            return (
              <ScrollReveal key={item.title}>
                <div className="group flex h-full items-center gap-4 rounded-2xl border border-blue-100/90 bg-white/90 p-4.5 shadow-[0_8px_24px_-14px_rgba(13,71,161,0.16)] transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 dark:border-cyan-400/25 dark:bg-[#061A35]/80 dark:shadow-[0_0_20px_rgba(0,229,255,0.06)] dark:hover:border-[#00E5FF]/60 dark:hover:shadow-[0_0_26px_rgba(0,229,255,0.18)]">
                  <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#E7F2FF] to-[#CBE2FF] text-[#0D6EFD] ring-1 ring-blue-200/80 transition-transform duration-300 group-hover:scale-105 dark:from-[#00E5FF]/18 dark:to-[#0284C7]/18 dark:text-[#00E5FF] dark:ring-[#00E5FF]/40 dark:shadow-[0_0_18px_rgba(0,229,255,0.22)]">
                    <Icon className="h-6 w-6" strokeWidth={2} />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-[16px] font-bold text-[#0B1C39] dark:text-white leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-[13px] leading-snug text-[#4A607D] dark:text-slate-300">
                      {item.description}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
