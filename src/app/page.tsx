"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { FeaturesSection } from "@/components/FeaturesSection";
import { HowItWorks } from "@/components/HowItWorks";
import { DashboardPreview } from "@/components/DashboardPreview";
import { BenefitsSection } from "@/components/BenefitsSection";
import { CTASection } from "@/components/CTASection";
import { Footer } from "@/components/Footer";
import { AppModal, ModalState } from "@/components/AppModal";

const featureDetails: Record<string, string> = {
  "Cash Flow Forecasting":
    "Analyze historical inflows and outflows to generate 30-, 60-, and 90-day AI cash flow projections so you can plan working capital with confidence.",
  "Risk Prediction":
    "Continuously monitor liquidity ratios, expense spikes, and overdue receivables to receive early risk alerts before cash shortfalls occur.",
  "Sales Analytics":
    "Break down revenue trends by month, product line, and customer segment to uncover your strongest growth drivers.",
  "Expense Tracking":
    "Automatically categorize operational spending and flag recurring or unnecessary costs eroding your profit margin.",
};

export default function HomePage() {
  const [modal, setModal] = useState<ModalState>({ kind: "closed" });

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F9FF] dark:bg-[#020D20] theme-surface">
      <Navbar
        onOpenAuth={(mode) => setModal({ kind: "auth", mode })}
      />

      <main className="flex-1">
        <HeroSection
          onGetStarted={() => setModal({ kind: "auth", mode: "signup" })}
        />

        <FeaturesSection
          onSelectFeature={(title) =>
            setModal({
              kind: "info",
              title,
              message:
                featureDetails[title] ??
                "Explore AI-powered financial insights built for small and medium businesses.",
            })
          }
        />

        <HowItWorks />

        <DashboardPreview />

        <BenefitsSection />

        <CTASection
          onStart={() => setModal({ kind: "auth", mode: "signup" })}
        />
      </main>

      <Footer
        onOpenInfo={(title, message) =>
          setModal({ kind: "info", title, message })
        }
      />

      <AppModal
        modal={modal}
        onClose={() => setModal({ kind: "closed" })}
        onSwitchAuthMode={(mode) => setModal({ kind: "auth", mode })}
      />
    </div>
  );
}
