export type FinancialRecordType = "Revenue" | "Expense";

export type ExpenseCategory =
  | "Inventory"
  | "Salaries"
  | "Operations"
  | "Utilities"
  | "Others";

export type RevenueCategory =
  | "Product Sales"
  | "Bulk Orders"
  | "Contracts"
  | "Services";

export type RecordCategory = ExpenseCategory | RevenueCategory;

export type PaymentMethod =
  | "Bank Transfer"
  | "UPI"
  | "Corporate Card"
  | "Cash"
  | "Cheque";

export interface FinancialRecord {
  id: string;
  businessId: string;
  date: string; // YYYY-MM-DD
  type: FinancialRecordType;
  category: RecordCategory;
  description: string;
  amount: number; // Positive INR amount
  paymentMethod: PaymentMethod;
  source: string;
}

export const EXPENSE_CATEGORIES: ExpenseCategory[] = [
  "Inventory",
  "Salaries",
  "Operations",
  "Utilities",
  "Others",
];

export const REVENUE_CATEGORIES: RevenueCategory[] = [
  "Product Sales",
  "Bulk Orders",
  "Contracts",
  "Services",
];

export const PAYMENT_METHODS: PaymentMethod[] = [
  "Bank Transfer",
  "UPI",
  "Corporate Card",
  "Cash",
  "Cheque",
];

export const EXPENSE_CATEGORY_COLORS: Record<ExpenseCategory, string> = {
  Inventory: "#08D9F2",
  Salaries: "#A855F7",
  Operations: "#00D68F",
  Utilities: "#F59E0B",
  Others: "#F43F75",
};

export const FINANCIAL_STORAGE_KEY = "cashflow-financial-records-v1";

/**
 * Initial business financial records whose exact sums match:
 *   Total Revenue:  ₹24,80,000
 *   Total Expenses: ₹16,25,000 (Inventory 38.5%, Salaries 22.8%, Operations 14.2%, Utilities 8.7%, Others 15.8%)
 *   Net Profit:     ₹8,55,000
 *   Profit Margin:  34.5%
 */
