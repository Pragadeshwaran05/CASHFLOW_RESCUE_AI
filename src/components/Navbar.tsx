"use client";

import React, { useEffect, useState } from "react";
import { ArrowRight, Menu, Moon, Sun, X } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { useTheme } from "./ThemeProvider";

interface NavbarProps {
  onOpenAuth: (mode: "login" | "signup") => void;
}

const navLinks = [
  { label: "Home", href: "#home", id: "home" },
  { label: "Features", href: "#features", id: "features" },
  { label: "About", href: "#about", id: "about" },
  { label: "Contact", href: "#contact", id: "contact" },
];

export function Navbar({ onOpenAuth }: NavbarProps) {
  const { theme, toggleTheme, mounted } = useTheme();
  const [activeId, setActiveId] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 14);
      const scrollPos = window.scrollY + 150;
      let current = "home";
      for (const link of navLinks) {
        const el = document.getElementById(link.id);
        if (el && el.offsetTop <= scrollPos) {
          current = link.id;
        }
      }
      setActiveId(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isDark = mounted ? theme === "dark" : false;

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string, id: string) => {
    e.preventDefault();
    setActiveId(id);
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full theme-surface ${
        scrolled
          ? "bg-white/90 dark:bg-[#020D20]/88 backdrop-blur-xl border-b border-blue-200/70 dark:border-cyan-400/20 shadow-[0_8px_30px_rgba(13,71,161,0.08)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.45)]"
          : "bg-white/80 dark:bg-[#020D20]/80 backdrop-blur-md border-b border-blue-100/80 dark:border-cyan-500/15"
      }`}
    >
      <div className="mx-auto flex h-[74px] max-w-[1280px] items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left Logo */}
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, "#home", "home")}
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:focus-visible:ring-cyan-400 rounded-lg"
          aria-label="CashFlow Rescue AI Home"
        >
          <BrandLogo />
        </a>

        {/* Center Nav Links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1.5">
          {navLinks.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href, link.id)}
                className={`px-4 py-2 rounded-lg text-[14.5px] font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:focus-visible:ring-cyan-400 ${
                  isActive
                    ? "bg-[#E7F1FF] text-[#0D6EFD] shadow-[inset_0_0_0_1px_rgba(13,110,253,0.12)] dark:bg-[#082444] dark:text-[#00E5FF] dark:shadow-[inset_0_0_0_1px_rgba(0,229,255,0.4),0_0_14px_rgba(0,229,255,0.18)]"
                    : "text-[#1E3354] hover:text-[#0D6EFD] hover:bg-blue-50/70 dark:text-slate-200 dark:hover:text-[#00E5FF] dark:hover:bg-cyan-500/10"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          {/* Pill Sun/Moon Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            role="switch"
            aria-checked={isDark}
            aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
            title={isDark ? "Switch to light theme" : "Switch to dark theme"}
            className="relative inline-flex h-[36px] w-[72px] shrink-0 cursor-pointer items-center justify-between rounded-full border border-blue-200/90 bg-[#EDF4FF] p-1 transition-all duration-300 hover:border-blue-400 dark:border-cyan-400/40 dark:bg-[#061A35] dark:hover:border-cyan-300 dark:shadow-[0_0_14px_rgba(0,229,255,0.16)] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:focus-visible:ring-cyan-400"
          >
            {/* Sliding Active Pill */}
            <span
              aria-hidden="true"
              className={`absolute top-[3px] left-[3px] h-[28px] w-[30px] rounded-full transition-transform duration-300 ease-out ${
                isDark
                  ? "translate-x-[34px] bg-gradient-to-br from-[#00E5FF] to-[#0099CC] shadow-[0_0_12px_rgba(0,229,255,0.65)]"
                  : "translate-x-0 bg-white shadow-[0_2px_6px_rgba(13,110,253,0.22)]"
              }`}
            />
            <span className="relative z-10 flex h-[28px] w-[30px] items-center justify-center">
              <Sun
                className={`h-[15px] w-[15px] transition-colors ${
                  isDark ? "text-slate-400" : "text-[#0D6EFD]"
                }`}
                strokeWidth={2.2}
              />
            </span>
            <span className="relative z-10 flex h-[28px] w-[30px] items-center justify-center">
              <Moon
                className={`h-[14px] w-[14px] transition-colors ${
                  isDark ? "text-[#020D20]" : "text-[#3B6496]"
                }`}
                strokeWidth={2.3}
              />
            </span>
          </button>

          {/* Login Button */}
          <button
            type="button"
            onClick={() => onOpenAuth("login")}
            className="hidden sm:inline-flex items-center justify-center rounded-lg border border-blue-200 bg-white px-4 py-2 text-[14px] font-semibold text-[#0B1C39] transition-all duration-200 hover:border-[#0D6EFD] hover:text-[#0D6EFD] hover:bg-blue-50/50 dark:border-slate-500/60 dark:bg-[#061A35]/80 dark:text-white dark:hover:border-[#00E5FF] dark:hover:text-[#00E5FF] dark:hover:bg-cyan-500/10 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:focus-visible:ring-cyan-400"
          >
            Login
          </button>

          {/* Get Started Button */}
          <button
            type="button"
            onClick={() => onOpenAuth("signup")}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#0D6EFD] to-[#1A8CFF] px-4.5 py-2 text-[14px] font-bold text-white shadow-[0_6px_18px_rgba(13,110,253,0.3)] transition-all duration-200 hover:brightness-105 hover:-translate-y-[1px] active:translate-y-0 dark:from-[#00E5FF] dark:to-[#00B8D9] dark:text-[#021226] dark:shadow-[0_0_20px_rgba(0,229,255,0.42)] dark:hover:shadow-[0_0_26px_rgba(0,229,255,0.62)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:focus-visible:ring-cyan-400"
          >
            Get Started
            <ArrowRight className="h-4 w-4" strokeWidth={2.4} />
          </button>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex md:hidden h-9 w-9 items-center justify-center rounded-lg border border-blue-200 bg-white text-[#0B1C39] dark:border-cyan-400/35 dark:bg-[#061A35] dark:text-white cursor-pointer"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-blue-100 bg-white/98 px-4 pb-5 pt-3 shadow-lg dark:border-cyan-500/20 dark:bg-[#04142B]/98 backdrop-blur-xl">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1.5">
            {navLinks.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href, link.id)}
                  className={`rounded-lg px-4 py-2.5 text-[15px] font-semibold transition-colors ${
                    isActive
                      ? "bg-[#E7F1FF] text-[#0D6EFD] dark:bg-[#082444] dark:text-[#00E5FF]"
                      : "text-[#1E3354] hover:bg-blue-50 dark:text-slate-200 dark:hover:bg-cyan-500/10"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>
          <div className="mt-4 flex flex-col gap-2.5 border-t border-blue-100 pt-4 dark:border-cyan-500/20">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenAuth("login");
              }}
              className="w-full rounded-lg border border-blue-200 bg-white py-2.5 text-[14.5px] font-semibold text-[#0B1C39] dark:border-slate-500/60 dark:bg-[#061A35] dark:text-white cursor-pointer"
            >
              Login
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenAuth("signup");
              }}
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-[#0D6EFD] to-[#1A8CFF] py-2.5 text-[14.5px] font-bold text-white dark:from-[#00E5FF] dark:to-[#00B8D9] dark:text-[#021226] cursor-pointer"
            >
              Get Started
              <ArrowRight className="h-4 w-4" strokeWidth={2.4} />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
