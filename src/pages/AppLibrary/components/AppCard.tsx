import { Check, Star } from "lucide-react";
import { Badge, Button } from "../../../components/common";
import { Card } from "../../../components/ui/Card";
import type { AppItem } from "../../../types/appLibrary.types";
import { cn } from "../../../utils/helpers";
import { AppBrandIcon } from "./AppBrandIcon";

interface AppCardProps {
  app: AppItem;
  showBadges: boolean;
  isFavorite: boolean;
  onToggleFavorite: (appId: string) => void;
  onToggleConnect: (appId: string) => void;
  onSelect: (app: AppItem) => void;
}

export function AppCard({
  app,
  showBadges,
  isFavorite,
  onToggleFavorite,
  onToggleConnect,
  onSelect,
}: AppCardProps) {
  return (
    <Card
      interactive
      onClick={() => onSelect(app)}
      className="group flex cursor-pointer flex-col p-4"
    >
      <div className="mb-2.5 flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2.5">
          <AppBrandIcon brandKey={app.brandKey} size="md" />
          <span className="truncate text-[13.5px] font-medium tracking-[-0.01em] text-text-primary">
            {app.name}
          </span>
          {showBadges && app.badge ? (
            <Badge variant="neutral" className="shrink-0">
              {app.badge}
            </Badge>
          ) : null}
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              onToggleFavorite(app.id);
            }}
            aria-label={isFavorite ? `Remove ${app.name} from favorites` : `Add ${app.name} to favorites`}
            className={cn(
              "rounded-md p-1 transition-opacity",
              isFavorite
                ? "text-amber-500 opacity-100 hover:bg-bg-subtle"
                : "text-text-muted opacity-0 group-hover:opacity-100 hover:bg-bg-subtle hover:text-text-primary",
            )}
          >
            <Star
              className={cn("h-3.5 w-3.5", isFavorite && "fill-amber-400")}
            />
          </button>

          <Button
            size="sm"
            variant="outline"
            onClick={(event) => {
              event.stopPropagation();
              onToggleConnect(app.id);
            }}
            className={cn(
              "shrink-0 font-[450] text-text-secondary",
              app.connected ? "text-text-primary" : "",
            )}
            leftIcon={
              app.connected ? (
                <Check className="h-3 w-3 text-text-muted" />
              ) : undefined
            }
          >
            {app.connected ? "Connected" : "Connect"}
          </Button>
        </div>
      </div>

      <p className="text-[13px] font-normal leading-[1.35] text-text-primary">
        {app.headline}
      </p>
      <p className="mt-0.5 line-clamp-2 text-[12px] leading-[1.45] text-text-muted">
        {app.description}
      </p>
    </Card>
  );
}
