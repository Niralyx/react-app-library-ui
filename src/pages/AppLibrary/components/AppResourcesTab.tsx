import {
  Activity,
  ArrowUpRight,
  BookOpen,
  Code2,
  Globe,
  LifeBuoy,
  MessageSquare,
} from "lucide-react";
import type { AppResourceItem } from "./appDetailHelpers";

interface AppResourcesTabProps {
  resources: AppResourceItem[];
  onOpenResource?: (resource: AppResourceItem) => void;
}

function ResourceIcon({ kind }: { kind: AppResourceItem["kind"] }) {
  switch (kind) {
    case "website":
      return <Globe className="h-4 w-4 text-text-secondary" />;
    case "docs":
      return <BookOpen className="h-4 w-4 text-text-secondary" />;
    case "api":
      return <Code2 className="h-4 w-4 text-text-secondary" />;
    case "status":
      return <Activity className="h-4 w-4 text-text-secondary" />;
    case "support":
      return <LifeBuoy className="h-4 w-4 text-text-secondary" />;
    case "community":
      return <MessageSquare className="h-4 w-4 text-text-secondary" />;
  }
}

export function AppResourcesTab({ resources, onOpenResource }: AppResourcesTabProps) {
  return (
    <div>
      <h3 className="mb-3 text-[11px] font-medium uppercase tracking-wider text-text-muted">
        Resources
      </h3>
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {resources.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onOpenResource?.(item)}
            className="group flex items-start justify-between gap-2 rounded-md border border-border-default bg-white p-3 text-left transition-colors hover:border-border-strong hover:bg-bg-subtle/40"
          >
            <div className="flex min-w-0 items-start gap-2.5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-border-default bg-white">
                <ResourceIcon kind={item.kind} />
              </span>
              <div className="min-w-0">
                <p className="truncate text-[13px] font-medium text-text-primary">
                  {item.title}
                </p>
                <p className="mt-0.5 truncate text-[12px] text-text-muted">
                  {item.subtitle}
                </p>
              </div>
            </div>
            <ArrowUpRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-text-primary" />
          </button>
        ))}
      </div>
    </div>
  );
}
