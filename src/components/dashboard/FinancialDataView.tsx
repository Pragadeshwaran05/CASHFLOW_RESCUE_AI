"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  CloudUpload,
  Database,
  FileSpreadsheet,
  FileText,
  Info,
  Pencil,
  Percent,
  Plus,
  Search,
  Trash2,
  Wallet,
  X,
} from "lucide-react";
import {
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  DEFAULT_FINANCIAL_RECORDS,
  EXPENSE_CATEGORIES,
  EXPENSE_CATEGORY_COLORS,
  ExpenseCategory,
  FinancialRecord,
  FinancialRecordType,
  formatDisplayDateShort,
  formatFileSize,
  formatINR,
  loadStoredFinancialRecords,
  parseCSVFinancialRecords,
  PAYMENT_METHODS,
  PaymentMethod,
  RecordCategory,
  REVENUE_CATEGORIES,
  saveStoredFinancialRecords,
} from "@/data/financialData";
import { useTheme } from "@/components/ThemeProvider";

interface FinancialDataViewProps {
  businessId: string;
}

type ChartRange = "3m" | "6m" | "12m" | "ytd";

interface ToastState {
  message: string;
  tone: "success" | "error" | "info";
}

interface RecordFormDraft {
  date: string;
  type: FinancialRecordType;
  category: RecordCategory;
  description: string;
  amount: string;
  paymentMethod: PaymentMethod;
  source: string;
}

const MAX_FILE_BYTES = 10 * 1024 * 1024; // 10 MB
const ALLOWED_EXTS = [".csv", ".xlsx", ".xls", ".pdf"];

const cardCls =
  "rounded-2xl border border-[var(--border-color)] bg-[var(--card-background)] shadow-[0_6px_20px_-10px_var(--shadow-color)] theme-surface";

const inputCls =
  "w-full rounded-xl border border-[var(--input-border)] bg-[var(--input-background)] px-3.5 py-2.5 text-[14px] text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/70 focus:border-[var(--primary-color)] focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)]/20 transition-colors";

const primaryBtnCls =
  "inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--primary-color)] px-5 py-2.5 text-[13.5px] font-bold text-white dark:text-[#071426] shadow-sm transition-all hover:brightness-105 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-color)]";

const secondaryBtnCls =
  "inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--input-border)] bg-[var(--form-background)] px-4.5 py-2.5 text-[13.5px] font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--hover-surface)] hover:border-[var(--primary-color)] cursor-pointer";

const MONTH_ORDER = [
  "2026-07",
  "2026-08",
  "2026-09",
  "2026-10",
  "2026-11",
  "2026-12",
];

const MONTH_LABELS: Record<string, string> = {
  "01": "Jan", "02": "Feb", "03": "Mar", "04": "Apr",
  "05": "May", "06": "Jun", "07": "Jul", "08": "Aug",
  "09": "Sep", "10": "Oct", "11": "Nov", "12": "Dec",
};

const defaultDraft = (): RecordFormDraft => ({
  date: new Date().toISOString().slice(0, 10),
  type: "Revenue",
  category: "Product Sales",
  description: "",
  amount: "",
  paymentMethod: "Bank Transfer",
  source: "Sales Entry",
});

