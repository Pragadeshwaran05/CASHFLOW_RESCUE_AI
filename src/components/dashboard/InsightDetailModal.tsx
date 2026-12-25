"use client";

import React, { useEffect, useRef } from "react";
import { AlertTriangle, CheckCircle2, Sparkles, X } from "lucide-react";
import { InsightDetail } from "@/data/dashboardData";

interface InsightDetailModalProps {
  open: boolean;
  insight: InsightDetail;
  businessName: string;
  onClose: () => void;
  onApplyPlan: () => void;
}

export function InsightDetailModal({
  open,
  insight,
  businessName,
  onClose,
  onApplyPlan,
}: InsightDetailModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      className="app-modal max-w-[540px]"
      aria-modal="true"
    >
      {open && (
        <div className="relative rounded-2xl border border-[#CFE0FB] bg-white p-6 shadow-2xl dark:border-[#1E4E85] dark:bg-[#0D213B]">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close insight details"
            className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-blue-100 text-[#4B6186] hover:bg-blue-50 dark:border-[#1E4E85] dark:text-slate-300 dark:hover:bg-[#16365E] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>

          <div className="flex items-start gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-500 dark:bg-amber-500/20 dark:text-amber-400">
              <AlertTriangle className="h-5.5 w-5.5" />
            </span>
            <div>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#EAF2FF] px-2.5 py-0.5 text-[11px] font-bold text-[#1264E8] dark:bg-[#16365E] dark:text-[#00D9FF]">
                <Sparkles className="h-3 w-3" />
                AI Deep Dive • {businessName}
              </span>
              <h3 className="mt-1.5 text-[20px] font-extrabold text-[#101B46] dark:text-white leading-snug">
                {insight.title}
              </h3>
            </div>
          </div>

          <p className="mt-3 text-[14px] leading-relaxed text-[#425A7D] dark:text-[#BCD0E8]">
            {insight.summary}
          </p>

          <div className="mt-3 rounded-xl border border-amber-200 bg-amber-50/70 px-3.5 py-2.5 text-[13px] font-semibold text-amber-800 dark:border-amber-500/35 dark:bg-amber-500/12 dark:text-amber-300">
            Estimated Impact: {insight.impact}
          </div>

          <h4 className="mt-5 text-[13px] font-bold uppercase tracking-wider text-[#566A8F] dark:text-[#8FB0D8]">
            Primary Cost Drivers
          </h4>
          <ul className="mt-2.5 space-y-2">
            {insight.drivers.map((d) => (
              <li
                key={d.label}
                className="flex items-start justify-between gap-3 rounded-xl border border-[#E4EEFC] bg-[#F6FAFF] p-3 dark:border-[#1D406D] dark:bg-[#102640]"
              >
                <div>
                  <p className="text-[13.5px] font-bold text-[#101B46] dark:text-white">
                    {d.label}
                  </p>
                  <p className="mt-0.5 text-[12px] text-[#4B6186] dark:text-[#A9C2DF]">
                    {d.note}
                  </p>
                </div>
                <span className="shrink-0 rounded-md bg-rose-100 px-2 py-0.5 text-[11.5px] font-bold text-rose-600 dark:bg-rose-500/20 dark:text-rose-300">
                  {d.delta}
                </span>
              </li>
            ))}
          </ul>

          <h4 className="mt-5 text-[13px] font-bold uppercase tracking-wider text-[#566A8F] dark:text-[#8FB0D8]">
            Suggested Action Plan
          </h4>
          <ul className="mt-2 space-y-1.5">
            {insight.nextSteps.map((step) => (
              <li
                key={step}
                className="flex items-start gap-2 text-[13px] text-[#1E2E52] dark:text-[#DCE8F8]"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500 dark:text-[#22E89B] mt-0.5" />
                <span>{step}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-[#CFE0FB] px-4 py-2 text-[13.5px] font-semibold text-[#3B527A] hover:bg-[#F4F8FF] dark:border-[#245084] dark:text-slate-200 dark:hover:bg-[#143054] cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => {
                onApplyPlan();
                onClose();
              }}
              className="rounded-xl bg-gradient-to-r from-[#1264E8] to-[#2094F3] px-4.5 py-2 text-[13.5px] font-bold text-white shadow-md hover:brightness-105 dark:from-[#0EA5E9] dark:to-[#00D9FF] dark:text-[#041428] cursor-pointer"
            >
              Go to AI Recommendations
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
