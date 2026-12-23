import { SearchX } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Button, EmptyState } from "../../components/common";
import appsJson from "../../data/apps.json";
import { useUIContext } from "../../hooks/useUIContext";
import type {
  AppCategory,
  AppColumnKey,
  AppFilterTab,
  AppItem,
  AppLibraryData,
  AppSection,
  AppSortConfig,
  AppViewMode,
} from "../../types/appLibrary.types";
import { AppCard } from "./components/AppCard";
import { AppDataGrid } from "./components/AppDataGrid";
import { AppDetailDrawer } from "./components/AppDetailDrawer";
import { AppLibraryToolbar } from "./components/AppLibraryToolbar";
import { CategoryPills } from "./components/CategoryPills";
import { ConnectAppWizardModal } from "./components/ConnectAppWizardModal";
import { ManageViewDrawer } from "./components/ManageViewDrawer";
import { RequestAppModal } from "./components/RequestAppModal";
import { getAppRichDetails, type AppFeatureItem } from "./components/appDetailHelpers";

const INITIAL_DATA = appsJson as AppLibraryData;
const STORAGE_KEY = "locally.app-library.state.v1";

const SECTION_ORDER: AppSection[] = [
  "Recommended",
  "Collaboration",
  "Development",
  "CRM",
  "Finance",
  "Communication",
  "Others",
];

interface PersistedAppState {
  apps?: AppItem[];
  favoriteIds?: string[];
  activeWorkflowIds?: string[];
  viewMode?: AppViewMode;
  showBadges?: boolean;
  hiddenColumns?: AppColumnKey[];
}

function loadPersistedState(): PersistedAppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as PersistedAppState;
  } catch {
    return {};
  }
}

function exportAppsToCsv(rows: AppItem[]) {
  const headers = ["Name", "Category", "Headline", "Tags", "Agent", "Developer", "Version", "Status"];
  const escape = (val: string) => `"${val.replace(/"/g, '""')}"`;
  const lines = [
    headers.join(","),
    ...rows.map((app) =>
      [
        escape(app.name),
        escape(app.category),
        escape(app.headline),
        escape(app.tags.join("; ")),
        escape(app.agent),
        escape(app.developer),
        escape(`v${app.version}`),
        escape(app.connected ? "Connected" : "Not Connected"),
      ].join(","),
    ),
  ];

  const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "app-library.csv";
  link.click();
  URL.revokeObjectURL(url);
}