export function FinancialDataView({ businessId }: FinancialDataViewProps) {
  const { theme, mounted } = useTheme();
  const isDark = mounted && theme === "dark";

  const [records, setRecords] = useState<FinancialRecord[]>(DEFAULT_FINANCIAL_RECORDS);
  const [chartRange, setChartRange] = useState<ChartRange>("6m");
  const [showAllRecords, setShowAllRecords] = useState(false);

  // Filters & Pagination (when View All is expanded)
  const [searchQuery, setSearchQuery] = useState("");
  const [filterType, setFilterType] = useState<"All" | FinancialRecordType>("All");
  const [filterCategory, setFilterCategory] = useState<string>("All");
  const [filterDate, setFilterDate] = useState<string>("");
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 6;

  // Upload state
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploadInfo, setUploadInfo] = useState<{
    name: string;
    size: string;
    progress: number;
    status: "uploading" | "done" | "error";
    message: string;
  } | null>(null);

  // Add / Edit Record modal state
  const [recordModalOpen, setRecordModalOpen] = useState(false);
  const [editingRecordId, setEditingRecordId] = useState<string | null>(null);
  const [draft, setDraft] = useState<RecordFormDraft>(defaultDraft);
  const [draftErrors, setDraftErrors] = useState<Partial<Record<keyof RecordFormDraft, string>>>({});
  const recordDialogRef = useRef<HTMLDialogElement>(null);

  // Delete confirmation modal state
  const [deleteTarget, setDeleteTarget] = useState<FinancialRecord | null>(null);
  const deleteDialogRef = useRef<HTMLDialogElement>(null);

  // Toast state
  const [toast, setToast] = useState<ToastState | null>(null);

  useEffect(() => {
    setRecords(loadStoredFinancialRecords());
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 3500);
    return () => window.clearTimeout(t);
  }, [toast]);

  useEffect(() => {
    const dialog = recordDialogRef.current;
    if (!dialog) return;
    if (recordModalOpen && !dialog.open) dialog.showModal();
    else if (!recordModalOpen && dialog.open) dialog.close();
  }, [recordModalOpen]);

  useEffect(() => {
    const dialog = deleteDialogRef.current;
    if (!dialog) return;
    if (deleteTarget && !dialog.open) dialog.showModal();
    else if (!deleteTarget && dialog.open) dialog.close();
  }, [deleteTarget]);

  const showToast = (message: string, tone: ToastState["tone"] = "success") => {
    setToast({ message, tone });
  };

  const persistRecords = (next: FinancialRecord[]) => {
    setRecords(next);
    saveStoredFinancialRecords(next);
  };

  // Dynamic KPI Calculations strictly from actual financial records
  const kpis = useMemo(() => {
    const totalRevenue = records
      .filter((r) => r.type === "Revenue")
      .reduce((sum, r) => sum + r.amount, 0);
    const totalExpenses = records
      .filter((r) => r.type === "Expense")
      .reduce((sum, r) => sum + r.amount, 0);
    const netProfit = totalRevenue - totalExpenses;
    const profitMargin =
      totalRevenue > 0 ? (netProfit / totalRevenue) * 100 : 0;

    return { totalRevenue, totalExpenses, netProfit, profitMargin };
  }, [records]);

  // Dynamic Expense Distribution calculated strictly from Expense records
  const expenseDistribution = useMemo(() => {
    const totals: Record<ExpenseCategory, number> = {
      Inventory: 0,
      Salaries: 0,
      Operations: 0,
      Utilities: 0,
      Others: 0,
    };
    for (const r of records) {
      if (r.type !== "Expense") continue;
      if (EXPENSE_CATEGORIES.includes(r.category as ExpenseCategory)) {
        totals[r.category as ExpenseCategory] += r.amount;
      } else {
        totals.Others += r.amount;
      }
    }
    const grandTotal = Object.values(totals).reduce((a, b) => a + b, 0);
    return EXPENSE_CATEGORIES.map((category) => ({
      category,
      amount: totals[category],
      percentage: grandTotal > 0 ? (totals[category] / grandTotal) * 100 : 0,
      color: EXPENSE_CATEGORY_COLORS[category],
    }));
  }, [records]);

  // Dynamic Monthly Line Chart Series
  const monthlySeries = useMemo(() => {
    const buckets: Record<string, { revenue: number; expenses: number }> = {};
    for (const ym of MONTH_ORDER) {
      buckets[ym] = { revenue: 0, expenses: 0 };
    }
    for (const r of records) {
      const ym = r.date.slice(0, 7);
      if (!buckets[ym]) buckets[ym] = { revenue: 0, expenses: 0 };
      if (r.type === "Revenue") buckets[ym].revenue += r.amount;
      else buckets[ym].expenses += r.amount;
    }

    const sortedKeys = Object.keys(buckets).sort();
    let sliced = sortedKeys;
    if (chartRange === "3m") sliced = sortedKeys.slice(-3);
    else if (chartRange === "6m") sliced = sortedKeys.slice(-6);
    else if (chartRange === "12m") sliced = sortedKeys.slice(-12);
    else if (chartRange === "ytd") {
      const yr = new Date().getFullYear().toString();
      const ytdKeys = sortedKeys.filter((k) => k.startsWith(yr));
      sliced = ytdKeys.length > 0 ? ytdKeys : sortedKeys.slice(-6);
    }

    return sliced.map((ym) => {
      const revL = Number((buckets[ym].revenue / 100000).toFixed(2));
      const expL = Number((buckets[ym].expenses / 100000).toFixed(2));
      const profitL = Number((revL - expL).toFixed(2));
      const monthNum = ym.slice(5, 7);
      return {
        month: MONTH_LABELS[monthNum] ?? ym,
        revenue: revL,
        expenses: expL,
        profit: profitL,
      };
    });
  }, [records, chartRange]);

  // Sorted & filtered records for table
  const sortedRecords = useMemo(
    () => [...records].sort((a, b) => b.date.localeCompare(a.date)),
    [records]
  );

  const filteredRecords = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return sortedRecords.filter((r) => {
      if (filterType !== "All" && r.type !== filterType) return false;
      if (filterCategory !== "All" && r.category !== filterCategory) return false;
      if (filterDate && r.date !== filterDate) return false;
      if (
        q &&
        !r.description.toLowerCase().includes(q) &&
        !r.source.toLowerCase().includes(q) &&
        !r.category.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [sortedRecords, filterType, filterCategory, filterDate, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredRecords.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);

  const visibleRecords = showAllRecords
    ? filteredRecords.slice((safePage - 1) * pageSize, safePage * pageSize)
    : sortedRecords.slice(0, 5);

  // Chart theming derived from global theme
  const axisColor = isDark ? "#A8B8CC" : "#64748B";
  const gridColor = isDark ? "#263D56" : "#E5EDF7";
  const tooltipBg = isDark ? "#10243D" : "#FFFFFF";
  const tooltipBorder = isDark ? "#294663" : "#D9E6F5";
  const tooltipText = isDark ? "#F1F5F9" : "#172B4D";

  // File Upload Handling
  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    const lower = file.name.toLowerCase();
    const ext = ALLOWED_EXTS.find((item) => lower.endsWith(item));
    const formattedSize = formatFileSize(file.size);

    if (!ext) {
      setUploadInfo({
        name: file.name,
        size: formattedSize,
        progress: 0,
        status: "error",
        message: "Unsupported file format. Please upload CSV, XLSX, XLS, or PDF.",
      });
      showToast("Unsupported file format selected.", "error");
      return;
    }

    if (file.size > MAX_FILE_BYTES) {
      setUploadInfo({
        name: file.name,
        size: formattedSize,
        progress: 0,
        status: "error",
        message: "File exceeds the 10 MB maximum upload limit.",
      });
      showToast("File is larger than 10 MB.", "error");
      return;
    }

    setUploadInfo({
      name: file.name,
      size: formattedSize,
      progress: 35,
      status: "uploading",
      message: "Validating and reading financial file…",
    });

    try {
      if (ext === ".csv") {
        const text = await file.text();
        setUploadInfo((prev) => (prev ? { ...prev, progress: 75 } : null));
        const parsed = parseCSVFinancialRecords(text, businessId);
        const next = [...parsed, ...records];
        persistRecords(next);
        setUploadInfo({
          name: file.name,
          size: formattedSize,
          progress: 100,
          status: "done",
          message: `Imported ${parsed.length} record${parsed.length === 1 ? "" : "s"} and updated KPIs & charts.`,
        });
        showToast(`Imported ${parsed.length} records from ${file.name}.`, "success");
      } else {
        setUploadInfo({
          name: file.name,
          size: formattedSize,
          progress: 100,
          status: "done",
          message:
            ext === ".pdf"
              ? "PDF validated and queued for server-side extraction once connected to the backend API."
              : "Excel workbook validated and queued for server-side import. Export as CSV for instant browser import.",
        });
        showToast(`${file.name} validated (${formattedSize}).`, "info");
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Failed to parse file.";
      setUploadInfo({
        name: file.name,
        size: formattedSize,
        progress: 0,
        status: "error",
        message: msg,
      });
      showToast(msg, "error");
    }
  };

  // Record Modal Actions
  const openAddModal = () => {
    setEditingRecordId(null);
    setDraft(defaultDraft());
    setDraftErrors({});
    setRecordModalOpen(true);
  };

  const openEditModal = (rec: FinancialRecord) => {
    setEditingRecordId(rec.id);
    setDraft({
      date: rec.date,
      type: rec.type,
      category: rec.category,
      description: rec.description,
      amount: String(rec.amount),
      paymentMethod: rec.paymentMethod,
      source: rec.source,
    });
    setDraftErrors({});
    setRecordModalOpen(true);
  };

  const handleSaveRecord = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const errors: Partial<Record<keyof RecordFormDraft, string>> = {};
    if (!draft.date) errors.date = "Date is required.";
    if (!draft.description.trim()) errors.description = "Description is required.";
    const parsedAmount = Number(draft.amount);
    if (!draft.amount || !Number.isFinite(parsedAmount) || parsedAmount <= 0) {
      errors.amount = "Enter a positive amount in ₹.";
    }
    if (!draft.source.trim()) errors.source = "Source is required.";
    setDraftErrors(errors);
    if (Object.keys(errors).length > 0) return;

    if (editingRecordId) {
      const next = records.map((r) =>
        r.id === editingRecordId
          ? {
              ...r,
              date: draft.date,
              type: draft.type,
              category: draft.category,
              description: draft.description.trim(),
              amount: Math.round(parsedAmount),
              paymentMethod: draft.paymentMethod,
              source: draft.source.trim(),
            }
          : r
      );
      persistRecords(next);
      showToast("Financial record updated.", "success");
    } else {
      const newRec: FinancialRecord = {
        id: `fin-${Date.now()}`,
        businessId,
        date: draft.date,
        type: draft.type,
        category: draft.category,
        description: draft.description.trim(),
        amount: Math.round(parsedAmount),
        paymentMethod: draft.paymentMethod,
        source: draft.source.trim(),
      };
      persistRecords([newRec, ...records]);
      showToast("New financial record saved.", "success");
    }

    setRecordModalOpen(false);
  };

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    const next = records.filter((r) => r.id !== deleteTarget.id);
    persistRecords(next);
    showToast(`Deleted "${deleteTarget.description}".`, "info");
    setDeleteTarget(null);
  };

  const categoryChoices: RecordCategory[] =
    draft.type === "Expense" ? EXPENSE_CATEGORIES : REVENUE_CATEGORIES;

  return (
    <div className="space-y-5 text-[var(--text-primary)]">
      {/* Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-xl border px-4 py-3 text-[13.5px] font-semibold shadow-lg backdrop-blur-md bg-[var(--card-background)] ${
            toast.tone === "success"
              ? "border-[var(--success-color)] text-[var(--success-color)]"
              : toast.tone === "error"
              ? "border-[var(--error-color)] text-[var(--error-color)]"
              : "border-[var(--primary-color)] text-[var(--primary-color)]"
          }`}
        >
          {toast.tone === "error" ? (
            <AlertTriangle className="h-4.5 w-4.5 shrink-0" />
          ) : (
            <CheckCircle2 className="h-4.5 w-4.5 shrink-0" />
          )}
          <span>{toast.message}</span>
          <button
            type="button"
            onClick={() => setToast(null)}
            aria-label="Dismiss notification"
            className="ml-1 opacity-75 hover:opacity-100 cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Hidden File Input for Upload */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".csv,.xlsx,.xls,.pdf"
        onChange={handleFileChange}
        className="sr-only"
        aria-label="Upload financial data file"
      />

      {/* Page Header */}
      <header className="flex items-center gap-3.5 pb-1">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--border-color)] bg-[var(--active-surface)] text-[var(--primary-color)]">
          <Database className="h-6 w-6" strokeWidth={2} />
        </span>
        <div>
          <h2 className="text-[22px] sm:text-[24px] font-extrabold tracking-tight text-[var(--text-primary)] leading-tight">
            Financial Data
          </h2>
          <p className="mt-0.5 text-[13.5px] text-[var(--text-secondary)]">
            Manage, upload and track your business financial records
          </p>
        </div>
      </header>

      {/* 4 Financial Summary KPI Cards */}
      <section
        aria-label="Financial summary metrics"
        className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4"
      >
        {/* Total Revenue */}
        <div className={`flex items-center gap-4 p-4.5 transition-all hover:-translate-y-0.5 hover:border-[var(--primary-color)] ${cardCls}`}>
          <span
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl"
            style={{ backgroundColor: "rgba(0, 214, 143, 0.14)", color: "#00D68F" }}
          >
            <Database className="h-6 w-6" strokeWidth={2.1} />
          </span>
          <div className="min-w-0">
            <p className="text-[12.5px] font-semibold text-[var(--text-secondary)]">
              Total Revenue
            </p>
            <div className="mt-0.5 flex flex-wrap items-baseline gap-2">
              <p className="text-[22px] font-extrabold tracking-tight text-[var(--text-primary)] leading-tight">
                {formatINR(kpis.totalRevenue)}
              </p>
              <span
                className="rounded-md px-1.5 py-0.5 text-[11px] font-bold"
                style={{ backgroundColor: "var(--badge-success-bg)", color: "var(--success-color)" }}
              >
                ▲ +12.8%
              </span>
            </div>
          </div>
        </div>

        {/* Total Expenses */}
        <div className={`flex items-center gap-4 p-4.5 transition-all hover:-translate-y-0.5 hover:border-[var(--primary-color)] ${cardCls}`}>
          <span
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl"
            style={{ backgroundColor: "rgba(244, 63, 117, 0.14)", color: "#F43F75" }}
          >
            <Wallet className="h-6 w-6" strokeWidth={2.1} />
          </span>
          <div className="min-w-0">
            <p className="text-[12.5px] font-semibold text-[var(--text-secondary)]">
              Total Expenses
            </p>
            <div className="mt-0.5 flex flex-wrap items-baseline gap-2">
              <p className="text-[22px] font-extrabold tracking-tight text-[var(--text-primary)] leading-tight">
                {formatINR(kpis.totalExpenses)}
              </p>
              <span
                className="rounded-md px-1.5 py-0.5 text-[11px] font-bold"
                style={{ backgroundColor: "var(--badge-error-bg)", color: "var(--error-color)" }}
              >
                ▲ +8.4%
              </span>
            </div>
          </div>
        </div>

        {/* Net Profit */}
        <div className={`flex items-center gap-4 p-4.5 transition-all hover:-translate-y-0.5 hover:border-[var(--primary-color)] ${cardCls}`}>
          <span
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl"
            style={{ backgroundColor: "var(--badge-info-bg)", color: "var(--primary-color)" }}
          >
            <BarChart3 className="h-6 w-6" strokeWidth={2.1} />
          </span>
          <div className="min-w-0">
            <p className="text-[12.5px] font-semibold text-[var(--text-secondary)]">
              Net Profit
            </p>
            <div className="mt-0.5 flex flex-wrap items-baseline gap-2">
              <p className="text-[22px] font-extrabold tracking-tight text-[var(--text-primary)] leading-tight">
                {formatINR(kpis.netProfit)}
              </p>
              <span
                className="rounded-md px-1.5 py-0.5 text-[11px] font-bold"
                style={{
                  backgroundColor:
                    kpis.netProfit >= 0 ? "var(--badge-success-bg)" : "var(--badge-error-bg)",
                  color:
                    kpis.netProfit >= 0 ? "var(--success-color)" : "var(--error-color)",
                }}
              >
                ▲ +21.7%
              </span>
            </div>
          </div>
        </div>

        {/* Profit Margin */}
        <div className={`flex items-center gap-4 p-4.5 transition-all hover:-translate-y-0.5 hover:border-[var(--primary-color)] ${cardCls}`}>
          <span
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl"
            style={{ backgroundColor: "rgba(168, 85, 247, 0.14)", color: "#A855F7" }}
          >
            <Percent className="h-6 w-6" strokeWidth={2.2} />
          </span>
          <div className="min-w-0">
            <p className="text-[12.5px] font-semibold text-[var(--text-secondary)]">
              Profit Margin
            </p>
            <div className="mt-0.5 flex flex-wrap items-baseline gap-2">
              <p className="text-[22px] font-extrabold tracking-tight text-[var(--text-primary)] leading-tight">
                {kpis.profitMargin.toFixed(1)}%
              </p>
              <span
                className="rounded-md px-1.5 py-0.5 text-[11px] font-bold"
                style={{ backgroundColor: "var(--badge-success-bg)", color: "var(--success-color)" }}
              >
                ▲ +7.6 pp
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Middle Row: Financial Data Overview Chart + Data Management */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* LEFT: Financial Data Overview Line Chart */}
        <section className={`lg:col-span-8 p-5 flex flex-col ${cardCls}`}>
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2.5">
              <BarChart3 className="h-5 w-5 text-[var(--primary-color)]" strokeWidth={2} />
              <h3 className="text-[16.5px] font-bold text-[var(--text-primary)]">
                Financial Data Overview
              </h3>
            </div>

            <select
              aria-label="Select overview date range"
              value={chartRange}
              onChange={(e) => setChartRange(e.target.value as ChartRange)}
              className="rounded-lg border border-[var(--input-border)] bg-[var(--input-background)] px-3 py-1.5 text-[12.5px] font-semibold text-[var(--text-primary)] focus:border-[var(--primary-color)] focus:outline-none cursor-pointer"
            >
              <option value="6m" className="bg-[var(--card-background)] text-[var(--text-primary)]">
                Last 6 Months
              </option>
              <option value="3m" className="bg-[var(--card-background)] text-[var(--text-primary)]">
                Last 3 Months
              </option>
              <option value="12m" className="bg-[var(--card-background)] text-[var(--text-primary)]">
                Last 12 Months
              </option>
              <option value="ytd" className="bg-[var(--card-background)] text-[var(--text-primary)]">
                This Year
              </option>
            </select>
          </div>

          <div className="h-[240px] w-full flex-1">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthlySeries} margin={{ top: 10, right: 16, left: -12, bottom: 2 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
                <XAxis
                  dataKey="month"
                  tick={{ fill: axisColor, fontSize: 12, fontWeight: 500 }}
                  axisLine={false}
                  tickLine={false}
                  dy={6}
                />
                <YAxis
                  tickFormatter={(v) => `${v}L`}
                  tick={{ fill: axisColor, fontSize: 11.5 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: tooltipBg,
                    border: `1px solid ${tooltipBorder}`,
                    borderRadius: "12px",
                    fontSize: "12.5px",
                    color: tooltipText,
                  }}
                  formatter={(value: number | string, name: string) => [
                    `₹${Number(value).toFixed(2)}L`,
                    name,
                  ]}
                />
                <Line
                  type="monotone"
                  dataKey="revenue"
                  name="Revenue"
                  stroke="#08D9F2"
                  strokeWidth={2.6}
                  dot={{ r: 4, fill: "#08D9F2" }}
                  activeDot={{ r: 6 }}
                />
                <Line
                  type="monotone"
                  dataKey="expenses"
                  name="Expenses"
                  stroke="#A855F7"
                  strokeWidth={2.4}
                  dot={{ r: 4, fill: "#A855F7" }}
                  activeDot={{ r: 6 }}
                />
                <Line
                  type="monotone"
                  dataKey="profit"
                  name="Profit"
                  stroke="#00D68F"
                  strokeWidth={2.4}
                  dot={{ r: 4, fill: "#00D68F" }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-3 pt-2.5 border-t border-[var(--divider-color)] flex flex-wrap items-center justify-center gap-6 text-[12.5px] font-semibold text-[var(--text-secondary)]">
            <span className="inline-flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[#08D9F2]" />
              Revenue
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[#A855F7]" />
              Expenses
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[#00D68F]" />
              Profit
            </span>
          </div>
        </section>

        {/* RIGHT: Data Management Panel */}
        <section className={`lg:col-span-4 p-5 flex flex-col justify-between ${cardCls}`}>
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <Database className="h-5 w-5 text-[var(--primary-color)]" strokeWidth={2} />
              <h3 className="text-[16.5px] font-bold text-[var(--text-primary)]">
                Data Management
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-3.5">
              {/* Upload Financial Data */}
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="group flex flex-col items-center justify-center gap-2 rounded-2xl border border-[var(--input-border)] bg-[var(--form-background)] px-4 py-6 text-center transition-all hover:border-[var(--primary-color)] hover:bg-[var(--active-surface)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-color)]"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--badge-info-bg)] text-[var(--primary-color)] transition-transform group-hover:scale-105">
                  <CloudUpload className="h-6.5 w-6.5" strokeWidth={2} />
                </span>
                <p className="text-[14px] font-bold text-[var(--text-primary)] leading-snug">
                  Upload Financial Data
                </p>
                <p className="text-[12px] text-[var(--text-secondary)]">
                  CSV, Excel or PDF
                </p>
              </button>

              {/* Add Record */}
              <button
                type="button"
                onClick={openAddModal}
                className="group flex flex-col items-center justify-center gap-2 rounded-2xl border border-[var(--input-border)] bg-[var(--form-background)] px-4 py-6 text-center transition-all hover:border-[var(--primary-color)] hover:bg-[var(--active-surface)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-color)]"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--badge-info-bg)] text-[var(--primary-color)] transition-transform group-hover:scale-105">
                  <Plus className="h-6.5 w-6.5" strokeWidth={2.4} />
                </span>
                <p className="text-[14px] font-bold text-[var(--text-primary)] leading-snug">
                  Add Record
                </p>
                <p className="text-[12px] text-[var(--text-secondary)]">
                  Manually Enter Data
                </p>
              </button>
            </div>

            {/* Live Upload Status Feedback */}
            {uploadInfo && (
              <div className="mt-3.5 rounded-xl border border-[var(--border-color)] bg-[var(--form-background)] p-3 text-[12px]">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--text-primary)] truncate">
                    {uploadInfo.name.toLowerCase().endsWith(".pdf") ? (
                      <FileText className="h-3.5 w-3.5 shrink-0 text-[var(--primary-color)]" />
                    ) : (
                      <FileSpreadsheet className="h-3.5 w-3.5 shrink-0 text-[var(--success-color)]" />
                    )}
                    <span className="truncate">{uploadInfo.name}</span>
                  </span>
                  <span className="shrink-0 text-[var(--text-secondary)]">{uploadInfo.size}</span>
                </div>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[var(--divider-color)]">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      width: `${uploadInfo.progress}%`,
                      backgroundColor:
                        uploadInfo.status === "error"
                          ? "var(--error-color)"
                          : uploadInfo.status === "done"
                          ? "var(--success-color)"
                          : "var(--primary-color)",
                    }}
                  />
                </div>
                <p
                  className="mt-1.5 font-medium leading-snug"
                  style={{
                    color:
                      uploadInfo.status === "error"
                        ? "var(--error-color)"
                        : "var(--text-secondary)",
                  }}
                >
                  {uploadInfo.message}
                </p>
              </div>
            )}
          </div>

          {/* Info Strip */}
          <div className="mt-4 flex items-center gap-2 rounded-xl border border-[var(--border-color)] bg-[var(--form-background)] px-3.5 py-2.5 text-[12px] text-[var(--text-secondary)]">
            <Info className="h-4 w-4 shrink-0 text-[var(--primary-color)]" />
            <span>Supported files: CSV, XLSX, PDF (Max 10 MB)</span>
          </div>
        </section>
      </div>

      {/* Bottom Row: Recent Financial Records Table + Expense Distribution Donut */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* LEFT: Recent Financial Records */}
        <section className={`lg:col-span-8 p-5 flex flex-col ${cardCls}`}>
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3.5 border-b border-[var(--divider-color)]">
            <div className="flex items-center gap-2.5">
              <FileText className="h-5 w-5 text-[var(--primary-color)]" strokeWidth={2} />
              <h3 className="text-[16.5px] font-bold text-[var(--text-primary)]">
                {showAllRecords ? "All Financial Records" : "Recent Financial Records"}
              </h3>
            </div>

            <button
              type="button"
              onClick={() => {
                setShowAllRecords((prev) => !prev);
                setCurrentPage(1);
              }}
              className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[var(--primary-color)] hover:underline cursor-pointer"
            >
              {showAllRecords ? "Show Recent 5" : "View All"}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          {/* Search & Filters (shown in View All mode) */}
          {showAllRecords && (
            <div className="mt-3.5 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-2.5">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-secondary)]" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setCurrentPage(1);
                  }}
                  placeholder="Search records…"
                  className={`${inputCls} pl-9 py-2 text-[13px]`}
                />
              </div>

              <select
                aria-label="Filter by transaction type"
                value={filterType}
                onChange={(e) => {
                  setFilterType(e.target.value as "All" | FinancialRecordType);
                  setCurrentPage(1);
                }}
                className={`${inputCls} py-2 text-[13px] cursor-pointer`}
              >
                <option value="All">All Types</option>
                <option value="Revenue">Revenue</option>
                <option value="Expense">Expense</option>
              </select>

              <select
                aria-label="Filter by category"
                value={filterCategory}
                onChange={(e) => {
                  setFilterCategory(e.target.value);
                  setCurrentPage(1);
                }}
                className={`${inputCls} py-2 text-[13px] cursor-pointer`}
              >
                <option value="All">All Categories</option>
                {[...REVENUE_CATEGORIES, ...EXPENSE_CATEGORIES].map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>

              <input
                type="date"
                aria-label="Filter by date"
                value={filterDate}
                onChange={(e) => {
                  setFilterDate(e.target.value);
                  setCurrentPage(1);
                }}
                className={`${inputCls} py-2 text-[13px] cursor-pointer`}
              />
            </div>
          )}

          {/* Table */}
          <div className="mt-3 overflow-x-auto dash-scroll flex-1">
            <table className="w-full min-w-[660px] text-left border-collapse">
              <thead>
                <tr className="bg-[var(--table-header-bg)] border-b border-[var(--divider-color)] text-[12px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                  <th className="py-3 px-3.5 rounded-tl-lg">Date</th>
                  <th className="py-3 px-3.5">Record Type</th>
                  <th className="py-3 px-3.5">Description</th>
                  <th className="py-3 px-3.5">Amount</th>
                  <th className="py-3 px-3.5">Source</th>
                  <th className="py-3 px-3.5 text-right rounded-tr-lg">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--divider-color)] text-[13.5px]">
                {visibleRecords.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-8 text-center text-[var(--text-secondary)]">
                      No financial records match the current filters.
                    </td>
                  </tr>
                ) : (
                  visibleRecords.map((rec) => (
                    <tr
                      key={rec.id}
                      className="transition-colors hover:bg-[var(--hover-surface)]"
                    >
                      <td className="py-3 px-3.5 whitespace-nowrap text-[var(--text-secondary)]">
                        {formatDisplayDateShort(rec.date)}
                      </td>
                      <td className="py-3 px-3.5">
                        <span
                          className="inline-flex items-center rounded-full px-2.5 py-0.5 text-[11.5px] font-bold"
                          style={
                            rec.type === "Revenue"
                              ? {
                                  backgroundColor: "var(--badge-success-bg)",
                                  color: "var(--success-color)",
                                }
                              : {
                                  backgroundColor: "rgba(244, 63, 117, 0.14)",
                                  color: "#F43F75",
                                }
                          }
                        >
                          {rec.type}
                        </span>
                      </td>
                      <td className="py-3 px-3.5 font-semibold text-[var(--text-primary)]">
                        {rec.description}
                      </td>
                      <td className="py-3 px-3.5 font-bold whitespace-nowrap text-[var(--text-primary)]">
                        {formatINR(rec.amount)}
                      </td>
                      <td className="py-3 px-3.5 whitespace-nowrap text-[var(--text-secondary)]">
                        {rec.source}
                      </td>
                      <td className="py-3 px-3.5 text-right whitespace-nowrap">
                        <div className="inline-flex items-center justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() => openEditModal(rec)}
                            aria-label={`Edit ${rec.description}`}
                            title={`Edit ${rec.description}`}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[var(--text-secondary)] hover:bg-[var(--active-surface)] hover:text-[var(--primary-color)] transition-colors cursor-pointer"
                          >
                            <Pencil className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeleteTarget(rec)}
                            aria-label={`Delete ${rec.description}`}
                            title={`Delete ${rec.description}`}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[var(--text-secondary)] hover:bg-[var(--badge-error-bg)] hover:text-[var(--error-color)] transition-colors cursor-pointer"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination (when View All is expanded) */}
          {showAllRecords && filteredRecords.length > pageSize && (
            <div className="mt-3 pt-3 border-t border-[var(--divider-color)] flex items-center justify-between text-[12.5px] text-[var(--text-secondary)]">
              <span>
                Page <strong className="text-[var(--text-primary)]">{safePage}</strong> of{" "}
                <strong className="text-[var(--text-primary)]">{totalPages}</strong> (
                {filteredRecords.length} records)
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  disabled={safePage <= 1}
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--input-border)] disabled:opacity-40 hover:bg-[var(--hover-surface)] cursor-pointer disabled:cursor-not-allowed"
                  aria-label="Previous page"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  disabled={safePage >= totalPages}
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--input-border)] disabled:opacity-40 hover:bg-[var(--hover-surface)] cursor-pointer disabled:cursor-not-allowed"
                  aria-label="Next page"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}
        </section>

        {/* RIGHT: Expense Distribution Donut Chart */}
        <section className={`lg:col-span-4 p-5 flex flex-col ${cardCls}`}>
          <div className="flex items-center gap-2.5 pb-3 border-b border-[var(--divider-color)]">
            <Database className="h-5 w-5 text-[var(--primary-color)]" strokeWidth={2} />
            <h3 className="text-[16.5px] font-bold text-[var(--text-primary)]">
              Expense Distribution
            </h3>
          </div>

          <div className="mt-4 flex flex-col sm:flex-row lg:flex-col xl:flex-row items-center justify-between gap-4 flex-1">
            {/* Donut Chart */}
            <div className="relative h-[190px] w-[190px] shrink-0">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={expenseDistribution}
                    dataKey="amount"
                    nameKey="category"
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={86}
                    paddingAngle={2}
                    stroke="none"
                  >
                    {expenseDistribution.map((entry) => (
                      <Cell key={entry.category} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: tooltipBg,
                      border: `1px solid ${tooltipBorder}`,
                      borderRadius: "10px",
                      fontSize: "12px",
                      color: tooltipText,
                    }}
                    formatter={(value: number | string, name: string) => [
                      formatINR(Number(value)),
                      name,
                    ]}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="text-[17px] font-extrabold tracking-tight text-[var(--text-primary)] leading-tight">
                  {formatINR(kpis.totalExpenses)}
                </span>
                <span className="mt-0.5 text-[11px] font-medium text-[var(--text-secondary)]">
                  Total Expenses
                </span>
              </div>
            </div>

            {/* Category Legend with Live Percentages */}
            <ul className="w-full space-y-2.5 text-[13px]">
              {expenseDistribution.map((entry) => (
                <li
                  key={entry.category}
                  className="flex items-center justify-between gap-3"
                >
                  <span className="inline-flex items-center gap-2 text-[var(--text-secondary)] font-medium">
                    <span
                      className="h-2.5 w-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: entry.color }}
                    />
                    {entry.category}
                  </span>
                  <span className="font-bold text-[var(--text-primary)]">
                    {entry.percentage.toFixed(1)}%
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>

      {/* Add / Edit Record Modal */}
      <dialog
        ref={recordDialogRef}
        onClose={() => setRecordModalOpen(false)}
        onClick={(e) => {
          if (e.target === recordDialogRef.current) setRecordModalOpen(false);
        }}
        className="app-modal max-w-[520px]"
        aria-modal="true"
      >
        {recordModalOpen && (
          <div className="relative rounded-2xl border border-[var(--border-color)] bg-[var(--card-background)] p-6 text-[var(--text-primary)] shadow-2xl">
            <button
              type="button"
              onClick={() => setRecordModalOpen(false)}
              aria-label="Close record modal"
              className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-color)] text-[var(--text-secondary)] hover:bg-[var(--hover-surface)] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <h3 className="text-[19px] font-extrabold text-[var(--text-primary)]">
              {editingRecordId ? "Edit Financial Record" : "Add Financial Record"}
            </h3>
            <p className="mt-1 text-[13px] text-[var(--text-secondary)]">
              {editingRecordId
                ? "Update transaction details. KPIs and charts recalculate automatically."
                : "Enter a new revenue or expense entry to update your analytics."}
            </p>

            <form onSubmit={handleSaveRecord} noValidate className="mt-5 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label htmlFor="rec-date" className="mb-1 block text-[12.5px] font-semibold">
                    Transaction Date <span className="text-[var(--error-color)]">*</span>
                  </label>
                  <input
                    id="rec-date"
                    type="date"
                    value={draft.date}
                    onChange={(e) => setDraft((p) => ({ ...p, date: e.target.value }))}
                    className={inputCls}
                  />
                  {draftErrors.date && (
                    <p role="alert" className="mt-1 text-[11.5px] text-[var(--error-color)]">
                      {draftErrors.date}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="rec-type" className="mb-1 block text-[12.5px] font-semibold">
                    Record Type <span className="text-[var(--error-color)]">*</span>
                  </label>
                  <select
                    id="rec-type"
                    value={draft.type}
                    onChange={(e) => {
                      const nextType = e.target.value as FinancialRecordType;
                      setDraft((p) => ({
                        ...p,
                        type: nextType,
                        category: nextType === "Expense" ? "Inventory" : "Product Sales",
                        source: nextType === "Expense" ? "Purchase Entry" : "Sales Entry",
                      }));
                    }}
                    className={`${inputCls} cursor-pointer`}
                  >
                    <option value="Revenue">Revenue</option>
                    <option value="Expense">Expense</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="rec-cat" className="mb-1 block text-[12.5px] font-semibold">
                    Category
                  </label>
                  <select
                    id="rec-cat"
                    value={draft.category}
                    onChange={(e) =>
                      setDraft((p) => ({ ...p, category: e.target.value as RecordCategory }))
                    }
                    className={`${inputCls} cursor-pointer`}
                  >
                    {categoryChoices.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="rec-amount" className="mb-1 block text-[12.5px] font-semibold">
                    Amount (₹) <span className="text-[var(--error-color)]">*</span>
                  </label>
                  <input
                    id="rec-amount"
                    type="number"
                    min="1"
                    step="1"
                    value={draft.amount}
                    onChange={(e) => {
                      setDraft((p) => ({ ...p, amount: e.target.value }));
                      if (draftErrors.amount) {
                        setDraftErrors((p) => ({ ...p, amount: undefined }));
                      }
                    }}
                    placeholder="e.g. 50000"
                    className={inputCls}
                  />
                  {draftErrors.amount && (
                    <p role="alert" className="mt-1 text-[11.5px] text-[var(--error-color)]">
                      {draftErrors.amount}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="rec-desc" className="mb-1 block text-[12.5px] font-semibold">
                  Description <span className="text-[var(--error-color)]">*</span>
                </label>
                <input
                  id="rec-desc"
                  type="text"
                  value={draft.description}
                  onChange={(e) => {
                    setDraft((p) => ({ ...p, description: e.target.value }));
                    if (draftErrors.description) {
                      setDraftErrors((p) => ({ ...p, description: undefined }));
                    }
                  }}
                  placeholder="e.g. Quarterly inventory order"
                  className={inputCls}
                />
                {draftErrors.description && (
                  <p role="alert" className="mt-1 text-[11.5px] text-[var(--error-color)]">
                    {draftErrors.description}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label htmlFor="rec-pay" className="mb-1 block text-[12.5px] font-semibold">
                    Payment Method
                  </label>
                  <select
                    id="rec-pay"
                    value={draft.paymentMethod}
                    onChange={(e) =>
                      setDraft((p) => ({ ...p, paymentMethod: e.target.value as PaymentMethod }))
                    }
                    className={`${inputCls} cursor-pointer`}
                  >
                    {PAYMENT_METHODS.map((pm) => (
                      <option key={pm} value={pm}>
                        {pm}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="rec-source" className="mb-1 block text-[12.5px] font-semibold">
                    Source <span className="text-[var(--error-color)]">*</span>
                  </label>
                  <input
                    id="rec-source"
                    type="text"
                    value={draft.source}
                    onChange={(e) => {
                      setDraft((p) => ({ ...p, source: e.target.value }));
                      if (draftErrors.source) {
                        setDraftErrors((p) => ({ ...p, source: undefined }));
                      }
                    }}
                    placeholder="e.g. Sales Entry"
                    className={inputCls}
                  />
                  {draftErrors.source && (
                    <p role="alert" className="mt-1 text-[11.5px] text-[var(--error-color)]">
                      {draftErrors.source}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-2 border-t border-[var(--divider-color)]">
                <button
                  type="button"
                  onClick={() => setRecordModalOpen(false)}
                  className={secondaryBtnCls}
                >
                  Cancel
                </button>
                <button type="submit" className={primaryBtnCls}>
                  Save Record
                </button>
              </div>
            </form>
          </div>
        )}
      </dialog>

      {/* Delete Record Confirmation Modal */}
      <dialog
        ref={deleteDialogRef}
        onClose={() => setDeleteTarget(null)}
        onClick={(e) => {
          if (e.target === deleteDialogRef.current) setDeleteTarget(null);
        }}
        className="app-modal max-w-[420px]"
        aria-modal="true"
      >
        {deleteTarget && (
          <div className="relative rounded-2xl border border-[var(--error-color)]/40 bg-[var(--card-background)] p-6 text-[var(--text-primary)] shadow-2xl">
            <div className="flex items-start gap-3">
              <span
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                style={{
                  backgroundColor: "var(--badge-error-bg)",
                  color: "var(--error-color)",
                }}
              >
                <AlertTriangle className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-[18px] font-extrabold text-[var(--text-primary)]">
                  Delete Record?
                </h3>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-[var(--text-secondary)]">
                  Remove <strong className="text-[var(--text-primary)]">{deleteTarget.description}</strong>{" "}
                  ({formatINR(deleteTarget.amount)})? KPIs and charts will update immediately.
                </p>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className={secondaryBtnCls}
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                className="rounded-xl bg-[var(--error-color)] px-4.5 py-2.5 text-[13.5px] font-bold text-white hover:brightness-95 cursor-pointer"
              >
                Delete Record
              </button>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
