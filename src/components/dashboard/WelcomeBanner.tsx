"use client";

import React, { useId } from "react";

export function WelcomeBanner() {
  const waveGrad1 = useId();
  const waveGrad2 = useId();
  const botBodyGrad = useId();

  return (
    <section className="relative overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--card-background)] px-6 py-5 sm:px-8 sm:py-6 shadow-[0_6px_20px_-10px_var(--shadow-color)] theme-surface">
      {/* Subtle Blue Wave Decoration */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 1100 160"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id={waveGrad1} x1="0" y1="0" x2="1" y2="0.4">
            <stop offset="0%" style={{ stopColor: "var(--primary-color)" }} stopOpacity="0.02" />
            <stop offset="60%" style={{ stopColor: "var(--primary-color)" }} stopOpacity="0.09" />
            <stop offset="100%" style={{ stopColor: "var(--secondary-color)" }} stopOpacity="0.18" />
          </linearGradient>
          <linearGradient id={waveGrad2} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" style={{ stopColor: "var(--secondary-color)" }} stopOpacity="0.01" />
            <stop offset="68%" style={{ stopColor: "var(--secondary-color)" }} stopOpacity="0.12" />
            <stop offset="100%" style={{ stopColor: "var(--primary-color)" }} stopOpacity="0.18" />
          </linearGradient>
        </defs>
        <path
          d="M360 160 C 480 95, 620 40, 790 68 C 910 88, 1005 32, 1100 18 L 1100 160 Z"
          fill={`url(#${waveGrad1})`}
        />
        <path
          d="M460 160 C 590 105, 720 120, 860 72 C 960 38, 1030 62, 1100 50 L 1100 160 Z"
          fill={`url(#${waveGrad2})`}
        />
      </svg>

      <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        {/* Left Copy (No personal name) */}
        <div>
          <h2 className="text-[22px] sm:text-[26px] font-extrabold tracking-tight text-[var(--text-primary)] leading-tight">
            Welcome Back! <span aria-hidden="true">👋</span>
          </h2>
          <p className="mt-1.5 text-[14px] sm:text-[15px] text-[var(--text-secondary)]">
            Here&apos;s your business overview and CashFlow Rescue AI insights.
          </p>
        </div>

        {/* Right: Financial Growth Chart + AI Robot Assistant Illustration */}
        <div className="flex items-end justify-end gap-4 shrink-0 self-end sm:self-center">
          {/* Rising Financial Growth Bars + Arrow */}
          <svg
            width="86"
            height="64"
            viewBox="0 0 86 64"
            fill="none"
            aria-hidden="true"
            className="hidden sm:block"
          >
            <rect x="8" y="42" width="12" height="18" rx="3" fill="#1264E8" opacity="0.65" />
            <rect x="25" y="34" width="12" height="26" rx="3" fill="#1264E8" opacity="0.8" />
            <rect x="42" y="25" width="12" height="35" rx="3" fill="#1685FF" />
            <rect x="59" y="16" width="12" height="44" rx="3" fill="#20C4E8" />
            <path
              d="M8 36 C 28 31, 46 21, 70 8"
              stroke="#0D47A1"
              className="dark:stroke-[#00D9FF]"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <path
              d="M59 6 L 74 5 L 71 19 Z"
              fill="#0D47A1"
              className="dark:fill-[#00D9FF]"
            />
          </svg>

          {/* Friendly AI Robot Assistant Illustration */}
          <svg
            width="104"
            height="86"
            viewBox="0 0 104 86"
            fill="none"
            aria-hidden="true"
            className="drop-shadow-[0_10px_18px_rgba(18,100,232,0.28)] dark:drop-shadow-[0_0_22px_rgba(0,217,255,0.35)]"
          >
            <defs>
              <linearGradient id={botBodyGrad} x1="20" y1="12" x2="84" y2="76" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="65%" stopColor="#DBEAFE" />
                <stop offset="100%" stopColor="#93C5FD" />
              </linearGradient>
            </defs>
            {/* Antenna */}
            <line x1="52" y1="6" x2="52" y2="17" stroke="#1685FF" strokeWidth="3" strokeLinecap="round" />
            <circle cx="52" cy="5.5" r="4" fill="#20C4E8" className="dark:fill-[#00D9FF]" />
            {/* Ear Pods */}
            <rect x="13" y="34" width="9" height="18" rx="4.5" fill="#1685FF" />
            <rect x="82" y="34" width="9" height="18" rx="4.5" fill="#1685FF" />
            {/* Robot Head */}
            <rect x="20" y="16" width="64" height="50" rx="22" fill={`url(#${botBodyGrad})`} stroke="#93C5FD" strokeWidth="1.8" />
            {/* Glowing Visor Screen */}
            <rect x="28" y="26" width="48" height="30" rx="12" fill="#071B36" />
            {/* Friendly Cyan Eyes */}
            <circle cx="42" cy="40" r="4.5" fill="#00D9FF" />
            <circle cx="62" cy="40" r="4.5" fill="#00D9FF" />
            <circle cx="43.5" cy="38.5" r="1.4" fill="#FFFFFF" />
            <circle cx="63.5" cy="38.5" r="1.4" fill="#FFFFFF" />
            {/* Subtle Smile */}
            <path d="M45 48 C48.5 51.5, 55.5 51.5, 59 48" stroke="#00D9FF" strokeWidth="2.4" strokeLinecap="round" />
            {/* Shoulders Base */}
            <path d="M24 86 C26 71, 38 66, 52 66 C66 66, 78 71, 80 86 Z" fill={`url(#${botBodyGrad})`} stroke="#93C5FD" strokeWidth="1.5" />
            {/* Chest Light */}
            <rect x="44" y="73" width="16" height="6" rx="3" fill="#20C4E8" className="dark:fill-[#00D9FF]" />
          </svg>
        </div>
      </div>
    </section>
  );
}
