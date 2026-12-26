"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  AlertTriangle,
  Calendar,
  CalendarDays,
  CheckCircle2,
  Clock,
  Info,
  Network,
  Pencil,
  Plus,
  Save,
  Settings,
  SquarePen,
  Store,
  Trash2,
  Users,
  X,
} from "lucide-react";
import {
  BranchRecord,
  BranchStatus,
  BUSINESS_CATEGORY_OPTIONS,
  BUSINESS_TYPE_OPTIONS,
  BusinessCategoryOption,
  BusinessProfileRecord,
  BusinessTypeOption,
  DEFAULT_BUSINESS_PROFILES,
  formatDisplayDate,
  loadStoredProfiles,
  saveStoredProfiles,
} from "@/data/businessProfiles";

interface BusinessProfileViewProps {
  /** Active business id from the existing Dashboard selector */
  businessId: string;
}

interface ToastState {
  message: string;
  tone: "success" | "error" | "info";
}

interface FormDraft {
  businessName: string;
  businessType: BusinessTypeOption;
  category: BusinessCategoryOption;
  gstId: string;
  registrationNo: string;
  establishedDate: string;
}

interface BranchFormDraft {
  name: string;
  location: string;
  contact: string;
  status: BranchStatus;
}

const emptyBranchDraft: BranchFormDraft = {
  name: "",
  location: "",
  contact: "",
  status: "Active",
};

const cardCls =
  "rounded-2xl border border-[var(--border-color)] bg-[var(--card-background)] shadow-[0_6px_20px_-10px_var(--shadow-color)] theme-surface";

const inputCls =
  "w-full rounded-xl border border-[var(--input-border)] bg-[var(--input-background)] px-3.5 py-2.5 text-[14px] text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/70 focus:border-[var(--primary-color)] focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)]/20 transition-colors";

const primaryBtnCls =
  "inline-flex items-center gap-2 rounded-xl bg-[var(--primary-color)] px-5 py-2.5 text-[13.5px] font-bold text-white dark:text-[#071426] shadow-sm transition-all hover:brightness-105 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-color)]";

const secondaryBtnCls =
  "rounded-xl border border-[var(--input-border)] bg-[var(--form-background)] px-5 py-2.5 text-[13.5px] font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--hover-surface)] hover:border-[var(--primary-color)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-color)]";

