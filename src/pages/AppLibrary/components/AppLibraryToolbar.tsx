import { Columns2, LayoutGrid, Plus, SlidersHorizontal } from "lucide-react";
import { Tabs } from "../../../components/ui/Tabs";
import type { AppFilterTab, AppViewMode } from "../../../types/appLibrary.types";
import { cn } from "../../../utils/helpers";

interface AppLibraryToolbarProps {
  activeTab: AppFilterTab;
  onTabChange: (tab: AppFilterTab) => void;
  totalAppsCount: number;
  connectedCount: number;
  favoritesCount: number;
  viewMode: AppViewMode;
  onViewModeChange: (mode: AppViewMode) => void;
  onOpenEditView: () => void;
  onOpenRequestApp: () => void;
}

export function AppLibraryToolbar({
  activeTab,
  onTabChange,
  totalAppsCount,
  connectedCount,
  favoritesCount,
  viewMode,
  onViewModeChange,
  onOpenEditView,
  onOpenRequestApp,
}: AppLibraryToolbarProps) {
  return (
    <div className="flex h-11 shrink-0 items-center justify-between gap-3 border-b border-border-subtle bg-white px-4">
      <Tabs
        activeId={activeTab}
        onChange={onTabChange}
        items={[
          { id: "all", label: "All apps", count: totalAppsCount },
          { id: "connected", label: "Connected", count: connectedCount },
          { id: "favorites", label: "Favorites", count: favoritesCount },
        ]}
      />

      <div className="flex items-center gap-2">
        <div
          className="inline-flex items-center rounded-md border border-border-default bg-bg-subtle/70 p-0.5"
          role="group"
          aria-label="View layout"
        >
          <button
            type="button"
            onClick={() => onViewModeChange("grid")}
            aria-label="Grid view"
            aria-pressed={viewMode === "grid"}
            className={cn(
              "rounded-md p-1 transition-colors",
              viewMode === "grid"
                ? "bg-white text-text-primary shadow-2xs"
                : "text-text-muted hover:text-text-primary",
            )}
          >
            <LayoutGrid className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onViewModeChange("table")}
            aria-label="Data grid view"
            aria-pressed={viewMode === "table"}
            className={cn(
              "rounded-md p-1 transition-colors",
              viewMode === "table"
                ? "bg-white text-text-primary shadow-2xs"
                : "text-text-muted hover:text-text-primary",
            )}
          >
            <Columns2 className="h-3.5 w-3.5" />
          </button>
        </div>

        <button
          type="button"
          onClick={onOpenEditView}
          className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[12.5px] font-medium text-text-secondary transition-colors hover:bg-bg-subtle hover:text-text-primary"
        >
          <SlidersHorizontal className="h-3.5 w-3.5" />
          <span>Edit View</span>
        </button>

        <button
          type="button"
          onClick={onOpenRequestApp}
          className="inline-flex h-7 items-center gap-1 rounded-md border border-border-default bg-white px-2.5 text-[12.5px] font-medium text-text-primary transition-colors hover:bg-bg-subtle"
        >
          <Plus className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Request app</span>
        </button>
      </div>
    </div>
  );
}