export const DEFAULT_FINANCIAL_RECORDS: FinancialRecord[] = [
  // December 2026 — Top 5 Recent Records
  {
    id: "fin-001",
    businessId: "vertex-mfg",
    date: "2026-12-25",
    type: "Revenue",
    category: "Product Sales",
    description: "Product Sales",
    amount: 420000,
    paymentMethod: "Bank Transfer",
    source: "Sales Entry",
  },
  {
    id: "fin-002",
    businessId: "vertex-mfg",
    date: "2026-12-20",
    type: "Expense",
    category: "Inventory",
    description: "Inventory Purchase",
    amount: 235000,
    paymentMethod: "Bank Transfer",
    source: "Purchase Entry",
  },
  {
    id: "fin-003",
    businessId: "vertex-mfg",
    date: "2026-12-15",
    type: "Expense",
    category: "Salaries",
    description: "Staff Salaries",
    amount: 180000,
    paymentMethod: "Bank Transfer",
    source: "HR Expenses",
  },
  {
    id: "fin-004",
    businessId: "vertex-mfg",
    date: "2026-12-10",
    type: "Revenue",
    category: "Bulk Orders",
    description: "Bulk Order",
    amount: 395000,
    paymentMethod: "UPI",
    source: "Sales Entry",
  },
  {
    id: "fin-005",
    businessId: "vertex-mfg",
    date: "2026-12-05",
    type: "Expense",
    category: "Utilities",
    description: "Electricity & Utilities",
    amount: 42000,
    paymentMethod: "Bank Transfer",
    source: "Operational",
  },
  // November 2026
  {
    id: "fin-006",
    businessId: "vertex-mfg",
    date: "2026-11-22",
    type: "Revenue",
    category: "Contracts",
    description: "Distributor Contracts",
    amount: 410000,
    paymentMethod: "Bank Transfer",
    source: "Sales Entry",
  },
  {
    id: "fin-007",
    businessId: "vertex-mfg",
    date: "2026-11-15",
    type: "Expense",
    category: "Salaries",
    description: "Operations Payroll",
    amount: 190500,
    paymentMethod: "Bank Transfer",
    source: "HR Expenses",
  },
  {
    id: "fin-008",
    businessId: "vertex-mfg",
    date: "2026-11-04",
    type: "Expense",
    category: "Others",
    description: "Insurance & Compliance Fees",
    amount: 146750,
    paymentMethod: "Corporate Card",
    source: "Admin Entry",
  },
  // October 2026
  {
    id: "fin-009",
    businessId: "vertex-mfg",
    date: "2026-10-18",
    type: "Revenue",
    category: "Bulk Orders",
    description: "Industrial Supply Orders",
    amount: 380000,
    paymentMethod: "Bank Transfer",
    source: "Sales Entry",
  },
  {
    id: "fin-010",
    businessId: "vertex-mfg",
    date: "2026-10-12",
    type: "Expense",
    category: "Inventory",
    description: "Quarterly Stock Replenishment",
    amount: 215625,
    paymentMethod: "Bank Transfer",
    source: "Purchase Entry",
  },
  // September 2026
  {
    id: "fin-011",
    businessId: "vertex-mfg",
    date: "2026-09-21",
    type: "Expense",
    category: "Operations",
    description: "Warehouse Logistics & Packing",
    amount: 130750,
    paymentMethod: "Bank Transfer",
    source: "Operational",
  },
  {
    id: "fin-012",
    businessId: "vertex-mfg",
    date: "2026-09-14",
    type: "Revenue",
    category: "Product Sales",
    description: "Wholesale Component Sales",
    amount: 325000,
    paymentMethod: "UPI",
    source: "Sales Entry",
  },
  {
    id: "fin-013",
    businessId: "vertex-mfg",
    date: "2026-09-06",
    type: "Expense",
    category: "Utilities",
    description: "Facility Power & Internet",
    amount: 52375,
    paymentMethod: "Corporate Card",
    source: "Operational",
  },
  // August 2026
  {
    id: "fin-014",
    businessId: "vertex-mfg",
    date: "2026-08-19",
    type: "Revenue",
    category: "Product Sales",
    description: "Regional Retail Dispatch",
    amount: 295000,
    paymentMethod: "Bank Transfer",
    source: "Sales Entry",
  },
  {
    id: "fin-015",
    businessId: "vertex-mfg",
    date: "2026-08-11",
    type: "Expense",
    category: "Inventory",
    description: "Component Batch Purchase",
    amount: 175000,
    paymentMethod: "Cheque",
    source: "Purchase Entry",
  },
  {
    id: "fin-016",
    businessId: "vertex-mfg",
    date: "2026-08-05",
    type: "Expense",
    category: "Others",
    description: "Software & Maintenance",
    amount: 110000,
    paymentMethod: "Corporate Card",
    source: "Admin Entry",
  },
  // July 2026
  {
    id: "fin-017",
    businessId: "vertex-mfg",
    date: "2026-07-24",
    type: "Expense",
    category: "Operations",
    description: "Fleet Delivery Charges",
    amount: 100000,
    paymentMethod: "Bank Transfer",
    source: "Operational",
  },
  {
    id: "fin-018",
    businessId: "vertex-mfg",
    date: "2026-07-16",
    type: "Revenue",
    category: "Services",
    description: "Direct Client Orders",
    amount: 255000,
    paymentMethod: "Bank Transfer",
    source: "Sales Entry",
  },
  {
    id: "fin-019",
    businessId: "vertex-mfg",
    date: "2026-07-08",
    type: "Expense",
    category: "Utilities",
    description: "Utility & Storage Bills",
    amount: 47000,
    paymentMethod: "UPI",
    source: "Operational",
  },
];

export function formatINR(amount: number): string {
  return `₹${Math.round(amount).toLocaleString("en-IN")}`;
}

