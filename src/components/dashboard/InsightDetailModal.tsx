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
        <div className="relative rounded-2xl border border-[var(--border-color)] bg-[var(--card-background)] p-6 text-[var(--text-primary)] shadow-2xl">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close insight details"
            className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-color)] text-[var(--text-secondary)] hover:bg-[var(--hover-surface)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>

          <div className="flex items-start gap-3">
            <span
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
              style={{
                backgroundColor: "var(--badge-warning-bg)",
                color: "var(--warning-color)",
              }}
            >
              <AlertTriangle className="h-5.5 w-5.5" />
            </span>
            <div>
              <span className="inline-flex items-center gap-1 rounded-full bg-[var(--active-surface)] px-2.5 py-0.5 text-[11px] font-bold text-[var(--primary-color)]">
                <Sparkles className="h-3 w-3" />
                AI Deep Dive • {businessName}
              </span>
              <h3 className="mt-1.5 text-[20px] font-extrabold text-[var(--text-primary)] leading-snug">
                {insight.title}
              </h3>
            </div>
          </div>

          <p className="mt-3 text-[14px] leading-relaxed text-[var(--text-secondary)]">
            {insight.summary}
          </p>

          <div
            className="mt-3 rounded-xl px-3.5 py-2.5 text-[13px] font-semibold"
            style={{
              backgroundColor: "var(--badge-warning-bg)",
              color: "var(--warning-color)",
            }}
          >
            Estimated Impact: {insight.impact}
          </div>

          <h4 className="mt-5 text-[12.5px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
            Primary Cost Drivers
          </h4>
          <ul className="mt-2.5 space-y-2">
            {insight.drivers.map((d) => (
              <li
                key={d.label}
                className="flex items-start justify-between gap-3 rounded-xl border border-[var(--border-color)] bg-[var(--form-background)] p-3"
              >
                <div>
                  <p className="text-[13.5px] font-bold text-[var(--text-primary)]">
                    {d.label}
                  </p>
                  <p className="mt-0.5 text-[12px] text-[var(--text-secondary)]">
                    {d.note}
                  </p>
                </div>
                <span
                  className="shrink-0 rounded-md px-2 py-0.5 text-[11.5px] font-bold"
                  style={{
                    backgroundColor: "var(--badge-error-bg)",
                    color: "var(--error-color)",
                  }}
                >
                  {d.delta}
                </span>
              </li>
            ))}
          </ul>

          <h4 className="mt-5 text-[12.5px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
            Suggested Action Plan
          </h4>
          <ul className="mt-2 space-y-1.5">
            {insight.nextSteps.map((step) => (
              <li
                key={step}
                className="flex items-start gap-2 text-[13px] text-[var(--text-primary)]"
              >
                <CheckCircle2
                  className="h-4 w-4 shrink-0 mt-0.5"
                  style={{ color: "var(--success-color)" }}
                />
                <span>{step}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-[var(--input-border)] bg-[var(--form-background)] px-4 py-2 text-[13.5px] font-semibold text-[var(--text-primary)] hover:bg-[var(--hover-surface)] cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => {
                onApplyPlan();
                onClose();
              }}
              className="rounded-xl bg-[var(--primary-color)] px-4.5 py-2 text-[13.5px] font-bold text-white dark:text-[#071426] shadow-sm hover:brightness-105 cursor-pointer"
            >
              Go to AI Recommendations
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
