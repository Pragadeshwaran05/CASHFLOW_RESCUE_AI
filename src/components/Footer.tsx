"use client";

import React, { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { BrandLogo } from "./BrandLogo";

interface FooterProps {
  onOpenInfo: (title: string, message: string) => void;
}

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "Features", href: "#features" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const supportLinks = [
  {
    label: "Help Center",
    message:
      "Our Help Center provides step-by-step guidance for connecting financial spreadsheets, configuring risk alert thresholds, and interpreting AI cash flow forecasts.",
  },
  {
    label: "User Guide",
    message:
      "Start with connecting your business profile, importing monthly sales and expense logs, and reviewing the automated 90-day cash flow projection inside your dashboard.",
  },
  {
    label: "FAQs",
    message:
      "CashFlow Rescue AI works for small and medium-sized businesses of all types. Your financial data stays encrypted, and early risk alerts trigger automatically when margins narrow.",
  },
];

const legalLinks = [
  {
    label: "Privacy Policy",
    message:
      "We encrypt all business financial records in transit and at rest. CashFlow Rescue AI never sells or shares your company metrics with third parties.",
  },
  {
    label: "Terms of Service",
    message:
      "By using CashFlow Rescue AI, you receive automated forecasting and analytics designed to support business decisions. All forecasts are advisory indicators.",
  },
  {
    label: "Refund Policy",
    message:
      "Paid plans include a 14-day satisfaction guarantee. Contact our billing team within 14 days of renewal for a prompt full refund.",
  },
];

export function Footer({ onOpenInfo }: FooterProps) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = email.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    if (!trimmed) {
      setError("Please enter your email address.");
      setSubscribed(false);
      return;
    }
    if (!emailRegex.test(trimmed)) {
      setError("Please enter a valid email address.");
      setSubscribed(false);
      return;
    }

    setError("");
    setSubscribed(true);
    setEmail("");
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <footer
      id="contact"
      className="border-t border-blue-200/70 bg-white dark:border-cyan-500/20 dark:bg-[#020B1C] theme-surface"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 pt-12 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-6">
          {/* Brand Column */}
          <div className="lg:col-span-3">
            <a
              href="#home"
              onClick={(e) => handleNavClick(e, "#home")}
              aria-label="CashFlow Rescue AI Home"
            >
              <BrandLogo />
            </a>
            <p className="mt-3.5 text-[13.5px] leading-relaxed text-[#4A607D] dark:text-slate-300 max-w-[260px]">
              AI-Powered Financial Management for Small and Medium Businesses.
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-[14.5px] font-bold text-[#0B1C39] dark:text-white">
              Quick Links
            </h3>
            <ul className="mt-3.5 space-y-2.5 text-[13.5px]">
              {quickLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className="text-[#4A607D] hover:text-[#0D6EFD] dark:text-slate-300 dark:hover:text-[#00E5FF] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div className="lg:col-span-2">
            <h3 className="text-[14.5px] font-bold text-[#0B1C39] dark:text-white">
              Support
            </h3>
            <ul className="mt-3.5 space-y-2.5 text-[13.5px]">
              {supportLinks.map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={() => onOpenInfo(item.label, item.message)}
                    className="text-left text-[#4A607D] hover:text-[#0D6EFD] dark:text-slate-300 dark:hover:text-[#00E5FF] transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div className="lg:col-span-2">
            <h3 className="text-[14.5px] font-bold text-[#0B1C39] dark:text-white">
              Legal
            </h3>
            <ul className="mt-3.5 space-y-2.5 text-[13.5px]">
              {legalLinks.map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={() => onOpenInfo(item.label, item.message)}
                    className="text-left text-[#4A607D] hover:text-[#0D6EFD] dark:text-slate-300 dark:hover:text-[#00E5FF] transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Stay Updated Newsletter */}
          <div className="lg:col-span-3">
            <h3 className="text-[14.5px] font-bold text-[#0B1C39] dark:text-white">
              Stay Updated
            </h3>
            <p className="mt-2.5 text-[13px] leading-relaxed text-[#4A607D] dark:text-slate-300">
              Get the latest updates and tips on business finance and AI.
            </p>
            <form onSubmit={handleSubmit} noValidate className="mt-3.5">
              <div className="flex overflow-hidden rounded-lg border border-blue-200 bg-white focus-within:border-[#0D6EFD] focus-within:ring-2 focus-within:ring-[#0D6EFD]/20 dark:border-cyan-400/35 dark:bg-[#061A35] dark:focus-within:border-[#00E5FF] dark:focus-within:ring-[#00E5FF]/20 transition-all">
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError("");
                    if (subscribed) setSubscribed(false);
                  }}
                  placeholder="Enter your email"
                  autoComplete="email"
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? "newsletter-error" : undefined}
                  className="w-full min-w-0 bg-transparent px-3.5 py-2.5 text-[13.5px] text-[#0B1C39] placeholder:text-slate-400 focus:outline-none dark:text-white dark:placeholder:text-slate-400"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                  className="inline-flex shrink-0 items-center justify-center gap-1.5 bg-[#0D6EFD] px-3.5 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#0B5ED7] dark:bg-[#00E5FF] dark:text-[#021226] dark:hover:bg-[#38EDFF] cursor-pointer"
                >
                  <span className="hidden sm:inline lg:hidden xl:inline">Subscribe</span>
                  <Send className="h-3.5 w-3.5" strokeWidth={2.3} />
                </button>
              </div>
              {error && (
                <p
                  id="newsletter-error"
                  role="alert"
                  className="mt-2 text-[12px] font-medium text-rose-600 dark:text-rose-400"
                >
                  {error}
                </p>
              )}
              {subscribed && (
                <p
                  role="status"
                  className="mt-2 inline-flex items-center gap-1.5 text-[12px] font-medium text-emerald-600 dark:text-[#2DD4BF]"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                  Thanks for subscribing! We will keep you updated.
                </p>
              )}
            </form>
          </div>
        </div>

        {/* Bottom Copyright Bar — strictly no social media icons */}
        <div className="mt-10 border-t border-blue-100 pt-5 dark:border-cyan-500/15 flex flex-col sm:flex-row items-center justify-between gap-2 text-[13px] text-[#4A607D] dark:text-slate-400">
          <p>© 2026 CashFlow Rescue AI. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
