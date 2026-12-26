export type BusinessTypeOption =
  | "Sole Proprietorship"
  | "Partnership"
  | "Private Limited"
  | "Public Limited";

export type BusinessCategoryOption =
  | "Retail & Distribution"
  | "Wholesale & Distribution"
  | "Manufacturing"
  | "Supply Chain & Freight"
  | "Electronics & Industrial"
  | "Services & Consulting";

export type BranchStatus = "Active" | "Inactive";

export interface BranchRecord {
  id: string;
  name: string;
  location: string;
  contact: string;
  status: BranchStatus;
}

export interface BusinessProfileRecord {
  businessId: string;
  businessName: string;
  businessType: BusinessTypeOption;
  category: BusinessCategoryOption;
  gstId: string;
  registrationNo: string;
  establishedDate: string; // YYYY-MM-DD for native date input
  businessSize: string;
  description: string;
  status: "Active" | "Inactive";
  workingHours: string;
  workingDays: string;
  employees: number;
  branches: BranchRecord[];
}

export const BUSINESS_TYPE_OPTIONS: BusinessTypeOption[] = [
  "Sole Proprietorship",
  "Partnership",
  "Private Limited",
  "Public Limited",
];

export const BUSINESS_CATEGORY_OPTIONS: BusinessCategoryOption[] = [
  "Retail & Distribution",
  "Wholesale & Distribution",
  "Manufacturing",
  "Supply Chain & Freight",
  "Electronics & Industrial",
  "Services & Consulting",
];

export const PROFILE_STORAGE_KEY = "cashflow-business-profiles-v1";

/**
 * Temporary client-side profile data layer (persisted to localStorage).
 * Ready to swap with backend API calls when Business Profile endpoints are added.
 */
export const DEFAULT_BUSINESS_PROFILES: Record<string, BusinessProfileRecord> = {
  "vertex-mfg": {
    businessId: "vertex-mfg",
    businessName: "Vertex Components Ltd",
    businessType: "Private Limited",
    category: "Retail & Distribution",
    gstId: "33AABCV1234F1Z5",
    registrationNo: "U72900TN2023PTC123456",
    establishedDate: "2023-03-15",
    businessSize: "Small (10 – 50)",
    description:
      "A component distribution business focused on electronics and industrial supplies.",
    status: "Active",
    workingHours: "9:00 AM – 8:00 PM",
    workingDays: "Mon – Sat",
    employees: 32,
    branches: [
      {
        id: "br-vertex-1",
        name: "Main Branch",
        location: "IT Park Road, Guindy, Chennai – 600032",
        contact: "+91 98765 43210",
        status: "Active",
      },
      {
        id: "br-vertex-2",
        name: "Warehouse Branch",
        location: "Ambattur Industrial Estate, Chennai – 600058",
        contact: "+91 98765 98760",
        status: "Active",
      },
    ],
  },
  "apex-supply": {
    businessId: "apex-supply",
    businessName: "Apex Supply & Distribution",
    businessType: "Private Limited",
    category: "Wholesale & Distribution",
    gstId: "29AABCA4812F1Z5",
    registrationNo: "U51909KA2021PTC098712",
    establishedDate: "2021-07-10",
    businessSize: "Small (10 – 50)",
    description:
      "Regional wholesale distribution business managing FMCG and commercial supply chains.",
    status: "Active",
    workingHours: "8:30 AM – 7:30 PM",
    workingDays: "Mon – Sat",
    employees: 28,
    branches: [
      {
        id: "br-apex-1",
        name: "Head Office",
        location: "Hosur Road, Electronic City, Bengaluru – 560100",
        contact: "+91 98450 11223",
        status: "Active",
      },
      {
        id: "br-apex-2",
        name: "Peenya Depot",
        location: "Peenya Industrial Area, Bengaluru – 560058",
        contact: "+91 98450 44556",
        status: "Active",
      },
    ],
  },
  "meridian-logistics": {
    businessId: "meridian-logistics",
    businessName: "Meridian Logistics Pvt Ltd",
    businessType: "Private Limited",
    category: "Supply Chain & Freight",
    gstId: "27AABCM9124K1Z2",
    registrationNo: "U63030MH2020PTC441209",
    establishedDate: "2020-02-24",
    businessSize: "Medium (51 – 200)",
    description:
      "Inter-city freight and cold-chain logistics operator serving enterprise B2B shippers.",
    status: "Active",
    workingHours: "24/7 Operations",
    workingDays: "Mon – Sun",
    employees: 74,
    branches: [
      {
        id: "br-mer-1",
        name: "Pune Hub",
        location: "Chakan MIDC Phase II, Pune – 410501",
        contact: "+91 97654 22110",
        status: "Active",
      },
      {
        id: "br-mer-2",
        name: "Mumbai Dispatch Center",
        location: "Taloja Industrial Belt, Navi Mumbai – 410208",
        contact: "+91 97654 33440",
        status: "Active",
      },
    ],
  },
};

export function formatDisplayDate(isoDate: string): string {
  if (!isoDate) return "—";
  const parts = isoDate.split("-");
  if (parts.length !== 3) return isoDate;
  const year = Number(parts[0]);
  const monthIdx = Number(parts[1]) - 1;
  const day = Number(parts[2]);
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  if (!Number.isFinite(year) || monthIdx < 0 || monthIdx > 11 || !Number.isFinite(day)) {
    return isoDate;
  }
  return `${day} ${months[monthIdx]} ${year}`;
}

export function loadStoredProfiles(): Record<string, BusinessProfileRecord> {
  if (typeof window === "undefined") {
    return DEFAULT_BUSINESS_PROFILES;
  }
  try {
    const raw = window.localStorage.getItem(PROFILE_STORAGE_KEY);
    if (!raw) return DEFAULT_BUSINESS_PROFILES;
    const parsed = JSON.parse(raw) as Record<string, BusinessProfileRecord>;
    return { ...DEFAULT_BUSINESS_PROFILES, ...parsed };
  } catch {
    return DEFAULT_BUSINESS_PROFILES;
  }
}

export function saveStoredProfiles(profiles: Record<string, BusinessProfileRecord>) {
  try {
    window.localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profiles));
  } catch {
    // Ignore storage quota/access errors
  }
}
