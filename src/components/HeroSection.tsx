"use client";

import React, { useId } from "react";
import {
  ArrowRight,
  BarChart3,
  Check,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";

interface HeroSectionProps {
  onGetStarted: () => void;
}

const benefits = [
  { label: "Reduce Financial Risks", icon: ShieldCheck },
  { label: "Improve Profitability", icon: BarChart3 },
  { label: "Make Smarter Decisions", icon: Zap },
];

export function HeroSection({ onGetStarted }: HeroSectionProps) {
  const screenGradId = useId();
  const barGradId = useId();
  const arrowGradId = useId();
  const waveGrad1 = useId();
  const waveGrad2 = useId();
  const chipGrad = useId();

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-br from-[#F4F9FF] via-[#E8F3FF] to-[#D6EAFF] dark:from-[#020D20] dark:via-[#041731] dark:to-[#020D20] theme-surface"
    >
      {/* Subtle Background Dot Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hero-grid-light dark:hero-grid-dark opacity-70"
      />

      {/* Ambient Glow Orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[8%] h-[420px] w-[420px] rounded-full bg-sky-300/35 blur-[90px] dark:bg-[#00E5FF]/18 animate-pulse-glow"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-[5%] h-[280px] w-[360px] rounded-full bg-blue-200/40 blur-[80px] dark:bg-[#0057FF]/18"
      />

      {/* Sweeping Wave Background Layers */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%] w-full"
        viewBox="0 0 1440 360"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id={waveGrad1} x1="0" y1="0" x2="1" y2="0.4">
            <stop offset="0%" style={{ stopColor: "var(--hero-wave-1a)" }} />
            <stop offset="55%" style={{ stopColor: "var(--hero-wave-1b)" }} />
            <stop offset="100%" style={{ stopColor: "var(--hero-wave-1c)" }} />
          </linearGradient>
          <linearGradient id={waveGrad2} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" style={{ stopColor: "var(--hero-wave-2a)" }} />
            <stop offset="55%" style={{ stopColor: "var(--hero-wave-2b)" }} />
            <stop offset="100%" style={{ stopColor: "var(--hero-wave-2c)" }} />
          </linearGradient>
        </defs>
        <path
          d="M0 245 C 240 285, 520 120, 820 155 C 1100 185, 1280 95, 1440 120 L 1440 360 L 0 360 Z"
          fill={`url(#${waveGrad1})`}
        />
        <path
          d="M0 315 C 320 270, 620 355, 960 280 C 1180 230, 1340 275, 1440 265 L 1440 360 L 0 360 Z"
          fill={`url(#${waveGrad2})`}
        />
      </svg>

      {/* Content Container */}
      <div className="relative z-10 mx-auto grid max-w-[1280px] grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-6 px-4 sm:px-6 lg:px-8 pt-10 pb-14 lg:pt-12 lg:pb-16">
        {/* Left Column */}
        <div className="lg:col-span-6 text-center lg:text-left">
          {/* Small Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200/90 bg-white/85 px-3.5 py-1.5 text-[13px] font-semibold text-[#154A94] shadow-[0_4px_14px_rgba(13,110,253,0.1)] backdrop-blur-sm dark:border-cyan-400/35 dark:bg-[#061D3A]/85 dark:text-[#A5F3FC] dark:shadow-[0_0_16px_rgba(0,229,255,0.14)]">
            <Sparkles className="h-3.5 w-3.5 text-[#0D6EFD] dark:text-[#00E5FF]" strokeWidth={2.3} />
            <span>AI-Powered Financial Management</span>
          </div>

          {/* Main Heading */}
          <h1 className="mt-5 text-[36px] sm:text-[46px] lg:text-[52px] font-extrabold leading-[1.09] tracking-[-0.025em] text-[#0B1C39] dark:text-white">
            Take Control of Your
            <br />
            Business Finances
            <br />
            <span className="bg-gradient-to-r from-[#0D6EFD] to-[#1D9BFF] bg-clip-text text-transparent dark:from-[#00E5FF] dark:to-[#38BDF8] dark:drop-shadow-[0_0_24px_rgba(0,229,255,0.35)]">
              with AI.
            </span>
          </h1>

          {/* Description */}
          <p className="mt-5 mx-auto lg:mx-0 max-w-[500px] text-[16px] sm:text-[17px] leading-[1.6] text-[#354E6E] dark:text-slate-300">
            Forecast cash flow, detect financial risks early, track sales and expenses, and get smart recommendations to keep your business growing.
          </p>

          {/* Primary CTA (Strictly no Watch Demo button) */}
          <div className="mt-7 flex items-center justify-center lg:justify-start">
            <button
              type="button"
              onClick={onGetStarted}
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#0D6EFD] via-[#1379FF] to-[#269BFF] px-7 py-3.5 text-[15.5px] font-bold text-white shadow-[0_12px_28px_-6px_rgba(13,110,253,0.48)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_32px_-6px_rgba(13,110,253,0.58)] dark:from-[#00E5FF] dark:via-[#14DDF7] dark:to-[#00B8D9] dark:text-[#021226] dark:shadow-[0_0_28px_rgba(0,229,255,0.46)] dark:hover:shadow-[0_0_38px_rgba(0,229,255,0.68)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:focus-visible:ring-cyan-300"
            >
              Get Started
              <ArrowRight
                className="h-4.5 w-4.5 transition-transform duration-200 group-hover:translate-x-1"
                strokeWidth={2.5}
              />
            </button>
          </div>

          {/* 3 Benefit Indicators */}
          <div className="mt-7 flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-2.5 text-[13.5px] font-semibold text-[#1E3557] dark:text-slate-200">
            {benefits.map((item) => {
              const Icon = item.icon;
              return (
                <span key={item.label} className="inline-flex items-center gap-1.5">
                  <Icon
                    className="h-4 w-4 text-[#0D6EFD] dark:text-[#00E5FF]"
                    strokeWidth={2.2}
                  />
                  {item.label}
                </span>
              );
            })}
          </div>
        </div>

        {/* Right Column — Modern Laptop + AI Microchip + Analytics Cards Illustration */}
        <div className="lg:col-span-6 relative flex items-center justify-center">
          <div className="relative w-full max-w-[580px] aspect-[16/11.5] select-none">
            {/* Soft Glowing Aurora Ribbon Behind Laptop */}
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute -inset-x-6 -top-4 h-[112%] w-[112%]"
              viewBox="0 0 640 440"
              fill="none"
            >
              <path
                d="M15 280 C 120 120, 260 360, 420 165 C 510 55, 580 140, 625 80"
                stroke="#00C4FF"
                strokeWidth="36"
                strokeLinecap="round"
                className="opacity-20 dark:opacity-25 blur-xl"
              />
              <path
                d="M35 310 C 155 170, 285 370, 465 180 C 535 105, 595 160, 625 110"
                stroke="#00E5FF"
                strokeWidth="4"
                strokeLinecap="round"
                className="opacity-35 dark:opacity-75"
              />
              <path
                d="M25 260 C 170 70, 325 320, 505 115 C 565 48, 600 90, 630 65"
                stroke="#3B82F6"
                strokeWidth="2.5"
                strokeLinecap="round"
                className="opacity-25 dark:opacity-55"
              />
            </svg>

            {/* Floating Mini Bar Chart Card (Top Left) */}
            <div className="animate-float-slow absolute left-[2%] top-[14%] z-20 w-[23%] min-w-[96px] rounded-xl border border-blue-200/80 bg-white/85 p-2.5 sm:p-3 shadow-[0_14px_30px_-10px_rgba(13,71,161,0.25)] backdrop-blur-md dark:border-[#00E5FF]/55 dark:bg-[#062040]/80 dark:shadow-[0_0_24px_rgba(0,229,255,0.24)] -rotate-6">
              <div className="flex items-end justify-between gap-1.5 h-10 sm:h-12">
                <div className="w-1/4 h-[35%] rounded-t-sm bg-sky-300 dark:bg-[#00B8FF]/55" />
                <div className="w-1/4 h-[55%] rounded-t-sm bg-sky-400 dark:bg-[#00CCFF]/70" />
                <div className="w-1/4 h-[72%] rounded-t-sm bg-[#1A8CFF] dark:bg-[#00D9FF]/85" />
                <div className="w-1/4 h-[95%] rounded-t-sm bg-[#0D6EFD] dark:bg-[#00E5FF]" />
              </div>
              <div className="mt-2 h-1.5 w-3/4 rounded-full bg-blue-100 dark:bg-cyan-400/25" />
            </div>

            {/* Floating Mini Pie / Donut Chart Card (Top Center) */}
            <div className="animate-float-alt absolute left-[26%] top-[4%] z-20 w-[16%] min-w-[68px] aspect-square rounded-xl border border-blue-200/80 bg-white/88 p-2.5 shadow-[0_14px_30px_-10px_rgba(13,71,161,0.25)] backdrop-blur-md dark:border-[#00E5FF]/55 dark:bg-[#062040]/85 dark:shadow-[0_0_22px_rgba(0,229,255,0.22)] flex items-center justify-center">
              <svg viewBox="0 0 44 44" className="h-full w-full" aria-hidden="true">
                <circle
                  cx="22"
                  cy="22"
                  r="14"
                  fill="none"
                  stroke="#D9ECFF"
                  strokeWidth="8"
                  className="dark:stroke-[#0A2F5A]"
                />
                <circle
                  cx="22"
                  cy="22"
                  r="14"
                  fill="none"
                  stroke="#0D6EFD"
                  strokeWidth="8"
                  strokeDasharray="52 88"
                  strokeLinecap="round"
                  transform="rotate(-90 22 22)"
                  className="dark:stroke-[#00E5FF]"
                />
                <circle
                  cx="22"
                  cy="22"
                  r="14"
                  fill="none"
                  stroke="#38BDF8"
                  strokeWidth="8"
                  strokeDasharray="24 88"
                  strokeDashoffset="-56"
                  strokeLinecap="round"
                  transform="rotate(-90 22 22)"
                  className="dark:stroke-[#38BDF8]"
                />
              </svg>
            </div>

            {/* Floating Mini Checklist Card (Right Side) */}
            <div className="animate-float-mid absolute right-[0%] top-[40%] z-20 w-[23%] min-w-[100px] rounded-xl border border-blue-200/85 bg-white/88 p-2.5 sm:p-3 shadow-[0_16px_32px_-10px_rgba(13,71,161,0.25)] backdrop-blur-md dark:border-[#00E5FF]/60 dark:bg-[#062040]/85 dark:shadow-[0_0_26px_rgba(0,229,255,0.26)] space-y-2">
              {[0, 1, 2].map((i) => (
                <div key={i} className="flex items-center gap-2">
                  <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#0D6EFD] text-white dark:bg-[#00E5FF] dark:text-[#021226]">
                    <Check className="h-2.5 w-2.5" strokeWidth={3.2} />
                  </span>
                  <div className="h-2 flex-1 rounded-full bg-blue-100 dark:bg-cyan-400/25 overflow-hidden">
                    <div
                      className={`h-full rounded-full bg-gradient-to-r from-[#0D6EFD] to-[#38BDF8] dark:from-[#00E5FF] dark:to-[#0EA5E9] ${
                        i === 0 ? "w-[88%]" : i === 1 ? "w-[72%]" : "w-[94%]"
                      }`}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Floating 3D-Style AI Microchip Badge (Top Right Corner of Laptop) */}
            <div className="animate-float-slow absolute right-[12%] top-[7%] z-30 flex items-center justify-center">
              <svg
                width="92"
                height="92"
                viewBox="0 0 92 92"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                className="w-[70px] h-[70px] sm:w-[88px] sm:h-[88px] drop-shadow-[0_12px_24px_rgba(13,110,253,0.42)] dark:drop-shadow-[0_0_24px_rgba(0,229,255,0.65)]"
              >
                <defs>
                  <linearGradient id={chipGrad} x1="16" y1="16" x2="76" y2="76" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" style={{ stopColor: "var(--chip-1)" }} />
                    <stop offset="100%" style={{ stopColor: "var(--chip-2)" }} />
                  </linearGradient>
                </defs>
                {/* Circuit Pins */}
                {[30, 42, 54, 66].map((p) => (
                  <React.Fragment key={p}>
                    <rect x={p - 2} y="6" width="4" height="12" rx="2" fill="#38BDF8" className="dark:fill-[#00E5FF]" />
                    <rect x={p - 2} y="74" width="4" height="12" rx="2" fill="#38BDF8" className="dark:fill-[#00E5FF]" />
                    <rect x="6" y={p - 2} width="12" height="4" rx="2" fill="#38BDF8" className="dark:fill-[#00E5FF]" />
                    <rect x="74" y={p - 2} width="12" height="4" rx="2" fill="#38BDF8" className="dark:fill-[#00E5FF]" />
                  </React.Fragment>
                ))}
                {/* Outer Chip Frame */}
                <rect
                  x="16"
                  y="16"
                  width="60"
                  height="60"
                  rx="13"
                  fill={`url(#${chipGrad})`}
                  stroke="#BAE6FD"
                  strokeWidth="2.2"
                  className="dark:stroke-[#99F6FF]"
                />
                {/* Inner Dark Core */}
                <rect
                  x="23"
                  y="23"
                  width="46"
                  height="46"
                  rx="9"
                  fill="#062254"
                  className="dark:fill-[#03152E]"
                  opacity="0.92"
                />
                {/* AI Letters */}
                <text
                  x="46"
                  y="54"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="24"
                  fontWeight="800"
                  fontFamily="'Plus Jakarta Sans', system-ui, sans-serif"
                  letterSpacing="-0.5"
                  className="dark:fill-[#E0FDFF]"
                >
                  AI
                </text>
              </svg>
            </div>

            {/* Center Angled Modern Laptop Illustration */}
            <svg
              viewBox="0 0 600 400"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="relative z-10 h-full w-full drop-shadow-[0_28px_40px_rgba(13,71,161,0.24)] dark:drop-shadow-[0_24px_50px_rgba(0,229,255,0.24)]"
              role="img"
              aria-label="Modern laptop displaying AI financial analytics dashboard with rising growth chart"
            >
              <defs>
                <linearGradient id={screenGradId} x1="170" y1="80" x2="455" y2="290" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" style={{ stopColor: "var(--laptop-screen-1)" }} />
                  <stop offset="100%" style={{ stopColor: "var(--laptop-screen-2)" }} />
                </linearGradient>
                <linearGradient id={barGradId} x1="0" y1="270" x2="0" y2="145" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" style={{ stopColor: "var(--laptop-bar-1)" }} />
                  <stop offset="100%" style={{ stopColor: "var(--laptop-bar-2)" }} />
                </linearGradient>
                <linearGradient id={arrowGradId} x1="185" y1="255" x2="440" y2="115" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" style={{ stopColor: "var(--laptop-arrow-1)" }} />
                  <stop offset="100%" style={{ stopColor: "var(--laptop-arrow-2)" }} />
                </linearGradient>
              </defs>

              {/* Soft Ground Shadow */}
              <ellipse cx="290" cy="364" rx="225" ry="18" fill="#0B3B8C" opacity="0.22" className="dark:fill-[#00E5FF] dark:opacity-[0.16]" />

              {/* Laptop Lid Outer Frame (Slight 3D Perspective) */}
              <path
                d="M158 106 L466 84 C477 83 486 91 485 102 L470 296 C469 306 461 313 451 313 L172 302 C162 301 154 293 153 283 L147 119 C147 112 152 106 158 106 Z"
                fill="#E2EEFF"
                stroke="#B6D3FF"
                strokeWidth="3"
                className="dark:fill-[#0C2C54] dark:stroke-[#00E5FF]/70"
              />

              {/* Laptop Dark Inner Bezel */}
              <path
                d="M167 115 L458 95 C464 94 469 99 469 105 L455 289 C455 294 450 299 444 299 L179 289 C174 289 169 284 169 279 L161 124 C161 119 163 115 167 115 Z"
                fill="#071936"
                className="dark:fill-[#021124]"
              />

              {/* Screen Display */}
              <path
                d="M174 123 L452 104 L440 285 L182 277 Z"
                fill={`url(#${screenGradId})`}
              />

              {/* Subtle Screen Grid Lines */}
              <g opacity="0.18" stroke="#7DD3FC" strokeWidth="1">
                <line x1="178" y1="162" x2="448" y2="147" />
                <line x1="180" y1="201" x2="445" y2="191" />
                <line x1="181" y1="239" x2="442" y2="234" />
              </g>

              {/* Glowing Bars Inside Laptop Screen */}
              <g>
                <rect x="206" y="238" width="26" height="33" rx="4" fill={`url(#${barGradId})`} opacity="0.82" />
                <rect x="246" y="218" width="26" height="54" rx="4" fill={`url(#${barGradId})`} opacity="0.88" />
                <rect x="286" y="198" width="26" height="75" rx="4" fill={`url(#${barGradId})`} opacity="0.93" />
                <rect x="326" y="182" width="26" height="92" rx="4" fill={`url(#${barGradId})`} opacity="0.97" />
                <rect x="366" y="162" width="26" height="113" rx="4" fill={`url(#${barGradId})`} />
                <rect x="404" y="144" width="24" height="132" rx="4" fill="#38BDF8" className="dark:fill-[#00E5FF]" />
              </g>

              {/* Rising Trend Arrow Overlay on Screen */}
              <path
                d="M204 226 L262 198 L302 208 L368 152 L422 124"
                stroke={`url(#${arrowGradId})`}
                strokeWidth="7"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="animate-chart-draw"
              />
              <path
                d="M402 117 L430 119 L420 144 Z"
                fill="#A5F3FC"
                className="dark:fill-[#99F6FF]"
              />

              {/* Subtle Top Status Dots on Screen */}
              <circle cx="192" cy="135" r="3" fill="#38BDF8" opacity="0.8" />
              <circle cx="203" cy="134" r="3" fill="#00E5FF" opacity="0.8" />
              <circle cx="214" cy="133" r="3" fill="#A5F3FC" opacity="0.8" />

              {/* Laptop Base Deck (Perspective Keyboard Base) */}
              <path
                d="M153 295 L466 307 L512 332 C516 334 514 340 508 340 L108 326 C100 326 98 318 104 315 L153 295 Z"
                fill="#EDF4FF"
                stroke="#B6D3FF"
                strokeWidth="2.5"
                className="dark:fill-[#0D2E57] dark:stroke-[#00E5FF]/65"
              />
              {/* Front Metallic Edge of Laptop Base */}
              <path
                d="M104 323 L511 337 L509 346 C508 350 504 352 499 352 L113 338 C108 338 104 334 104 329 Z"
                fill="#C4DCFF"
                className="dark:fill-[#071D3B]"
              />
              {/* Glowing Rim Highlight */}
              <line
                x1="112"
                y1="326"
                x2="504"
                y2="339"
                stroke="#FFFFFF"
                strokeWidth="2"
                opacity="0.85"
                className="dark:stroke-[#00E5FF] dark:opacity-70"
              />
              {/* Trackpad Indent */}
              <path
                d="M270 320 L345 323 L355 331 L262 328 Z"
                fill="#D4E5FF"
                className="dark:fill-[#092447]"
              />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