export function AppLibraryPage() {
  const { appSearchQuery, setAppSearchQuery } = useUIContext();
  const [searchParams] = useSearchParams();
  const [persisted] = useState<PersistedAppState>(() => loadPersistedState());

  const [apps, setApps] = useState<AppItem[]>(() =>
    persisted.apps && persisted.apps.length > 0 ? persisted.apps : INITIAL_DATA.apps,
  );
  const [activeTab, setActiveTab] = useState<AppFilterTab>(() => {
    const param = searchParams.get("tab");
    if (param === "connected" || param === "favorites" || param === "all") return param;
    return "all";
  });
  const [selectedCategory, setSelectedCategory] = useState<"All" | AppCategory>(() => {
    const param = searchParams.get("category") as ("All" | AppCategory) | null;
    if (param && INITIAL_DATA.categories.includes(param)) return param;
    return "All";
  });
  const [viewMode, setViewMode] = useState<AppViewMode>(() => {
    const param = searchParams.get("view");
    if (param === "grid" || param === "table") return param;
    return persisted.viewMode ?? "grid";
  });
  const [sortConfig, setSortConfig] = useState<AppSortConfig>({
    field: "none",
    direction: "asc",
  });
  const [showBadges, setShowBadges] = useState(persisted.showBadges ?? true);
  const [hiddenColumns, setHiddenColumns] = useState<AppColumnKey[]>(
    persisted.hiddenColumns ?? [],
  );
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [manageViewOpen, setManageViewOpen] = useState(false);
  const [requestAppOpen, setRequestAppOpen] = useState(false);
  const [selectedAppId, setSelectedAppId] = useState<string | null>(() => {
    const appParam = searchParams.get("app");
    return appParam || null;
  });
  const [favoriteIds, setFavoriteIds] = useState<string[]>(
    persisted.favoriteIds ?? [],
  );
  const [activeWorkflowIds, setActiveWorkflowIds] = useState<string[]>(
    persisted.activeWorkflowIds ?? [],
  );
  const [appFeaturesMap, setAppFeaturesMap] = useState<Record<string, AppFeatureItem[]>>({});
  const [appAgentsMap, setAppAgentsMap] = useState<Record<string, string[]>>({});
  const [wizardState, setWizardState] = useState<{
    appId: string;
    step: 1 | 2 | 3;
  } | null>(null);

  useEffect(() => {
    try {
      const payload: PersistedAppState = {
        apps,
        favoriteIds,
        activeWorkflowIds,
        viewMode,
        showBadges,
        hiddenColumns,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors
    }
  }, [apps, favoriteIds, activeWorkflowIds, viewMode, showBadges, hiddenColumns]);

  const connectedCount = useMemo(
    () => apps.filter((item) => item.connected).length,
    [apps],
  );

  const favoritesCount = useMemo(
    () => apps.filter((item) => favoriteIds.includes(item.id)).length,
    [apps, favoriteIds],
  );

  const filteredApps = useMemo(() => {
    const query = appSearchQuery.trim().toLowerCase();

    const list = apps.filter((app) => {
      if (activeTab === "connected" && !app.connected) return false;
      if (activeTab === "favorites" && !favoriteIds.includes(app.id)) return false;
      if (selectedCategory !== "All" && app.category !== selectedCategory) return false;
      if (!query) return true;

      return (
        app.name.toLowerCase().includes(query) ||
        app.headline.toLowerCase().includes(query) ||
        app.description.toLowerCase().includes(query) ||
        app.category.toLowerCase().includes(query) ||
        app.developer.toLowerCase().includes(query) ||
        app.tags.some((tag) => tag.toLowerCase().includes(query))
      );
    });

    if (sortConfig.field === "none") {
      return list;
    }

    const dir = sortConfig.direction === "asc" ? 1 : -1;
    return [...list].sort((a, b) => {
      switch (sortConfig.field) {
        case "name":
          return a.name.localeCompare(b.name) * dir;
        case "category":
          return a.category.localeCompare(b.category) * dir;
        case "developer":
          return a.developer.localeCompare(b.developer) * dir;
        case "status":
          return (Number(b.connected) - Number(a.connected)) * dir;
        default:
          return 0;
      }
    });
  }, [apps, activeTab, favoriteIds, selectedCategory, appSearchQuery, sortConfig]);

  const groupedSections = useMemo(() => {
    if (sortConfig.field !== "none") {
      return filteredApps.length > 0
        ? [{ title: selectedCategory === "All" ? "Applications" : selectedCategory, items: filteredApps }]
        : [];
    }

    const groups = new Map<AppSection, AppItem[]>();
    for (const app of filteredApps) {
      const existing = groups.get(app.section) ?? [];
      existing.push(app);
      groups.set(app.section, existing);
    }

    return SECTION_ORDER.filter((section) => groups.has(section)).map((section) => ({
      title: section,
      items: groups.get(section) ?? [],
    }));
  }, [filteredApps, sortConfig.field, selectedCategory]);

  const selectedApp = useMemo(
    () => apps.find((item) => item.id === selectedAppId) ?? null,
    [apps, selectedAppId],
  );

  const wizardApp = useMemo(
    () => apps.find((item) => item.id === wizardState?.appId) ?? null,
    [apps, wizardState],
  );

  const handleToggleConnect = (appId: string) => {
    const target = apps.find((item) => item.id === appId);
    if (!target) return;

    if (!target.connected) {
      setWizardState({ appId, step: 1 });
      return;
    }

    setApps((prev) =>
      prev.map((app) =>
        app.id === appId ? { ...app, connected: false } : app,
      ),
    );
  };

  const handleDisconnect = (appId: string) => {
    setApps((prev) =>
      prev.map((app) =>
        app.id === appId ? { ...app, connected: false } : app,
      ),
    );
  };

  const handleWizardComplete = (
    appId: string,
    features: AppFeatureItem[],
    agents: string[],
  ) => {
    setAppFeaturesMap((prev) => ({ ...prev, [appId]: features }));
    setAppAgentsMap((prev) => ({ ...prev, [appId]: agents }));
    setApps((prev) =>
      prev.map((app) =>
        app.id === appId
          ? { ...app, connected: true, agent: agents[0] ?? app.agent }
          : app,
      ),
    );
    setWizardState(null);
  };

  const handleToggleFavorite = (appId: string) => {
    setFavoriteIds((prev) =>
      prev.includes(appId)
        ? prev.filter((id) => id !== appId)
        : [...prev, appId],
    );
  };

  const handleToggleWorkflow = (workflowId: string) => {
    setActiveWorkflowIds((prev) =>
      prev.includes(workflowId)
        ? prev.filter((id) => id !== workflowId)
        : [...prev, workflowId],
    );
  };

  const handleToggleSelect = (appId: string) => {
    setSelectedIds((prev) =>
      prev.includes(appId)
        ? prev.filter((id) => id !== appId)
        : [...prev, appId],
    );
  };

  const handleToggleSelectAll = () => {
    if (selectedIds.length === filteredApps.length) {
      setSelectedIds([]);
      return;
    }
    setSelectedIds(filteredApps.map((app) => app.id));
  };

  const handleBulkConnect = (connect: boolean) => {
    setApps((prev) =>
      prev.map((app) =>
        selectedIds.includes(app.id) ? { ...app, connected: connect } : app,
      ),
    );
    setSelectedIds([]);
  };

  const handleToggleColumn = (column: AppColumnKey) => {
    setHiddenColumns((prev) =>
      prev.includes(column)
        ? prev.filter((item) => item !== column)
        : [...prev, column],
    );
  };

  const handleResetFilters = () => {
    setActiveTab("all");
    setSelectedCategory("All");
    setAppSearchQuery("");
    setSortConfig({ field: "none", direction: "asc" });
    setShowBadges(true);
    setHiddenColumns([]);
    setSelectedIds([]);
  };

  const handleAddCustomApp = (newApp: AppItem) => {
    setApps((prev) => [newApp, ...prev]);
    setSelectedAppId(newApp.id);
  };

  return (
    <div className="flex flex-col">
      <AppLibraryToolbar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        totalAppsCount={Math.max(INITIAL_DATA.totalCatalogCount, apps.length)}
        connectedCount={connectedCount}
        favoritesCount={favoritesCount}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        onOpenEditView={() => setManageViewOpen(true)}
        onOpenRequestApp={() => setRequestAppOpen(true)}
      />

      <div className={viewMode === "table" ? "w-full px-4 pt-4 pb-3" : "w-full px-6 pt-5 pb-0"}>
        <CategoryPills
          categories={INITIAL_DATA.categories}
          selectedCategory={selectedCategory}
          onSelect={setSelectedCategory}
        />
      </div>

      {filteredApps.length === 0 ? (
        <div className="w-full px-6 py-6">
          <EmptyState
            icon={<SearchX className="h-5 w-5" />}
            title={
              activeTab === "favorites"
                ? "No favorite apps yet"
                : "No matching apps found"
            }
            description={
              activeTab === "favorites"
                ? "Star any app card or open an app drawer to bookmark it here."
                : "Try adjusting your category filter, connected tab, or search term."
            }
            action={
              <Button variant="outline" onClick={handleResetFilters}>
                Reset filters
              </Button>
            }
          />
        </div>
      ) : viewMode === "table" ? (
        <AppDataGrid
          apps={filteredApps}
          showBadges={showBadges}
          sortConfig={sortConfig}
          onSortChange={setSortConfig}
          hiddenColumns={hiddenColumns}
          selectedIds={selectedIds}
          onToggleSelect={handleToggleSelect}
          onToggleSelectAll={handleToggleSelectAll}
          onBulkConnect={handleBulkConnect}
          onClearSelection={() => setSelectedIds([])}
          onToggleConnect={handleToggleConnect}
          onSelect={(item) => setSelectedAppId(item.id)}
        />
      ) : (
        <div className="w-full space-y-6 px-6 py-5">
          {groupedSections.map((section) => (
            <section key={section.title} aria-labelledby={`section-${section.title}`}>
              <h2
                id={`section-${section.title}`}
                className="mb-2.5 text-[12.5px] font-[450] text-text-muted"
              >
                {section.title}
              </h2>
              <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2 xl:grid-cols-3">
                {section.items.map((app) => (
                  <AppCard
                    key={app.id}
                    app={app}
                    showBadges={showBadges}
                    isFavorite={favoriteIds.includes(app.id)}
                    onToggleFavorite={handleToggleFavorite}
                    onToggleConnect={handleToggleConnect}
                    onSelect={(item) => setSelectedAppId(item.id)}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>
      )}

      {selectedApp ? (
        <AppDetailDrawer
          key={selectedApp.id}
          app={selectedApp}
          isFavorite={favoriteIds.includes(selectedApp.id)}
          onToggleFavorite={handleToggleFavorite}
          activeWorkflowIds={activeWorkflowIds}
          onToggleWorkflow={handleToggleWorkflow}
          featuresState={
            appFeaturesMap[selectedApp.id] ??
            getAppRichDetails(selectedApp).features
          }
          selectedAgents={
            appAgentsMap[selectedApp.id] ?? [selectedApp.agent]
          }
          onClose={() => setSelectedAppId(null)}
          onOpenConnectWizard={(app, step = 1) =>
            setWizardState({ appId: app.id, step })
          }
          onDisconnect={handleDisconnect}
        />
      ) : null}

      {wizardApp && wizardState ? (
        <ConnectAppWizardModal
          key={`${wizardApp.id}-${wizardState.step}`}
          app={wizardApp}
          initialStep={wizardState.step}
          initialFeatures={
            appFeaturesMap[wizardApp.id] ?? getAppRichDetails(wizardApp).features
          }
          initialAgents={appAgentsMap[wizardApp.id] ?? [wizardApp.agent]}
          onClose={() => setWizardState(null)}
          onComplete={handleWizardComplete}
        />
      ) : null}

      <RequestAppModal
        open={requestAppOpen}
        categories={INITIAL_DATA.categories}
        onClose={() => setRequestAppOpen(false)}
        onAddApp={handleAddCustomApp}
      />

      <ManageViewDrawer
        open={manageViewOpen}
        onClose={() => setManageViewOpen(false)}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        categories={INITIAL_DATA.categories}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        sortConfig={sortConfig}
        onSortChange={setSortConfig}
        showBadges={showBadges}
        onShowBadgesChange={setShowBadges}
        hiddenColumns={hiddenColumns}
        onToggleColumn={handleToggleColumn}
        onExportCsv={() => exportAppsToCsv(filteredApps)}
        onReset={handleResetFilters}
      />
    </div>
  );
}
