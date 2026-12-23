import {
  BookOpen,
  Check,
  Columns2,
  FileText,
  GitBranch,
  Link2,
  MoreHorizontal,
  SlidersHorizontal,
  Star,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "../../../components/common";
import { useUIContext } from "../../../hooks/useUIContext";
import type { AppItem } from "../../../types/appLibrary.types";
import { cn } from "../../../utils/helpers";
import { AppAutomationTab } from "./AppAutomationTab";
import { AppBrandIcon } from "./AppBrandIcon";
import { AppConfigTab } from "./AppConfigTab";
import { AppOverviewTab } from "./AppOverviewTab";
import { AppResourcesTab } from "./AppResourcesTab";
import { getAppRichDetails, type AppFeatureItem } from "./appDetailHelpers";

type DetailTabId = "overview" | "automation" | "configuration" | "resources";

interface AppDetailDrawerProps {
  app: AppItem | null;
  isFavorite: boolean;
  onToggleFavorite: (appId: string) => void;
  activeWorkflowIds: string[];
  onToggleWorkflow: (workflowId: string) => void;
  featuresState: AppFeatureItem[];
  selectedAgents: string[];
  onClose: () => void;
  onOpenConnectWizard: (app: AppItem, initialStep?: 1 | 2 | 3) => void;
  onDisconnect: (appId: string) => void;
}

function AskAISparkIcon() {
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

export function AppDetailDrawer({
  app,
  isFavorite,
  onToggleFavorite,
  activeWorkflowIds,
  onToggleWorkflow,
  featuresState,
  selectedAgents,
  onClose,
  onOpenConnectWizard,
  onDisconnect,
}: AppDetailDrawerProps) {
  const { setQuickChatOpen } = useUIContext();
  const [activeTab, setActiveTab] = useState<DetailTabId>("overview");
  const [wideMode, setWideMode] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [copiedNotice, setCopiedNotice] = useState(false);

  useEffect(() => {
    if (!app) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [app, onClose]);

  if (!app) return null;

  const details = getAppRichDetails(app);
  const effectiveFeatures =
    featuresState.length > 0 ? featuresState : details.features;

  const tabs: { id: DetailTabId; label: string; icon: typeof FileText }[] = [
    { id: "overview", label: "Overview", icon: FileText },
    { id: "automation", label: "Automation", icon: GitBranch },
    { id: "configuration", label: "Configuration", icon: SlidersHorizontal },
    { id: "resources", label: "Resources", icon: BookOpen },
  ];

  const handleCopyAppLink = () => {
    void navigator.clipboard?.writeText(
      `${window.location.origin}/app-library?app=${app.id}`,
    );
    setCopiedNotice(true);
    setMoreOpen(false);
    window.setTimeout(() => setCopiedNotice(false), 1800);
  };

  return (
    <div
      className="fixed inset-0 z-40 flex justify-end bg-black/10"
      onClick={onClose}
    >
      <aside
        aria-label={`${app.name} details`}
        onClick={(event) => event.stopPropagation()}
        className={cn(
          "flex h-full max-w-full flex-col border-l border-border-default bg-white shadow-[-10px_0_30px_-14px_rgba(0,0,0,0.14)] transition-[width] duration-200",
          wideMode ? "w-[860px]" : "w-[640px]",
        )}
      >
        <div className="flex h-11 shrink-0 items-center justify-between border-b border-border-subtle px-5">
          <div className="flex min-w-0 items-center gap-1.5 text-[13px]">
            <button
              type="button"
              onClick={onClose}
              className="text-text-muted hover:text-text-primary"
            >
              Applications
            </button>
            <span className="text-text-placeholder">/</span>
            <span className="truncate font-medium text-text-primary">
              {app.name}
            </span>
          </div>

          <div className="relative flex items-center gap-1">
            <button
              type="button"
              onClick={() => onToggleFavorite(app.id)}
              className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-[12.5px] font-[450] text-text-secondary hover:bg-bg-subtle hover:text-text-primary"
            >
              <Star
                className={cn(
                  "h-3.5 w-3.5",
                  isFavorite ? "fill-amber-400 text-amber-500" : "text-text-muted",
                )}
              />
              <span>Favorite</span>
            </button>

            <button
              type="button"
              onClick={() => setQuickChatOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-[12.5px] font-[450] text-text-secondary hover:bg-bg-subtle hover:text-text-primary"
            >
              <AskAISparkIcon />
              <span>Ask AI</span>
            </button>

            <span className="mx-1 h-4 w-px bg-border-subtle" />

            <button
              type="button"
              onClick={() => setWideMode((prev) => !prev)}
              aria-label="Toggle wide drawer"
              title={wideMode ? "Default width" : "Expand drawer"}
              className="rounded-md p-1.5 text-text-muted hover:bg-bg-subtle hover:text-text-primary"
            >
              <Columns2 className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              onClick={() => setMoreOpen((prev) => !prev)}
              aria-label="More options"
              className="rounded-md p-1.5 text-text-muted hover:bg-bg-subtle hover:text-text-primary"
            >
              <MoreHorizontal className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close drawer"
              className="rounded-md p-1.5 text-text-muted hover:bg-bg-subtle hover:text-text-primary"
            >
              <X className="h-4 w-4" />
            </button>

            {moreOpen ? (
              <div className="absolute top-9 right-0 z-20 w-44 rounded-md border border-border-default bg-white p-1 shadow-md">
                <button
                  type="button"
                  onClick={handleCopyAppLink}
                  className="block w-full rounded-md px-2.5 py-1.5 text-left text-[12.5px] text-text-primary hover:bg-bg-subtle"
                >
                  Copy app link
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMoreOpen(false);
                    if (app.connected) {
                      onDisconnect(app.id);
                    } else {
                      onOpenConnectWizard(app, 1);
                    }
                  }}
                  className="block w-full rounded-md px-2.5 py-1.5 text-left text-[12.5px] text-text-primary hover:bg-bg-subtle"
                >
                  {app.connected ? "Disconnect app" : "Connect app"}
                </button>
              </div>
            ) : null}
          </div>
        </div>

        <div className="no-scrollbar flex-1 overflow-y-auto">
          <div className="px-6 pt-5 pb-4">
            <div className="flex items-start justify-between gap-4">
              <div className="flex min-w-0 items-center gap-3.5">
                <AppBrandIcon brandKey={app.brandKey} size="lg" />
                <div className="min-w-0">
                  <h2 className="truncate text-[18px] font-semibold tracking-[-0.015em] text-text-primary">
                    {app.name} on CRM
                  </h2>
                  <p className="mt-0.5 inline-flex items-center gap-1.5 text-[12.5px] text-text-muted">
                    <Link2 className="h-3.5 w-3.5" />
                    <span>{details.domain}</span>
                    {copiedNotice ? (
                      <span className="ml-2 text-[11px] text-emerald-600">
                        Link copied
                      </span>
                    ) : null}
                  </p>
                </div>
              </div>

              {app.connected ? (
                <Button
                  size="md"
                  variant="secondary"
                  onClick={() => setActiveTab("configuration")}
                  leftIcon={<Check className="h-3.5 w-3.5 text-text-primary" />}
                >
                  Connected
                </Button>
              ) : (
                <Button
                  size="md"
                  variant="outline"
                  onClick={() => onOpenConnectWizard(app, 1)}
                >
                  Connect
                </Button>
              )}
            </div>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {details.allTags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-border-default bg-white px-2 py-0.5 text-[11.5px] text-text-secondary"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div
            className="flex items-center gap-5 border-b border-border-subtle px-6"
            role="tablist"
          >
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "relative inline-flex items-center gap-1.5 border-b-2 pb-2.5 text-[13px] transition-colors",
                    isActive
                      ? "border-text-primary font-medium text-text-primary"
                      : "border-transparent font-normal text-text-muted hover:text-text-primary",
                  )}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="px-6 py-5">
            {activeTab === "overview" ? (
              <AppOverviewTab
                paragraphs={details.overviewParagraphs}
                features={effectiveFeatures}
              />
            ) : null}

            {activeTab === "automation" ? (
              <AppAutomationTab
                appName={app.name}
                workflows={details.workflows}
                activeWorkflowIds={activeWorkflowIds}
                onToggleWorkflow={onToggleWorkflow}
              />
            ) : null}

            {activeTab === "configuration" ? (
              <AppConfigTab
                appName={app.name}
                domain={details.domain}
                connected={app.connected}
                features={effectiveFeatures}
                selectedAgents={selectedAgents}
                onOpenWizardAtStep={(step) => onOpenConnectWizard(app, step)}
                onDisconnect={() => onDisconnect(app.id)}
              />
            ) : null}

            {activeTab === "resources" ? (
              <AppResourcesTab resources={details.resources} />
            ) : null}
          </div>
        </div>
      </aside>
    </div>
  );
}
