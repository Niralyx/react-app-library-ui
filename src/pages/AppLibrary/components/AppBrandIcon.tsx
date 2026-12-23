import { Braces, FileSpreadsheet, Mail, Webhook } from "lucide-react";
import type { AppBrandKey } from "../../../types/appLibrary.types";
import { cn } from "../../../utils/helpers";

interface AppBrandIconProps {
  brandKey: AppBrandKey;
  size?: "sm" | "md" | "lg";
}

const IMAGE_ICON_MAP: Partial<Record<AppBrandKey, string>> = {
  stripe: "/app-icons/stripe.svg",
  slack: "/app-icons/slack.svg",
  notion: "/app-icons/notion.svg",
  "google-calendar": "/app-icons/google-calendar.svg",
  jira: "/app-icons/jira.svg",
  linear: "/app-icons/linear.svg",
  dropbox: "/app-icons/dropbox.svg",
  onedrive: "/app-icons/onedrive.svg",
  onenote: "/app-icons/onenote.svg",
  word: "/app-icons/word.svg",
  excel: "/app-icons/excel.svg",
  powerpoint: "/app-icons/powerpoint.svg",
  "google-meet": "/app-icons/google-meet.svg",
  teams: "/app-icons/teams.svg",
  discord: "/app-icons/discord.svg",
  outlook: "/app-icons/outlook.svg",
  github: "/app-icons/github.svg",
  hubspot: "/app-icons/hubspot.svg",
  statuspage: "/app-icons/statuspage.svg",
};

const CONTAINER_SIZES = {
  sm: "h-6 w-6 p-1",
  md: "h-8 w-8 p-1.5",
  lg: "h-11 w-11 p-2",
};

const LUCIDE_SIZES = {
  sm: "h-3.5 w-3.5",
  md: "h-4 w-4",
  lg: "h-5 w-5",
};

export function AppBrandIcon({ brandKey, size = "md" }: AppBrandIconProps) {
  const imageSrc = IMAGE_ICON_MAP[brandKey];
  const isStripe = brandKey === "stripe";

  if (imageSrc) {
    return (
      <span
        className={cn(
          "flex shrink-0 items-center justify-center rounded-md border",
          isStripe
            ? "border-[#635bff] bg-[#635bff]"
            : "border-border-default bg-white",
          CONTAINER_SIZES[size],
        )}
      >
        <img
          src={imageSrc}
          alt=""
          loading="lazy"
          className="h-full w-full object-contain"
        />
      </span>
    );
  }

  const renderFallbackIcon = () => {
    const iconClass = cn("stroke-[1.75] text-text-primary", LUCIDE_SIZES[size]);
    switch (brandKey) {
      case "email":
        return <Mail className={iconClass} />;
      case "webhooks":
        return <Webhook className={iconClass} />;
      case "csv":
        return <FileSpreadsheet className={iconClass} />;
      case "rest-api":
      default:
        return <Braces className={iconClass} />;
    }
  };

  return (
    <span
      className={cn(
        "flex shrink-0 items-center justify-center rounded-md border border-border-default bg-white",
        CONTAINER_SIZES[size],
      )}
    >
      {renderFallbackIcon()}
    </span>
  );
}