export function formatDisplayDateShort(isoDate: string): string {
  if (!isoDate) return "—";
  const parts = isoDate.split("-");
  if (parts.length !== 3) return isoDate;
  const year = Number(parts[0]);
  const monthIdx = Number(parts[1]) - 1;
  const day = Number(parts[2]);
  const months = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
  ];
  if (!Number.isFinite(year) || monthIdx < 0 || monthIdx > 11 || !Number.isFinite(day)) {
    return isoDate;
  }
  return `${String(day).padStart(2, "0")} ${months[monthIdx]} ${year}`;
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function loadStoredFinancialRecords(): FinancialRecord[] {
  if (typeof window === "undefined") return DEFAULT_FINANCIAL_RECORDS;
  try {
    const raw = window.localStorage.getItem(FINANCIAL_STORAGE_KEY);
    if (!raw) return DEFAULT_FINANCIAL_RECORDS;
    const parsed = JSON.parse(raw) as FinancialRecord[];
    if (!Array.isArray(parsed) || parsed.length === 0) {
      return DEFAULT_FINANCIAL_RECORDS;
    }
    return parsed;
  } catch {
    return DEFAULT_FINANCIAL_RECORDS;
  }
}

export function saveStoredFinancialRecords(records: FinancialRecord[]) {
  try {
    window.localStorage.setItem(FINANCIAL_STORAGE_KEY, JSON.stringify(records));
  } catch {
    // Ignore storage quota/access errors
  }
}

/**
 * Lightweight RFC-4180 aware CSV parser for client-side financial imports.
 * Supported columns (case-insensitive header): date, type, category, description, amount, paymentMethod, source
 */
export function parseCSVFinancialRecords(
  csvText: string,
  businessId: string
): FinancialRecord[] {
  const lines = csvText
    .replace(/\r\n/g, "\n")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  if (lines.length < 2) {
    throw new Error("CSV file must include a header row and at least one record.");
  }

  const splitLine = (line: string): string[] => {
    const cols: string[] = [];
    let current = "";
    let inQuotes = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (ch === '"') {
        inQuotes = !inQuotes;
      } else if (ch === "," && !inQuotes) {
        cols.push(current.trim());
        current = "";
      } else {
        current += ch;
      }
    }
    cols.push(current.trim());
    return cols;
  };

  const headers = splitLine(lines[0]).map((h) => h.toLowerCase().replace(/\s+/g, ""));
  const findCol = (...names: string[]) =>
    headers.findIndex((h) => names.some((n) => h.includes(n)));

  const dateIdx = findCol("date");
  const typeIdx = findCol("type");
  const catIdx = findCol("category");
  const descIdx = findCol("description", "desc", "item");
  const amountIdx = findCol("amount", "value");
  const payIdx = findCol("payment");
  const sourceIdx = findCol("source");

  if (amountIdx === -1) {
    throw new Error("CSV must include an 'Amount' column.");
  }

  const imported: FinancialRecord[] = [];
  for (let i = 1; i < lines.length; i++) {
    const cols = splitLine(lines[i]);
    const rawAmount = Number((cols[amountIdx] ?? "").replace(/[₹,\s]/g, ""));
    if (!Number.isFinite(rawAmount) || rawAmount <= 0) continue;

    const rawType = (cols[typeIdx] ?? "Expense").toLowerCase();
    const type: FinancialRecordType =
      rawType.includes("rev") || rawType.includes("inc") || rawType.includes("sale")
        ? "Revenue"
        : "Expense";

    const rawCat = (cols[catIdx] ?? "").trim();
    const category: RecordCategory =
      type === "Expense"
        ? (EXPENSE_CATEGORIES.find((c) => c.toLowerCase() === rawCat.toLowerCase()) ??
          "Others")
        : (REVENUE_CATEGORIES.find((c) => c.toLowerCase() === rawCat.toLowerCase()) ??
          "Product Sales");

    const rawDate = (cols[dateIdx] ?? "").trim();
    const validDate = /^\d{4}-\d{2}-\d{2}$/.test(rawDate)
      ? rawDate
      : new Date().toISOString().slice(0, 10);

    imported.push({
      id: `csv-${Date.now()}-${i}`,
      businessId,
      date: validDate,
      type,
      category,
      description: (cols[descIdx] ?? `${category} Entry`).trim() || `${category} Entry`,
      amount: Math.round(rawAmount),
      paymentMethod:
        PAYMENT_METHODS.find((m) =>
          m.toLowerCase().includes((cols[payIdx] ?? "").toLowerCase())
        ) ?? "Bank Transfer",
      source: (cols[sourceIdx] ?? "CSV Import").trim() || "CSV Import",
    });
  }

  if (imported.length === 0) {
    throw new Error("No valid positive financial records were found in the CSV.");
  }
  return imported;
}
