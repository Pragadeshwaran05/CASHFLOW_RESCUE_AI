"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Sparkles, X } from "lucide-react";

export type ModalState =
  | { kind: "closed" }
  | { kind: "auth"; mode: "login" | "signup" }
  | { kind: "info"; title: string; message: string };

interface AppModalProps {
  modal: ModalState;
  onClose: () => void;
  onSwitchAuthMode: (mode: "login" | "signup") => void;
}

export function AppModal({ modal, onClose, onSwitchAuthMode }: AppModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [businessName, setBusinessName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState("");

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (modal.kind !== "closed") {
      setSubmitted(false);
      setFormError("");
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [modal]);

  // Light dismiss when clicking outside modal content
  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) {
      onClose();
    }
  };

  const handleAuthSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (modal.kind === "auth" && modal.mode === "signup" && !businessName.trim()) {
      setFormError("Please enter your business name.");
      return;
    }
    if (!emailRegex.test(email.trim())) {
      setFormError("Please enter a valid work email address.");
      return;
    }
    if (password.length < 6) {
      setFormError("Password must be at least 6 characters.");
      return;
    }
    setFormError("");
    setSubmitted(true);
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={handleBackdropClick}
      className="app-modal"
      aria-modal="true"
    >
      {modal.kind !== "closed" && (
        <div className="relative rounded-2xl border border-blue-200 bg-white p-6 shadow-2xl dark:border-[#00E5FF]/50 dark:bg-[#061A35] dark:shadow-[0_0_40px_rgba(0,229,255,0.2)]">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-blue-100 text-[#4A607D] hover:bg-blue-50 hover:text-[#0B1C39] dark:border-cyan-400/30 dark:text-slate-300 dark:hover:bg-cyan-500/15 dark:hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>

          {modal.kind === "info" ? (
            <div>
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-[#0D6EFD] dark:bg-[#00E5FF]/15 dark:text-[#00E5FF]">
                <Sparkles className="h-5 w-5" />
              </div>
              <h3 className="mt-3 text-xl font-extrabold text-[#0B1C39] dark:text-white">
                {modal.title}
              </h3>
              <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#4A607D] dark:text-slate-300">
                {modal.message}
              </p>
              <div className="mt-6 flex justify-end">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-lg bg-[#0D6EFD] px-5 py-2.5 text-[14px] font-bold text-white hover:bg-[#0B5ED7] dark:bg-[#00E5FF] dark:text-[#021226] dark:hover:bg-[#38EDFF] cursor-pointer"
                >
                  Got it
                </button>
              </div>
            </div>
          ) : submitted ? (
            <div className="text-center py-4">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 dark:bg-[#00E5FF]/20 dark:text-[#00E5FF]">
                <CheckCircle2 className="h-7 w-7" />
              </div>
              <h3 className="mt-3 text-xl font-extrabold text-[#0B1C39] dark:text-white">
                {modal.mode === "login" ? "Welcome back" : "Account Ready"}
              </h3>
              <p className="mt-2 text-[14px] text-[#4A607D] dark:text-slate-300">
                {modal.mode === "login"
                  ? "Demo preview verified. Redirecting you to your financial dashboard."
                  : "Your CashFlow Rescue AI workspace preview has been prepared."}
              </p>
              <Link
                href="/dashboard"
                onClick={onClose}
                className="mt-6 inline-flex items-center gap-1.5 rounded-lg bg-[#0D6EFD] px-5 py-2.5 text-[14px] font-bold text-white hover:brightness-105 dark:bg-[#00E5FF] dark:text-[#021226] cursor-pointer"
              >
                Open Dashboard
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ) : (
            <div>
              <h3 className="text-xl font-extrabold text-[#0B1C39] dark:text-white">
                {modal.mode === "login"
                  ? "Login to CashFlow Rescue AI"
                  : "Get Started with CashFlow Rescue AI"}
              </h3>
              <p className="mt-1 text-[13.5px] text-[#4A607D] dark:text-slate-300">
                {modal.mode === "login"
                  ? "Access your live cash flow forecasts and risk alerts."
                  : "Create your workspace to start tracking business finances with AI."}
              </p>

              <form onSubmit={handleAuthSubmit} noValidate className="mt-5 space-y-3.5">
                {modal.mode === "signup" && (
                  <div>
                    <label
                      htmlFor="modal-business"
                      className="block text-[12.5px] font-semibold text-[#1E3354] dark:text-slate-200 mb-1"
                    >
                      Business Name
                    </label>
                    <input
                      id="modal-business"
                      type="text"
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      placeholder="e.g. Acme Distributors"
                      className="w-full rounded-lg border border-blue-200 bg-white px-3.5 py-2.5 text-[14px] text-[#0B1C39] focus:border-[#0D6EFD] focus:outline-none focus:ring-2 focus:ring-[#0D6EFD]/20 dark:border-cyan-400/35 dark:bg-[#04142B] dark:text-white dark:focus:border-[#00E5FF]"
                    />
                  </div>
                )}

                <div>
                  <label
                    htmlFor="modal-email"
                    className="block text-[12.5px] font-semibold text-[#1E3354] dark:text-slate-200 mb-1"
                  >
                    Email Address
                  </label>
                  <input
                    id="modal-email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full rounded-lg border border-blue-200 bg-white px-3.5 py-2.5 text-[14px] text-[#0B1C39] focus:border-[#0D6EFD] focus:outline-none focus:ring-2 focus:ring-[#0D6EFD]/20 dark:border-cyan-400/35 dark:bg-[#04142B] dark:text-white dark:focus:border-[#00E5FF]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="modal-password"
                    className="block text-[12.5px] font-semibold text-[#1E3354] dark:text-slate-200 mb-1"
                  >
                    Password
                  </label>
                  <input
                    id="modal-password"
                    type="password"
                    autoComplete={modal.mode === "login" ? "current-password" : "new-password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full rounded-lg border border-blue-200 bg-white px-3.5 py-2.5 text-[14px] text-[#0B1C39] focus:border-[#0D6EFD] focus:outline-none focus:ring-2 focus:ring-[#0D6EFD]/20 dark:border-cyan-400/35 dark:bg-[#04142B] dark:text-white dark:focus:border-[#00E5FF]"
                  />
                </div>

                {formError && (
                  <p role="alert" className="text-[12.5px] font-medium text-rose-600 dark:text-rose-400">
                    {formError}
                  </p>
                )}

                <button
                  type="submit"
                  className="mt-2 inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-[#0D6EFD] to-[#1A8CFF] py-2.5 text-[14.5px] font-bold text-white shadow-md hover:brightness-105 dark:from-[#00E5FF] dark:to-[#00B8D9] dark:text-[#021226] cursor-pointer"
                >
                  {modal.mode === "login" ? "Login" : "Create Free Account"}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>

              <p className="mt-4 text-center text-[13px] text-[#4A607D] dark:text-slate-300">
                {modal.mode === "login" ? (
                  <>
                    New to CashFlow Rescue AI?{" "}
                    <button
                      type="button"
                      onClick={() => onSwitchAuthMode("signup")}
                      className="font-bold text-[#0D6EFD] hover:underline dark:text-[#00E5FF] cursor-pointer"
                    >
                      Get Started
                    </button>
                  </>
                ) : (
                  <>
                    Already have an account?{" "}
                    <button
                      type="button"
                      onClick={() => onSwitchAuthMode("login")}
                      className="font-bold text-[#0D6EFD] hover:underline dark:text-[#00E5FF] cursor-pointer"
                    >
                      Login
                    </button>
                  </>
                )}
              </p>
            </div>
          )}
        </div>
      )}
    </dialog>
  );
}
