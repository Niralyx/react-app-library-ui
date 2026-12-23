import {
  ArrowDownCircle,
  ArrowUpDown,
  Check,
  ChevronRight,
  Columns3,
  LayoutList,
  Link2,
  ListFilter,
  RotateCcw,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type {
  AppCategory,
  AppColumnKey,
  AppFilterTab,
  AppSortConfig,
  AppSortField,
  AppViewMode,
} from "../../../types/appLibrary.types";
import { cn } from "../../../utils/helpers";

interface ManageViewDrawerProps {
  open: boolean;
  onClose: () => void;
  viewMode: AppViewMode;
  onViewModeChange: (mode: AppViewMode) => void;
  activeTab: AppFilterTab;
  onTabChange: (tab: AppFilterTab) => void;
  categories: ("All" | AppCategory)[];
  selectedCategory: "All" | AppCategory;
  onCategoryChange: (category: "All" | AppCategory) => void;
  sortConfig: AppSortConfig;
  onSortChange: (sort: AppSortConfig) => void;
  showBadges: boolean;
  onShowBadgesChange: (show: boolean) => void;
  hiddenColumns: AppColumnKey[];
  onToggleColumn: (col: AppColumnKey) => void;
  onExportCsv: () => void;
  onReset: () => void;
}

const COLUMN_OPTIONS: { key: AppColumnKey; label: string }[] = [
  { key: "category", label: "Category" },
  { key: "whatItDoes", label: "What it does" },
  { key: "tags", label: "Tags" },
  { key: "agents", label: "Agents" },
  { key: "developer", label: "Developer" },
  { key: "version", label: "Version" },
  { key: "status", label: "Status" },
];

const SORT_LABELS: Record<AppSortField, string> = {
  none: "None",
  name: "Name",
  category: "Category",
  developer: "Developer",
  status: "Status",
};

export function ManageViewDrawer({
  open,
  onClose,
  viewMode,
  onViewModeChange,
  activeTab,
  onTabChange,
  categories,
  selectedCategory,
  onCategoryChange,
  sortConfig,
  onSortChange,
  showBadges,
  onShowBadgesChange,
  hiddenColumns,
  onToggleColumn,
  onExportCsv,
  onReset,
}: ManageViewDrawerProps) {
  const [width, setWidth] = useState(340);
  const [openSection, setOpenSection] = useState<
    "layout" | "filter" | "sort" | "columns" | null
  >(null);
  const [copied, setCopied] = useState(false);
  const [exported, setExported] = useState(false);
  const draggingRef = useRef(false);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      if (!draggingRef.current) return;
      const nextWidth = Math.min(540, Math.max(270, window.innerWidth - event.clientX));
      setWidth(nextWidth);
    };
    const handleMouseUp = () => {
      draggingRef.current = false;
      document.body.style.cursor = "";
      document.body.style.userSelect = "";
    };
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, []);

  if (!open) return null;

  const startResize = () => {
    draggingRef.current = true;
    document.body.style.cursor = "col-resize";
    document.body.style.userSelect = "none";
  };

  const handleCopyLink = () => {
    const url = `${window.location.origin}${window.location.pathname}?view=${viewMode}&tab=${activeTab}&category=${encodeURIComponent(selectedCategory)}`;
    void navigator.clipboard?.writeText(url);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const handleExport = () => {
    onExportCsv();
    setExported(true);
    window.setTimeout(() => setExported(false), 1800);
  };

  const filterSummary =
    selectedCategory !== "All"
      ? selectedCategory
      : activeTab === "connected"
        ? "Connected"
        : activeTab === "favorites"
          ? "Favorites"
          : "All apps";

  const sortSummary =
    sortConfig.field === "none"
      ? "None"
      : `${SORT_LABELS[sortConfig.field]} (${sortConfig.direction === "asc" ? "A–Z" : "Z–A"})`;

  return (
    <aside
      aria-label="Manage View"
      style={{ width: `${width}px` }}
      className="fixed inset-y-0 right-0 z-40 flex max-w-full flex-col border-l border-border-default bg-white shadow-[-8px_0_24px_-12px_rgba(0,0,0,0.12)]"
    >
      <div
        role="separator"
        aria-orientation="vertical"
        aria-label="Resize Manage View drawer"
        onMouseDown={startResize}
        onDoubleClick={() => setWidth(340)}
        title="Drag to resize (double-click to reset)"
        className="group/resize absolute inset-y-0 -left-1 z-10 flex w-2 cursor-col-resize justify-center"
      >
        <span className="h-full w-[2px] transition-colors group-hover/resize:bg-border-strong" />
      </div>

      <div className="flex h-12 shrink-0 items-center justify-between border-b border-border-subtle px-4">
        <h2 className="text-[13.5px] font-medium text-text-primary">
          Manage View:
        </h2>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close Manage View"
          className="rounded-md p-1 text-text-muted hover:bg-bg-subtle hover:text-text-primary"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="no-scrollbar flex-1 space-y-2.5 overflow-y-auto p-3.5">
        <div className="overflow-hidden rounded-md border border-border-default bg-white">
          <button
            type="button"
            onClick={() =>
              setOpenSection((prev) => (prev === "layout" ? null : "layout"))
            }
            className="flex h-9 w-full items-center justify-between px-3 text-[13px] transition-colors hover:bg-bg-subtle/60"
          >
            <span className="flex items-center gap-2.5 font-[450] text-text-primary">
              <LayoutList className="h-3.5 w-3.5 text-text-muted" />
              <span>Layout</span>
            </span>
            <span className="flex items-center gap-1 text-[12.5px] text-text-muted">
              <span>{viewMode === "grid" ? "Cards" : "Table"}</span>
              <ChevronRight
                className={cn(
                  "h-3.5 w-3.5 transition-transform",
                  openSection === "layout" && "rotate-90",
                )}
              />
            </span>
          </button>

          {openSection === "layout" ? (
            <div className="space-y-2 border-t border-border-subtle bg-bg-sidebar/70 px-3 py-2.5">
              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() => onViewModeChange("grid")}
                  className={cn(
                    "rounded-md border px-2.5 py-1.5 text-[12px] font-medium",
                    viewMode === "grid"
                      ? "border-border-strong bg-white text-text-primary"
                      : "border-border-default bg-transparent text-text-secondary hover:bg-white",
                  )}
                >
                  Cards
                </button>
                <button
                  type="button"
                  onClick={() => onViewModeChange("table")}
                  className={cn(
                    "rounded-md border px-2.5 py-1.5 text-[12px] font-medium",
                    viewMode === "table"
                      ? "border-border-strong bg-white text-text-primary"
                      : "border-border-default bg-transparent text-text-secondary hover:bg-white",
                  )}
                >
                  Table
                </button>
              </div>
              <label className="flex items-center justify-between text-[12px] text-text-secondary">
                <span>Show status badges</span>
                <input
                  type="checkbox"
                  checked={showBadges}
                  onChange={(event) => onShowBadgesChange(event.target.checked)}
                  className="h-3.5 w-3.5 accent-primary"
                />
              </label>
            </div>
          ) : null}

          <div className="border-t border-border-subtle" />

          <button
            type="button"
            onClick={handleCopyLink}
            className="flex h-9 w-full items-center justify-between px-3 text-[13px] transition-colors hover:bg-bg-subtle/60"
          >
            <span className="flex items-center gap-2.5 font-[450] text-text-primary">
              <Link2 className="h-3.5 w-3.5 text-text-muted" />
              <span>Copy Link</span>
            </span>
            {copied ? (
              <span className="inline-flex items-center gap-1 text-[11.5px] text-emerald-600">
                <Check className="h-3 w-3" />
                Copied
              </span>
            ) : null}
          </button>
        </div>

        <div className="overflow-hidden rounded-md border border-border-default bg-white">
          <button
            type="button"
            onClick={() =>
              setOpenSection((prev) => (prev === "filter" ? null : "filter"))
            }
            className="flex h-9 w-full items-center justify-between px-3 text-[13px] transition-colors hover:bg-bg-subtle/60"
          >
            <span className="flex items-center gap-2.5 font-[450] text-text-primary">
              <ListFilter className="h-3.5 w-3.5 text-text-muted" />
              <span>Filter</span>
            </span>
            <span className="flex items-center gap-1 text-[12.5px] text-text-muted">
              <span>{filterSummary}</span>
              <ChevronRight
                className={cn(
                  "h-3.5 w-3.5 transition-transform",
                  openSection === "filter" && "rotate-90",
                )}
              />
            </span>
          </button>

          {openSection === "filter" ? (
            <div className="space-y-2.5 border-t border-border-subtle bg-bg-sidebar/70 px-3 py-2.5">
              <div className="grid grid-cols-3 gap-1.5">
                <button
                  type="button"
                  onClick={() => onTabChange("all")}
                  className={cn(
                    "rounded-md border px-2 py-1 text-[12px] font-medium",
                    activeTab === "all"
                      ? "border-border-strong bg-white text-text-primary"
                      : "border-border-default text-text-secondary hover:bg-white",
                  )}
                >
                  All apps
                </button>
                <button
                  type="button"
                  onClick={() => onTabChange("connected")}
                  className={cn(
                    "rounded-md border px-2 py-1 text-[12px] font-medium",
                    activeTab === "connected"
                      ? "border-border-strong bg-white text-text-primary"
                      : "border-border-default text-text-secondary hover:bg-white",
                  )}
                >
                  Connected
                </button>
                <button
                  type="button"
                  onClick={() => onTabChange("favorites")}
                  className={cn(
                    "rounded-md border px-2 py-1 text-[12px] font-medium",
                    activeTab === "favorites"
                      ? "border-border-strong bg-white text-text-primary"
                      : "border-border-default text-text-secondary hover:bg-white",
                  )}
                >
                  Favorites
                </button>
              </div>
              <div className="flex flex-wrap gap-1">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => onCategoryChange(cat)}
                    className={cn(
                      "rounded-full border px-2.5 py-0.5 text-[11.5px]",
                      selectedCategory === cat
                        ? "border-border-strong bg-white font-medium text-text-primary"
                        : "border-border-default text-text-secondary hover:bg-white",
                    )}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          <div className="border-t border-border-subtle" />

          <button
            type="button"
            onClick={() =>
              setOpenSection((prev) => (prev === "sort" ? null : "sort"))
            }
            className="flex h-9 w-full items-center justify-between px-3 text-[13px] transition-colors hover:bg-bg-subtle/60"
          >
            <span className="flex items-center gap-2.5 font-[450] text-text-primary">
              <ArrowUpDown className="h-3.5 w-3.5 text-text-muted" />
              <span>Sort</span>
            </span>
            <span className="flex items-center gap-1 text-[12.5px] text-text-muted">
              <span>{sortSummary}</span>
              <ChevronRight
                className={cn(
                  "h-3.5 w-3.5 transition-transform",
                  openSection === "sort" && "rotate-90",
                )}
              />
            </span>
          </button>

          {openSection === "sort" ? (
            <div className="space-y-1.5 border-t border-border-subtle bg-bg-sidebar/70 px-3 py-2.5">
              {(Object.keys(SORT_LABELS) as AppSortField[]).map((field) => {
                const isSelected = sortConfig.field === field;
                return (
                  <button
                    key={field}
                    type="button"
                    onClick={() => {
                      if (field === "none") {
                        onSortChange({ field: "none", direction: "asc" });
                        return;
                      }
                      if (isSelected) {
                        onSortChange({
                          field,
                          direction: sortConfig.direction === "asc" ? "desc" : "asc",
                        });
                        return;
                      }
                      onSortChange({ field, direction: "asc" });
                    }}
                    className={cn(
                      "flex w-full items-center justify-between rounded-md px-2 py-1 text-[12px]",
                      isSelected
                        ? "bg-white font-medium text-text-primary"
                        : "text-text-secondary hover:bg-white/70",
                    )}
                  >
                    <span>{SORT_LABELS[field]}</span>
                    {isSelected && field !== "none" ? (
                      <span className="text-[11px] text-text-muted">
                        {sortConfig.direction === "asc" ? "Asc ↑" : "Desc ↓"}
                      </span>
                    ) : null}
                  </button>
                );
              })}
            </div>
          ) : null}

          {viewMode === "table" ? (
            <>
              <div className="border-t border-border-subtle" />
              <button
                type="button"
                onClick={() =>
                  setOpenSection((prev) =>
                    prev === "columns" ? null : "columns",
                  )
                }
                className="flex h-9 w-full items-center justify-between px-3 text-[13px] transition-colors hover:bg-bg-subtle/60"
              >
                <span className="flex items-center gap-2.5 font-[450] text-text-primary">
                  <Columns3 className="h-3.5 w-3.5 text-text-muted" />
                  <span>Columns</span>
                </span>
                <span className="flex items-center gap-1 text-[12.5px] text-text-muted">
                  <span>
                    {COLUMN_OPTIONS.length - hiddenColumns.length}/
                    {COLUMN_OPTIONS.length}
                  </span>
                  <ChevronRight
                    className={cn(
                      "h-3.5 w-3.5 transition-transform",
                      openSection === "columns" && "rotate-90",
                    )}
                  />
                </span>
              </button>

              {openSection === "columns" ? (
                <div className="space-y-1.5 border-t border-border-subtle bg-bg-sidebar/70 px-3 py-2.5">
                  {COLUMN_OPTIONS.map((column) => (
                    <label
                      key={column.key}
                      className="flex items-center justify-between text-[12px] text-text-secondary"
                    >
                      <span>{column.label}</span>
                      <input
                        type="checkbox"
                        checked={!hiddenColumns.includes(column.key)}
                        onChange={() => onToggleColumn(column.key)}
                        className="h-3.5 w-3.5 accent-primary"
                      />
                    </label>
                  ))}
                </div>
              ) : null}
            </>
          ) : null}
        </div>

        <div className="overflow-hidden rounded-md border border-border-default bg-white">
          <button
            type="button"
            onClick={handleExport}
            className="flex h-9 w-full items-center justify-between px-3 text-[13px] transition-colors hover:bg-bg-subtle/60"
          >
            <span className="flex items-center gap-2.5 font-[450] text-text-primary">
              <ArrowDownCircle className="h-3.5 w-3.5 text-text-muted" />
              <span>Export Table</span>
            </span>
            {exported ? (
              <span className="inline-flex items-center gap-1 text-[11.5px] text-emerald-600">
                <Check className="h-3 w-3" />
                CSV
              </span>
            ) : null}
          </button>
        </div>

        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1.5 px-1 py-1 text-[12px] text-text-muted hover:text-text-primary"
        >
          <RotateCcw className="h-3 w-3" />
          <span>Reset view defaults</span>
        </button>
      </div>
    </aside>
  );
}
