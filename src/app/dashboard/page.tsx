import type { Metadata } from "next";
import { DashboardShell } from "@/components/dashboard/DashboardShell";

export const metadata: Metadata = {
  title: "Dashboard — CashFlow Rescue AI",
  description:
    "Real-time business financial health, sales vs expenses analytics, AI cash flow forecasts, and early risk alerts.",
};

export default function DashboardPage() {
  return <DashboardShell />;
}