export function BusinessProfileView({ businessId }: BusinessProfileViewProps) {
  const [profiles, setProfiles] = useState<Record<string, BusinessProfileRecord>>(
    DEFAULT_BUSINESS_PROFILES
  );
  const [hydrated, setHydrated] = useState(false);

  // Hydrate persisted client-side changes after mount
  useEffect(() => {
    setProfiles(loadStoredProfiles());
    setHydrated(true);
  }, []);

  // Resolve current profile (defaults to Vertex Components Ltd record when id is missing)
  const resolvedId = profiles[businessId] ? businessId : "vertex-mfg";
  const activeProfile = profiles[resolvedId] ?? DEFAULT_BUSINESS_PROFILES["vertex-mfg"];

  const [form, setForm] = useState<FormDraft>({
    businessName: activeProfile.businessName,
    businessType: activeProfile.businessType,
    category: activeProfile.category,
    gstId: activeProfile.gstId,
    registrationNo: activeProfile.registrationNo,
    establishedDate: activeProfile.establishedDate,
  });
  const [formErrors, setFormErrors] = useState<Partial<Record<keyof FormDraft, string>>>({});
  const [toast, setToast] = useState<ToastState | null>(null);

  // Branch modal state
  const [branchModalOpen, setBranchModalOpen] = useState(false);
  const [editingBranchId, setEditingBranchId] = useState<string | null>(null);
  const [branchDraft, setBranchDraft] = useState<BranchFormDraft>(emptyBranchDraft);
  const [branchErrors, setBranchErrors] = useState<Partial<Record<keyof BranchFormDraft, string>>>({});
  const branchDialogRef = useRef<HTMLDialogElement>(null);

  // Delete confirmation modal state
  const [deleteTarget, setDeleteTarget] = useState<BranchRecord | null>(null);
  const deleteDialogRef = useRef<HTMLDialogElement>(null);

  // Sync form when switching business or loading from localStorage
  useEffect(() => {
    const p = profiles[resolvedId];
    if (!p) return;
    setForm({
      businessName: p.businessName,
      businessType: p.businessType,
      category: p.category,
      gstId: p.gstId,
      registrationNo: p.registrationNo,
      establishedDate: p.establishedDate,
    });
    setFormErrors({});
  }, [resolvedId, hydrated, profiles]);

  // Auto-dismiss toast notifications
  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3400);
    return () => window.clearTimeout(timer);
  }, [toast]);

  // Sync native <dialog> for Add / Edit Branch
  useEffect(() => {
    const dialog = branchDialogRef.current;
    if (!dialog) return;
    if (branchModalOpen && !dialog.open) {
      dialog.showModal();
    } else if (!branchModalOpen && dialog.open) {
      dialog.close();
    }
  }, [branchModalOpen]);

  // Sync native <dialog> for Delete Branch Confirmation
  useEffect(() => {
    const dialog = deleteDialogRef.current;
    if (!dialog) return;
    if (deleteTarget && !dialog.open) {
      dialog.showModal();
    } else if (!deleteTarget && dialog.open) {
      dialog.close();
    }
  }, [deleteTarget]);

  const showToast = (message: string, tone: ToastState["tone"] = "success") => {
    setToast({ message, tone });
  };

  const persistProfileUpdate = (updated: BusinessProfileRecord) => {
    setProfiles((prev) => {
      const next = { ...prev, [updated.businessId]: updated };
      saveStoredProfiles(next);
      return next;
    });
  };

  const handleClearForm = () => {
    setForm({
      businessName: "",
      businessType: "Private Limited",
      category: "Retail & Distribution",
      gstId: "",
      registrationNo: "",
      establishedDate: "",
    });
    setFormErrors({});
    showToast("Form fields cleared.", "info");
  };

  const validateProfileForm = (): boolean => {
    const errors: Partial<Record<keyof FormDraft, string>> = {};
    if (!form.businessName.trim()) {
      errors.businessName = "Business name is required.";
    }
    if (!form.businessType) {
      errors.businessType = "Select a business type.";
    }
    if (!form.category) {
      errors.category = "Select a business category.";
    }
    if (form.gstId.trim() && form.gstId.trim().length < 8) {
      errors.gstId = "Enter a valid GST / Tax ID.";
    }
    if (!form.establishedDate) {
      errors.establishedDate = "Select the established date.";
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleUpdateProfile = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validateProfileForm()) {
      showToast("Please fix the highlighted fields before saving.", "error");
      return;
    }

    const updated: BusinessProfileRecord = {
      ...activeProfile,
      businessName: form.businessName.trim(),
      businessType: form.businessType,
      category: form.category,
      gstId: form.gstId.trim(),
      registrationNo: form.registrationNo.trim(),
      establishedDate: form.establishedDate,
    };

    persistProfileUpdate(updated);
    showToast("Business profile updated successfully.", "success");
  };

  const openAddBranchModal = () => {
    setEditingBranchId(null);
    setBranchDraft(emptyBranchDraft);
    setBranchErrors({});
    setBranchModalOpen(true);
  };

  const openEditBranchModal = (branch: BranchRecord) => {
    setEditingBranchId(branch.id);
    setBranchDraft({
      name: branch.name,
      location: branch.location,
      contact: branch.contact,
      status: branch.status,
    });
    setBranchErrors({});
    setBranchModalOpen(true);
  };

  const handleSaveBranch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const errors: Partial<Record<keyof BranchFormDraft, string>> = {};
    if (!branchDraft.name.trim()) {
      errors.name = "Branch name is required.";
    }
    if (!branchDraft.location.trim()) {
      errors.location = "Location is required.";
    }
    if (!branchDraft.contact.trim() || branchDraft.contact.trim().length < 8) {
      errors.contact = "Enter a valid contact number.";
    }
    setBranchErrors(errors);
    if (Object.keys(errors).length > 0) return;

    let nextBranches: BranchRecord[];
    if (editingBranchId) {
      nextBranches = activeProfile.branches.map((br) =>
        br.id === editingBranchId
          ? {
              ...br,
              name: branchDraft.name.trim(),
              location: branchDraft.location.trim(),
              contact: branchDraft.contact.trim(),
              status: branchDraft.status,
            }
          : br
      );
      showToast("Branch updated successfully.", "success");
    } else {
      const newBranch: BranchRecord = {
        id: `br-${Date.now()}`,
        name: branchDraft.name.trim(),
        location: branchDraft.location.trim(),
        contact: branchDraft.contact.trim(),
        status: branchDraft.status,
      };
      nextBranches = [...activeProfile.branches, newBranch];
      showToast("New branch added successfully.", "success");
    }

    persistProfileUpdate({ ...activeProfile, branches: nextBranches });
    setBranchModalOpen(false);
  };

  const handleConfirmDeleteBranch = () => {
    if (!deleteTarget) return;
    const nextBranches = activeProfile.branches.filter((br) => br.id !== deleteTarget.id);
    persistProfileUpdate({ ...activeProfile, branches: nextBranches });
    showToast(`Removed "${deleteTarget.name}".`, "info");
    setDeleteTarget(null);
  };

  return (
    <div className="space-y-5 text-[var(--text-primary)]">
      {/* Toast Feedback Banner */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-xl border px-4 py-3 text-[13.5px] font-semibold shadow-lg backdrop-blur-md transition-all bg-[var(--card-background)] ${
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

      {/* Page Header */}
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-1">
        <div className="flex items-center gap-3.5">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--border-color)] bg-[var(--active-surface)] text-[var(--primary-color)]">
            <Store className="h-6 w-6" strokeWidth={2} />
          </span>
          <div>
            <h2 className="text-[22px] sm:text-[24px] font-extrabold tracking-tight text-[var(--text-primary)] leading-tight">
              Business Profile
            </h2>
            <p className="mt-0.5 text-[13.5px] text-[var(--text-secondary)]">
              View and manage your business details and operational information
            </p>
          </div>
        </div>
      </header>

      {/* Business Summary Panel (4 sections with vertical dividers) */}
      <section aria-label="Business summary" className={cardCls}>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[var(--divider-color)]">
          {/* Section 1: Business Information */}
          <div className="flex items-center gap-3.5 p-5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-500/12 text-violet-600 dark:bg-violet-400/18 dark:text-violet-300">
              <Store className="h-5.5 w-5.5" strokeWidth={2} />
            </span>
            <div className="min-w-0">
              <p className="truncate text-[15.5px] font-bold text-[var(--text-primary)] leading-snug">
                {activeProfile.businessName}
              </p>
              <p className="truncate text-[12.5px] text-[var(--text-secondary)]">
                {activeProfile.category}
              </p>
            </div>
          </div>

          {/* Section 2: Established Date */}
          <div className="flex items-center gap-3.5 p-5">
            <span
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
              style={{
                backgroundColor: "var(--badge-success-bg)",
                color: "var(--success-color)",
              }}
            >
              <Calendar className="h-5.5 w-5.5" strokeWidth={2} />
            </span>
            <div className="min-w-0">
              <p className="text-[12px] font-medium text-[var(--text-secondary)]">
                Established Date
              </p>
              <p className="text-[16.5px] font-extrabold text-[var(--text-primary)] leading-snug">
                {formatDisplayDate(activeProfile.establishedDate)}
              </p>
            </div>
          </div>

          {/* Section 3: Business Size */}
          <div className="flex items-center gap-3.5 p-5 sm:border-t xl:border-t-0 border-[var(--divider-color)]">
            <span
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
              style={{
                backgroundColor: "var(--badge-info-bg)",
                color: "var(--primary-color)",
              }}
            >
              <Users className="h-5.5 w-5.5" strokeWidth={2} />
            </span>
            <div className="min-w-0">
              <p className="text-[12px] font-medium text-[var(--text-secondary)]">
                Business Size
              </p>
              <p className="text-[16.5px] font-extrabold text-[var(--text-primary)] leading-snug">
                {activeProfile.businessSize}
              </p>
            </div>
          </div>

          {/* Section 4: Number of Branches */}
          <div className="flex items-center gap-3.5 p-5 sm:border-t xl:border-t-0 border-[var(--divider-color)]">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-purple-500/12 text-purple-600 dark:bg-purple-400/18 dark:text-purple-300">
              <Network className="h-5.5 w-5.5" strokeWidth={2} />
            </span>
            <div className="min-w-0">
              <p className="text-[12px] font-medium text-[var(--text-secondary)]">
                No. of Branches
              </p>
              <p className="text-[18px] font-extrabold text-[var(--text-primary)] leading-snug">
                {activeProfile.branches.length}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Two-Column Content */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        {/* LEFT: Edit Business Details */}
        <section className={`xl:col-span-7 p-5 sm:p-6 ${cardCls}`}>
          <div className="flex items-center gap-2.5 pb-4 mb-5 border-b border-[var(--divider-color)]">
            <SquarePen className="h-5 w-5 text-[var(--primary-color)]" strokeWidth={2} />
            <h3 className="text-[17px] font-bold text-[var(--text-primary)]">
              Edit Business Details
            </h3>
          </div>

          <form onSubmit={handleUpdateProfile} noValidate className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Business Name */}
              <div>
                <label
                  htmlFor="bp-name"
                  className="mb-1.5 block text-[12.5px] font-semibold text-[var(--text-primary)]"
                >
                  Business Name <span className="text-[var(--error-color)]">*</span>
                </label>
                <input
                  id="bp-name"
                  type="text"
                  value={form.businessName}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, businessName: e.target.value }));
                    if (formErrors.businessName) {
                      setFormErrors((prev) => ({ ...prev, businessName: undefined }));
                    }
                  }}
                  placeholder="Enter business name"
                  className={inputCls}
                />
                {formErrors.businessName && (
                  <p role="alert" className="mt-1 text-[11.5px] text-[var(--error-color)]">
                    {formErrors.businessName}
                  </p>
                )}
              </div>

              {/* Business Type */}
              <div>
                <label
                  htmlFor="bp-type"
                  className="mb-1.5 block text-[12.5px] font-semibold text-[var(--text-primary)]"
                >
                  Business Type <span className="text-[var(--error-color)]">*</span>
                </label>
                <select
                  id="bp-type"
                  value={form.businessType}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      businessType: e.target.value as BusinessTypeOption,
                    }))
                  }
                  className={`${inputCls} cursor-pointer`}
                >
                  {BUSINESS_TYPE_OPTIONS.map((opt) => (
                    <option
                      key={opt}
                      value={opt}
                      className="bg-[var(--card-background)] text-[var(--text-primary)]"
                    >
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              {/* Category */}
              <div>
                <label
                  htmlFor="bp-category"
                  className="mb-1.5 block text-[12.5px] font-semibold text-[var(--text-primary)]"
                >
                  Category <span className="text-[var(--error-color)]">*</span>
                </label>
                <select
                  id="bp-category"
                  value={form.category}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      category: e.target.value as BusinessCategoryOption,
                    }))
                  }
                  className={`${inputCls} cursor-pointer`}
                >
                  {BUSINESS_CATEGORY_OPTIONS.map((opt) => (
                    <option
                      key={opt}
                      value={opt}
                      className="bg-[var(--card-background)] text-[var(--text-primary)]"
                    >
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              {/* GST / Tax ID */}
              <div>
                <label
                  htmlFor="bp-gst"
                  className="mb-1.5 block text-[12.5px] font-semibold text-[var(--text-primary)]"
                >
                  GST / Tax ID
                </label>
                <input
                  id="bp-gst"
                  type="text"
                  value={form.gstId}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, gstId: e.target.value.toUpperCase() }));
                    if (formErrors.gstId) {
                      setFormErrors((prev) => ({ ...prev, gstId: undefined }));
                    }
                  }}
                  placeholder="e.g. 33AABCV1234F1Z5"
                  className={`${inputCls} font-mono tracking-wide`}
                />
                {formErrors.gstId && (
                  <p role="alert" className="mt-1 text-[11.5px] text-[var(--error-color)]">
                    {formErrors.gstId}
                  </p>
                )}
              </div>

              {/* Registration No. */}
              <div>
                <label
                  htmlFor="bp-reg"
                  className="mb-1.5 block text-[12.5px] font-semibold text-[var(--text-primary)]"
                >
                  Registration No.
                </label>
                <input
                  id="bp-reg"
                  type="text"
                  value={form.registrationNo}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      registrationNo: e.target.value.toUpperCase(),
                    }))
                  }
                  placeholder="e.g. U72900TN2023PTC123456"
                  className={`${inputCls} font-mono tracking-wide`}
                />
              </div>

              {/* Established On Date Picker */}
              <div>
                <label
                  htmlFor="bp-date"
                  className="mb-1.5 block text-[12.5px] font-semibold text-[var(--text-primary)]"
                >
                  Established On <span className="text-[var(--error-color)]">*</span>
                </label>
                <input
                  id="bp-date"
                  type="date"
                  value={form.establishedDate}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, establishedDate: e.target.value }));
                    if (formErrors.establishedDate) {
                      setFormErrors((prev) => ({
                        ...prev,
                        establishedDate: undefined,
                      }));
                    }
                  }}
                  className={`${inputCls} cursor-pointer`}
                />
                {formErrors.establishedDate ? (
                  <p role="alert" className="mt-1 text-[11.5px] text-[var(--error-color)]">
                    {formErrors.establishedDate}
                  </p>
                ) : (
                  form.establishedDate && (
                    <p className="mt-1 text-[11px] text-[var(--text-secondary)]">
                      Selected: {formatDisplayDate(form.establishedDate)}
                    </p>
                  )
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-end gap-3 pt-3 border-t border-[var(--divider-color)]">
              <button
                type="button"
                onClick={handleClearForm}
                className={secondaryBtnCls}
              >
                Clear
              </button>
              <button type="submit" className={primaryBtnCls}>
                <Save className="h-4 w-4" strokeWidth={2.2} />
                Update Profile
              </button>
            </div>
          </form>
        </section>

        {/* RIGHT: Business Overview + Operational Details */}
        <div className="xl:col-span-5 space-y-5">
          {/* Business Overview */}
          <section className={`p-5 ${cardCls}`}>
            <div className="flex items-center gap-2.5 pb-3.5 mb-4 border-b border-[var(--divider-color)]">
              <Info className="h-5 w-5 text-[var(--primary-color)]" strokeWidth={2} />
              <h3 className="text-[17px] font-bold text-[var(--text-primary)]">
                Business Overview
              </h3>
            </div>

            <div className="flex items-start gap-4">
              <span className="flex h-18 w-18 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[var(--primary-color)] to-[var(--secondary-color)] text-white dark:text-[#071426] shadow-sm">
                <Store className="h-9 w-9" strokeWidth={1.9} />
              </span>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h4 className="text-[16.5px] font-extrabold text-[var(--text-primary)] leading-snug">
                    {activeProfile.businessName}
                  </h4>
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11.5px] font-bold"
                    style={{
                      backgroundColor: "var(--badge-success-bg)",
                      color: "var(--success-color)",
                    }}
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: "var(--success-color)" }}
                    />
                    {activeProfile.status}
                  </span>
                </div>
                <p className="mt-2 text-[13px] leading-relaxed text-[var(--text-secondary)]">
                  {activeProfile.description}
                </p>
              </div>
            </div>
          </section>

          {/* Operational Details */}
          <section className={`p-5 ${cardCls}`}>
            <div className="flex items-center gap-2.5 pb-3.5 mb-2 border-b border-[var(--divider-color)]">
              <Settings className="h-5 w-5 text-[var(--primary-color)]" strokeWidth={2} />
              <h3 className="text-[17px] font-bold text-[var(--text-primary)]">
                Operational Details
              </h3>
            </div>

            <ul className="divide-y divide-[var(--divider-color)]">
              <li className="flex items-center justify-between gap-3 py-3">
                <span className="flex items-center gap-2.5 text-[13.5px] text-[var(--text-secondary)]">
                  <Clock className="h-4.5 w-4.5 text-[var(--primary-color)]" />
                  Working Hours
                </span>
                <span className="text-[13.5px] font-semibold text-[var(--text-primary)]">
                  {activeProfile.workingHours}
                </span>
              </li>
              <li className="flex items-center justify-between gap-3 py-3">
                <span className="flex items-center gap-2.5 text-[13.5px] text-[var(--text-secondary)]">
                  <CalendarDays className="h-4.5 w-4.5 text-[var(--primary-color)]" />
                  Working Days
                </span>
                <span className="text-[13.5px] font-semibold text-[var(--text-primary)]">
                  {activeProfile.workingDays}
                </span>
              </li>
              <li className="flex items-center justify-between gap-3 py-3">
                <span className="flex items-center gap-2.5 text-[13.5px] text-[var(--text-secondary)]">
                  <Users className="h-4.5 w-4.5 text-[var(--primary-color)]" />
                  No. of Employees
                </span>
                <span className="text-[13.5px] font-semibold text-[var(--text-primary)]">
                  {activeProfile.employees}
                </span>
              </li>
            </ul>
          </section>
        </div>
      </div>

      {/* FULL-WIDTH: Branch Information Table */}
      <section className={`p-5 sm:p-6 ${cardCls}`}>
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[var(--divider-color)]">
          <div className="flex items-center gap-2.5">
            <Network className="h-5 w-5 text-[var(--primary-color)]" strokeWidth={2} />
            <h3 className="text-[17px] font-bold text-[var(--text-primary)]">
              Branch Information
            </h3>
          </div>

          <button
            type="button"
            onClick={openAddBranchModal}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--primary-color)] px-4 py-2 text-[13px] font-bold text-white dark:text-[#071426] shadow-sm transition-all hover:brightness-105 cursor-pointer"
          >
            <Plus className="h-4 w-4" strokeWidth={2.5} />
            Add Branch
          </button>
        </div>

        <div className="mt-3 overflow-x-auto dash-scroll">
          <table className="w-full min-w-[680px] text-left border-collapse">
            <thead>
              <tr className="bg-[var(--table-header-bg)] border-b border-[var(--divider-color)] text-[12px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                <th className="py-3 px-4 rounded-tl-lg">Branch Name</th>
                <th className="py-3 px-4">Location</th>
                <th className="py-3 px-4">Contact No.</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right rounded-tr-lg">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--divider-color)] text-[13.5px]">
              {activeProfile.branches.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-[var(--text-secondary)]">
                    No branches listed yet. Click{" "}
                    <button
                      type="button"
                      onClick={openAddBranchModal}
                      className="font-semibold text-[var(--primary-color)] hover:underline cursor-pointer"
                    >
                      Add Branch
                    </button>{" "}
                    to create one.
                  </td>
                </tr>
              ) : (
                activeProfile.branches.map((branch) => (
                  <tr
                    key={branch.id}
                    className="transition-colors hover:bg-[var(--hover-surface)]"
                  >
                    <td className="py-3.5 px-4 font-semibold text-[var(--text-primary)]">
                      {branch.name}
                    </td>
                    <td className="py-3.5 px-4 text-[var(--text-secondary)]">
                      {branch.location}
                    </td>
                    <td className="py-3.5 px-4 font-mono text-[13px] text-[var(--text-primary)]">
                      {branch.contact}
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11.5px] font-bold"
                        style={
                          branch.status === "Active"
                            ? {
                                backgroundColor: "var(--badge-success-bg)",
                                color: "var(--success-color)",
                              }
                            : {
                                backgroundColor: "var(--hover-surface)",
                                color: "var(--text-secondary)",
                              }
                        }
                      >
                        <span
                          className="h-1.5 w-1.5 rounded-full"
                          style={{
                            backgroundColor:
                              branch.status === "Active"
                                ? "var(--success-color)"
                                : "var(--text-secondary)",
                          }}
                        />
                        {branch.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="inline-flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => openEditBranchModal(branch)}
                          aria-label={`Edit ${branch.name}`}
                          title={`Edit ${branch.name}`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[var(--text-secondary)] hover:bg-[var(--active-surface)] hover:text-[var(--primary-color)] transition-colors cursor-pointer"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(branch)}
                          aria-label={`Delete ${branch.name}`}
                          title={`Delete ${branch.name}`}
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
      </section>

      {/* Add / Edit Branch Modal */}
      <dialog
        ref={branchDialogRef}
        onClose={() => setBranchModalOpen(false)}
        onClick={(e) => {
          if (e.target === branchDialogRef.current) setBranchModalOpen(false);
        }}
        className="app-modal max-w-[480px]"
        aria-modal="true"
      >
        {branchModalOpen && (
          <div className="relative rounded-2xl border border-[var(--border-color)] bg-[var(--card-background)] p-6 text-[var(--text-primary)] shadow-2xl">
            <button
              type="button"
              onClick={() => setBranchModalOpen(false)}
              aria-label="Close branch modal"
              className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-color)] text-[var(--text-secondary)] hover:bg-[var(--hover-surface)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <h3 className="text-[19px] font-extrabold text-[var(--text-primary)]">
              {editingBranchId ? "Edit Branch" : "Add New Branch"}
            </h3>
            <p className="mt-1 text-[13px] text-[var(--text-secondary)]">
              {editingBranchId
                ? "Update location, contact details, or operating status."
                : "Register a new branch or warehouse under this business."}
            </p>

            <form onSubmit={handleSaveBranch} noValidate className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="br-name"
                  className="mb-1.5 block text-[12.5px] font-semibold text-[var(--text-primary)]"
                >
                  Branch Name <span className="text-[var(--error-color)]">*</span>
                </label>
                <input
                  id="br-name"
                  type="text"
                  value={branchDraft.name}
                  onChange={(e) => {
                    setBranchDraft((prev) => ({ ...prev, name: e.target.value }));
                    if (branchErrors.name) {
                      setBranchErrors((prev) => ({ ...prev, name: undefined }));
                    }
                  }}
                  placeholder="e.g. Regional Office"
                  className={inputCls}
                />
                {branchErrors.name && (
                  <p role="alert" className="mt-1 text-[11.5px] text-[var(--error-color)]">
                    {branchErrors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="br-location"
                  className="mb-1.5 block text-[12.5px] font-semibold text-[var(--text-primary)]"
                >
                  Location <span className="text-[var(--error-color)]">*</span>
                </label>
                <input
                  id="br-location"
                  type="text"
                  value={branchDraft.location}
                  onChange={(e) => {
                    setBranchDraft((prev) => ({ ...prev, location: e.target.value }));
                    if (branchErrors.location) {
                      setBranchErrors((prev) => ({ ...prev, location: undefined }));
                    }
                  }}
                  placeholder="Full street address and postal code"
                  className={inputCls}
                />
                {branchErrors.location && (
                  <p role="alert" className="mt-1 text-[11.5px] text-[var(--error-color)]">
                    {branchErrors.location}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="br-contact"
                    className="mb-1.5 block text-[12.5px] font-semibold text-[var(--text-primary)]"
                  >
                    Contact No. <span className="text-[var(--error-color)]">*</span>
                  </label>
                  <input
                    id="br-contact"
                    type="tel"
                    value={branchDraft.contact}
                    onChange={(e) => {
                      setBranchDraft((prev) => ({ ...prev, contact: e.target.value }));
                      if (branchErrors.contact) {
                        setBranchErrors((prev) => ({ ...prev, contact: undefined }));
                      }
                    }}
                    placeholder="+91 98765 00000"
                    className={inputCls}
                  />
                  {branchErrors.contact && (
                    <p role="alert" className="mt-1 text-[11.5px] text-[var(--error-color)]">
                      {branchErrors.contact}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="br-status"
                    className="mb-1.5 block text-[12.5px] font-semibold text-[var(--text-primary)]"
                  >
                    Status
                  </label>
                  <select
                    id="br-status"
                    value={branchDraft.status}
                    onChange={(e) =>
                      setBranchDraft((prev) => ({
                        ...prev,
                        status: e.target.value as BranchStatus,
                      }))
                    }
                    className={`${inputCls} cursor-pointer`}
                  >
                    <option
                      value="Active"
                      className="bg-[var(--card-background)] text-[var(--text-primary)]"
                    >
                      Active
                    </option>
                    <option
                      value="Inactive"
                      className="bg-[var(--card-background)] text-[var(--text-primary)]"
                    >
                      Inactive
                    </option>
                  </select>
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setBranchModalOpen(false)}
                  className={secondaryBtnCls}
                >
                  Cancel
                </button>
                <button type="submit" className={primaryBtnCls}>
                  {editingBranchId ? "Save Changes" : "Add Branch"}
                </button>
              </div>
            </form>
          </div>
        )}
      </dialog>

      {/* Delete Branch Confirmation Modal */}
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
                  Delete Branch?
                </h3>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-[var(--text-secondary)]">
                  Are you sure you want to remove{" "}
                  <strong className="text-[var(--text-primary)]">
                    {deleteTarget.name}
                  </strong>
                  ? This will update your branch count immediately.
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
                onClick={handleConfirmDeleteBranch}
                className="rounded-xl bg-[var(--error-color)] px-4.5 py-2.5 text-[13.5px] font-bold text-white hover:brightness-95 cursor-pointer"
              >
                Delete Branch
              </button>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
