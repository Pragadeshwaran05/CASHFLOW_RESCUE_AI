"use client";

import React, { useId } from "react";

interface BrandLogoProps {
  compact?: boolean;
  className?: string;
}

export function BrandLogo({ compact = false, className = "" }: BrandLogoProps) {
  const gradId = useId();
  const arrowId = useId();

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width={compact ? 30 : 38}
        height={compact ? 30 : 38}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient id={gradId} x1="4" y1="36" x2="36" y2="8" gradientUnits="userSpaceOnUse">
            <stop offset="0%" style={{ stopColor: "var(--logo-bar-1)" }} />
            <stop offset="100%" style={{ stopColor: "var(--logo-bar-2)" }} />
          </linearGradient>
          <linearGradient id={arrowId} x1="4" y1="22" x2="37" y2="6" gradientUnits="userSpaceOnUse">
            <stop offset="0%" style={{ stopColor: "var(--logo-arrow-1)" }} />
            <stop offset="100%" style={{ stopColor: "var(--logo-arrow-2)" }} />
          </linearGradient>
        </defs>
        {/* Rising Bars */}
        <rect x="4" y="25" width="6.2" height="11" rx="2" fill={`url(#${gradId})`} opacity="0.92" />
        <rect x="13" y="20" width="6.2" height="16" rx="2" fill={`url(#${gradId})`} />
        <rect x="22" y="15" width="6.2" height="21" rx="2" fill={`url(#${gradId})`} />
        {/* Upward Growth Arrow */}
        <path
          d="M4 20.5C11.5 18 20.5 13 31 6.5"
          stroke={`url(#${arrowId})`}
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="M26.5 5.5L34.5 5.2L32.8 13"
          fill={`url(#${arrowId})`}
        />
      </svg>
      <span className={`flex flex-col leading-[1.06] ${compact ? "text-[13px]" : "text-[17px]"}`}>
        <span className="font-extrabold tracking-tight text-[#0B1C39] dark:text-white">
          CashFlow
        </span>
        <span className="font-bold tracking-tight text-[#0D6EFD] dark:text-[#00E5FF]">
          Rescue AI
        </span>
      </span>
    </span>
  );
}
