import {
  AlignLeft,
  ArrowDown,
  ArrowUp,
  Bot,
  Building2,
  Check,
  CircleDot,
  LayoutGrid,
  Shapes,
  Tag,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Badge, Button } from "../../../components/common";
import type {
  AppColumnKey,
  AppItem,
  AppSortConfig,
  AppSortField,
} from "../../../types/appLibrary.types";
import { cn } from "../../../utils/helpers";
import { AppBrandIcon } from "./AppBrandIcon";

interface AppDataGridProps {
  apps: AppItem[];
  showBadges: boolean;
  sortConfig: AppSortConfig;
  onSortChange: (sort: AppSortConfig) => void;
  hiddenColumns: AppColumnKey[];
  selectedIds: string[];
  onToggleSelect: (appId: string) => void;
  onToggleSelectAll: () => void;
  onBulkConnect: (connect: boolean) => void;
  onClearSelection: () => void;
  onToggleConnect: (appId: string) => void;
  onSelect: (app: AppItem) => void;
}

type ResizableColumn = "app" | AppColumnKey;

const DEFAULT_WIDTHS: Record<ResizableColumn, number> = {
  app: 196,
  category: 108,
  whatItDoes: 270,
  tags: 220,
  agents: 88,
  developer: 136,
  version: 76,
  status: 118,
};

function AgentSparkIcon() {
  return (
    <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
      <circle cx="8" cy="3.5" r="2" fill="#f43f5e" />
      <circle cx="11.9" cy="5.8" r="2" fill="#f59e0b" />
      <circle cx="11.9" cy="10.2" r="2" fill="#10b981" />
      <circle cx="8" cy="12.5" r="2" fill="#3b82f6" />
      <circle cx="4.1" cy="10.2" r="2" fill="#8b5cf6" />
      <circle cx="4.1" cy="5.8" r="2" fill="#ec4899" />
    </svg>
  );
}

