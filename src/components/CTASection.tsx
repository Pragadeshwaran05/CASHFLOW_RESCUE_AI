"use client";

import React, { useId } from "react";
import { ArrowRight } from "lucide-react";
import { ScrollReveal } from "./ScrollReveal";

interface CTASectionProps {
  onStart: () => void;
}

export function CTASection({ onStart }: CTASectionProps) {
  const barGradId = useId();
  const arrowGradId = useId();
  const waveFillId = useId();

  return (
    <section className="relative pb-16 pt-2 bg-[#F7FAFF] dark:bg-[#020D20] theme-surface">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="relative overflow-hidden rounded-[22px] bg-gradient-to-r from-[#0A5CE8] via-[#1374F6] to-[#1FA0FF] px-6 py-9 sm:px-10 sm:py-10 shadow-[0_20px_50px_-16px_rgba(13,110,253,0.45)] dark:from-[#041833] dark:via-[#07264D] dark:to-[#041C3A] dark:border dark:border-[#00E5FF]/55 dark:shadow-[0_0_40px_rgba(0,229,255,0.22),inset_0_0_32px_rgba(0,229,255,0.08)]">
            {/* Ambient Wave & Glow Overlay */}
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full opacity-35 dark:opacity-50"
              viewBox="0 0 1200 220"
              preserveAspectRatio="none"
            >
              <path
                d="M0 150 C 260 60, 480 220, 780 110 C 980 40, 1120 95, 1200 75 L 1200 220 L 0 220 Z"
                fill={`url(#${waveFillId})`}
              />
              <defs>
                <linearGradient id={waveFillId} x1="0" y1="0" x2="1200" y2="0" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.25" />
                  <stop offset="50%" stopColor="#00E5FF" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#00E5FF" stopOpacity="0.08" />
                </linearGradient>
              </defs>
            </svg>

            <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-7">
              {/* Left Growth Illustration */}
              <div className="flex items-center gap-6 shrink-0">
                <svg
                  width="124"
                  height="96"
                  viewBox="0 0 124 96"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                  className="drop-shadow-[0_10px_20px_rgba(0,0,0,0.22)] animate-float-slow"
                >
                  <defs>
                    <linearGradient id={barGradId} x1="0" y1="90" x2="90" y2="20" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#0B5ED7" />
                      <stop offset="55%" stopColor="#38BDF8" />
                      <stop offset="100%" stopColor="#7DF9FF" />
                    </linearGradient>
                    <linearGradient id={arrowGradId} x1="10" y1="68" x2="114" y2="10" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#BAE6FD" />
                      <stop offset="100%" stopColor="#FFFFFF" />
                    </linearGradient>
                  </defs>
                  {/* Platform Shadow */}
                  <ellipse cx="62" cy="86" rx="52" ry="6" fill="#021226" opacity="0.28" />
                  {/* 3D Bar 1 */}
                  <rect x="14" y="60" width="18" height="24" rx="4" fill={`url(#${barGradId})`} opacity="0.88" />
                  <rect x="14" y="60" width="7" height="24" rx="3" fill="#FFFFFF" opacity="0.22" />
                  {/* 3D Bar 2 */}
                  <rect x="40" y="47" width="18" height="37" rx="4" fill={`url(#${barGradId})`} opacity="0.93" />
                  <rect x="40" y="47" width="7" height="37" rx="3" fill="#FFFFFF" opacity="0.22" />
                  {/* 3D Bar 3 */}
                  <rect x="66" y="34" width="18" height="50" rx="4" fill={`url(#${barGradId})`} />
                  <rect x="66" y="34" width="7" height="50" rx="3" fill="#FFFFFF" opacity="0.24" />
                  {/* Rising Curved Arrow */}
                  <path
                    d="M12 52 C 42 46, 72 30, 102 12"
                    stroke={`url(#${arrowGradId})`}
                    strokeWidth="6"
                    strokeLinecap="round"
                  />
                  <path
                    d="M89 8 L 111 7 L 106 28 Z"
                    fill="#E0F7FF"
                  />
                </svg>
              </div>

              {/* Center Copy */}
              <div className="text-center lg:text-left max-w-xl">
                <h2 className="text-2xl sm:text-[31px] font-extrabold tracking-tight text-white leading-tight">
                  Start Managing Your Cash Flow Today.
                </h2>
                <p className="mt-2.5 text-[15px] sm:text-[16px] text-blue-50/95 dark:text-slate-200 leading-relaxed">
                  Join CashFlow Rescue AI and make smarter, data-backed financial decisions for your business.
                </p>
              </div>

              {/* Right CTA Button */}
              <div className="shrink-0">
                <button
                  type="button"
                  onClick={onStart}
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-[15px] font-bold text-[#0B1C39] shadow-[0_12px_28px_rgba(2,13,32,0.25)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-50 dark:bg-gradient-to-r dark:from-[#00E5FF] dark:to-[#00B8D9] dark:text-[#021226] dark:shadow-[0_0_26px_rgba(0,229,255,0.5)] dark:hover:shadow-[0_0_34px_rgba(0,229,255,0.72)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white dark:focus-visible:ring-cyan-300"
                >
                  Start Managing Your Cash Flow
                  <ArrowRight className="h-4.5 w-4.5" strokeWidth={2.5} />
                </button>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