export function AppDataGrid({
  apps,
  showBadges,
  sortConfig,
  onSortChange,
  hiddenColumns,
  selectedIds,
  onToggleSelect,
  onToggleSelectAll,
  onBulkConnect,
  onClearSelection,
  onToggleConnect,
  onSelect,
}: AppDataGridProps) {
  const [columnWidths, setColumnWidths] =
    useState<Record<ResizableColumn, number>>(DEFAULT_WIDTHS);
  const resizeStateRef = useRef<{
    col: ResizableColumn;
    startX: number;
    startWidth: number;
  } | null>(null);

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      const active = resizeStateRef.current;
      if (!active) return;
      const delta = event.clientX - active.startX;
      const nextWidth = Math.max(72, Math.min(480, active.startWidth + delta));
      setColumnWidths((prev) => ({ ...prev, [active.col]: nextWidth }));
    };

    const handleMouseUp = () => {
      if (!resizeStateRef.current) return;
      resizeStateRef.current = null;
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

  const startColumnResize = (col: ResizableColumn, startX: number) => {
    resizeStateRef.current = {
      col,
      startX,
      startWidth: columnWidths[col],
    };
    document.body.style.cursor = "col-resize";
    document.body.style.userSelect = "none";
  };

  const handleHeaderSort = (field: AppSortField) => {
    if (sortConfig.field !== field) {
      onSortChange({ field, direction: "asc" });
      return;
    }
    if (sortConfig.direction === "asc") {
      onSortChange({ field, direction: "desc" });
      return;
    }
    onSortChange({ field: "none", direction: "asc" });
  };

  const isVisible = (col: AppColumnKey) => !hiddenColumns.includes(col);
  const allSelected = apps.length > 0 && selectedIds.length === apps.length;

  const renderSortIcon = (field: AppSortField) => {
    if (sortConfig.field !== field) return null;
    return sortConfig.direction === "asc" ? (
      <ArrowUp className="h-3 w-3 shrink-0 text-text-primary" />
    ) : (
      <ArrowDown className="h-3 w-3 shrink-0 text-text-primary" />
    );
  };

  const renderResizeHandle = (col: ResizableColumn) => (
    <span
      role="separator"
      aria-orientation="vertical"
      onClick={(event) => event.stopPropagation()}
      onMouseDown={(event) => {
        event.stopPropagation();
        startColumnResize(col, event.clientX);
      }}
      title="Drag to resize column"
      className="group/col-resize absolute inset-y-0 -right-1 z-30 flex w-2 cursor-col-resize justify-center"
    >
      <span className="h-full w-[2px] transition-colors group-hover/col-resize:bg-border-strong" />
    </span>
  );

  return (
    <div className="flex w-full flex-col">
      {selectedIds.length > 0 ? (
        <div className="flex items-center justify-between border-t border-border-subtle bg-bg-subtle px-4 py-1.5 text-[12px]">
          <span className="font-medium text-text-primary">
            {selectedIds.length} selected
          </span>
          <div className="flex items-center gap-2">
            <Button size="sm" variant="outline" onClick={() => onBulkConnect(true)}>
              Connect selected
            </Button>
            <Button size="sm" variant="outline" onClick={() => onBulkConnect(false)}>
              Disconnect selected
            </Button>
            <Button size="sm" variant="ghost" onClick={onClearSelection}>
              Clear
            </Button>
          </div>
        </div>
      ) : null}

      <div className="no-scrollbar w-full overflow-x-auto border-t border-border-subtle bg-white">
        <table className="w-max min-w-full table-fixed border-separate border-spacing-0 text-left">
          <thead>
            <tr className="h-[34px] bg-white text-[12px] font-[450] text-text-muted">
              <th className="sticky left-0 z-30 w-[38px] min-w-[38px] border-r border-b border-border-subtle bg-white px-2 text-center font-normal">
                <input
                  type="checkbox"
                  checked={allSelected}
                  onChange={onToggleSelectAll}
                  aria-label="Select all apps"
                  className="h-3.5 w-3.5 cursor-pointer align-middle accent-primary"
                />
              </th>

              <th
                style={{ width: columnWidths.app, minWidth: columnWidths.app }}
                onClick={() => handleHeaderSort("name")}
                className="sticky left-[38px] z-30 cursor-pointer border-r border-b border-border-default bg-white px-2.5 shadow-[4px_0_8px_-4px_rgba(0,0,0,0.08)] select-none hover:bg-[#f6f6f8]"
              >
                <span className="inline-flex items-center gap-1.5">
                  <LayoutGrid className="h-3.5 w-3.5 stroke-[1.6]" />
                  <span>App</span>
                  {renderSortIcon("name")}
                </span>
                {renderResizeHandle("app")}
              </th>

              {isVisible("category") ? (
                <th
                  style={{ width: columnWidths.category, minWidth: columnWidths.category }}
                  onClick={() => handleHeaderSort("category")}
                  className="relative cursor-pointer border-r border-b border-border-subtle bg-white px-2.5 select-none hover:bg-[#f6f6f8]"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <Shapes className="h-3.5 w-3.5 stroke-[1.6]" />
                    <span>Category</span>
                    {renderSortIcon("category")}
                  </span>
                  {renderResizeHandle("category")}
                </th>
              ) : null}

              {isVisible("whatItDoes") ? (
                <th
                  style={{ width: columnWidths.whatItDoes, minWidth: columnWidths.whatItDoes }}
                  className="relative border-r border-b border-border-subtle bg-white px-2.5 select-none"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <AlignLeft className="h-3.5 w-3.5 stroke-[1.6]" />
                    <span>What it does</span>
                  </span>
                  {renderResizeHandle("whatItDoes")}
                </th>
              ) : null}

              {isVisible("tags") ? (
                <th
                  style={{ width: columnWidths.tags, minWidth: columnWidths.tags }}
                  className="relative border-r border-b border-border-subtle bg-white px-2.5 select-none"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <Tag className="h-3.5 w-3.5 stroke-[1.6]" />
                    <span>Tags</span>
                  </span>
                  {renderResizeHandle("tags")}
                </th>
              ) : null}

              {isVisible("agents") ? (
                <th
                  style={{ width: columnWidths.agents, minWidth: columnWidths.agents }}
                  className="relative border-r border-b border-border-subtle bg-white px-2.5 select-none"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <Bot className="h-3.5 w-3.5 stroke-[1.6]" />
                    <span>Agents</span>
                  </span>
                  {renderResizeHandle("agents")}
                </th>
              ) : null}

              {isVisible("developer") ? (
                <th
                  style={{ width: columnWidths.developer, minWidth: columnWidths.developer }}
                  onClick={() => handleHeaderSort("developer")}
                  className="relative cursor-pointer border-r border-b border-border-subtle bg-white px-2.5 select-none hover:bg-[#f6f6f8]"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <Building2 className="h-3.5 w-3.5 stroke-[1.6]" />
                    <span>Developer</span>
                    {renderSortIcon("developer")}
                  </span>
                  {renderResizeHandle("developer")}
                </th>
              ) : null}

              {isVisible("version") ? (
                <th
                  style={{ width: columnWidths.version, minWidth: columnWidths.version }}
                  className="relative border-r border-b border-border-subtle bg-white px-2.5 select-none"
                >
                  <span>Version</span>
                  {renderResizeHandle("version")}
                </th>
              ) : null}

              {isVisible("status") ? (
                <th
                  style={{ width: columnWidths.status, minWidth: columnWidths.status }}
                  onClick={() => handleHeaderSort("status")}
                  className="relative cursor-pointer border-r border-b border-border-subtle bg-white px-2.5 select-none hover:bg-[#f6f6f8]"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <CircleDot className="h-3.5 w-3.5 stroke-[1.6]" />
                    <span>Status</span>
                    {renderSortIcon("status")}
                  </span>
                  {renderResizeHandle("status")}
                </th>
              ) : null}

              <th className="w-full border-b border-border-subtle bg-white" />
            </tr>
          </thead>

          <tbody className="text-[12.5px]">
            {apps.map((app, index) => {
              const visibleTags = app.tags.slice(0, 3);
              const extraTags = app.tags.length - visibleTags.length;
              const isSelected = selectedIds.includes(app.id);
              const rowBgClass = isSelected
                ? "bg-[#f1f1f4]"
                : "bg-white group-hover:bg-[#f7f7f9]";

              return (
                <tr
                  key={app.id}
                  onClick={() => onSelect(app)}
                  className="group h-9 cursor-pointer transition-colors"
                >
                  <td
                    onClick={(event) => event.stopPropagation()}
                    className={cn(
                      "sticky left-0 z-20 border-r border-b border-border-subtle px-2 text-center text-[12px] text-text-muted",
                      rowBgClass,
                    )}
                  >
                    <span className={cn(isSelected ? "hidden" : "group-hover:hidden")}>
                      {index + 1}
                    </span>
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => onToggleSelect(app.id)}
                      aria-label={`Select ${app.name}`}
                      className={cn(
                        "h-3.5 w-3.5 cursor-pointer align-middle accent-primary",
                        isSelected ? "inline-block" : "hidden group-hover:inline-block",
                      )}
                    />
                  </td>

                  <td
                    className={cn(
                      "sticky left-[38px] z-20 border-r border-b border-border-default px-2.5 shadow-[4px_0_8px_-4px_rgba(0,0,0,0.08)]",
                      rowBgClass,
                    )}
                  >
                    <div className="flex items-center gap-2 overflow-hidden">
                      <AppBrandIcon brandKey={app.brandKey} size="sm" />
                      <span className="truncate font-medium text-text-primary">
                        {app.name}
                      </span>
                      {showBadges && app.badge ? (
                        <Badge variant="neutral" className="shrink-0">
                          {app.badge}
                        </Badge>
                      ) : null}
                    </div>
                  </td>

                  {isVisible("category") ? (
                    <td
                      className={cn(
                        "truncate border-r border-b border-border-subtle px-2.5 text-text-secondary",
                        rowBgClass,
                      )}
                    >
                      {app.category}
                    </td>
                  ) : null}

                  {isVisible("whatItDoes") ? (
                    <td
                      className={cn(
                        "truncate border-r border-b border-border-subtle px-2.5 text-text-secondary",
                        rowBgClass,
                      )}
                    >
                      {app.headline}
                    </td>
                  ) : null}

                  {isVisible("tags") ? (
                    <td
                      className={cn(
                        "overflow-hidden border-r border-b border-border-subtle px-2.5",
                        rowBgClass,
                      )}
                    >
                      <div className="flex items-center gap-1 whitespace-nowrap">
                        {visibleTags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md border border-border-default bg-white px-1.5 py-0.5 text-[11px] leading-none text-text-secondary"
                          >
                            {tag}
                          </span>
                        ))}
                        {extraTags > 0 ? (
                          <span className="ml-0.5 text-[11px] text-text-muted">
                            +{extraTags}
                          </span>
                        ) : null}
                      </div>
                    </td>
                  ) : null}

                  {isVisible("agents") ? (
                    <td
                      className={cn(
                        "border-r border-b border-border-subtle px-2.5 whitespace-nowrap",
                        rowBgClass,
                      )}
                    >
                      <div className="inline-flex items-center gap-1.5 text-text-primary">
                        <AgentSparkIcon />
                        <span>{app.agent}</span>
                      </div>
                    </td>
                  ) : null}

                  {isVisible("developer") ? (
                    <td
                      className={cn(
                        "truncate border-r border-b border-border-subtle px-2.5 text-text-secondary",
                        rowBgClass,
                      )}
                    >
                      {app.developer}
                    </td>
                  ) : null}

                  {isVisible("version") ? (
                    <td
                      className={cn(
                        "border-r border-b border-border-subtle px-2.5 text-text-muted whitespace-nowrap",
                        rowBgClass,
                      )}
                    >
                      v{app.version}
                    </td>
                  ) : null}

                  {isVisible("status") ? (
                    <td
                      className={cn(
                        "border-r border-b border-border-subtle px-2.5 whitespace-nowrap",
                        rowBgClass,
                      )}
                      onClick={(event) => event.stopPropagation()}
                    >
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => onToggleConnect(app.id)}
                        className="h-[25px] px-2 text-[12px] font-[450] whitespace-nowrap text-text-secondary"
                        leftIcon={
                          app.connected ? (
                            <Check className="h-3 w-3 shrink-0 text-text-muted" />
                          ) : undefined
                        }
                      >
                        {app.connected ? "Connected" : "Connect"}
                      </Button>
                    </td>
                  ) : null}

                  <td className={cn("border-b border-border-subtle", rowBgClass)} />
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
