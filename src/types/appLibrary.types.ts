export type AppCategory =
  | "Collaboration"
  | "Development"
  | "CRM"
  | "Emails"
  | "Finance"
  | "Communication"
  | "Others";

export type AppSection =
  | "Recommended"
  | "Collaboration"
  | "Development"
  | "CRM"
  | "Finance"
  | "Communication"
  | "Others";

export type AppViewMode = "grid" | "table";

export type AppFilterTab = "all" | "connected" | "favorites";

export type AppSortField =
  | "none"
  | "name"
  | "category"
  | "developer"
  | "status";

export type AppSortDirection = "asc" | "desc";

export interface AppSortConfig {
  field: AppSortField;
  direction: AppSortDirection;
}

export type AppColumnKey =
  | "category"
  | "whatItDoes"
  | "tags"
  | "agents"
  | "developer"
  | "version"
  | "status";

export type AppBrandKey =
  | "stripe"
  | "slack"
  | "notion"
  | "email"
  | "google-calendar"
  | "jira"
  | "linear"
  | "dropbox"
  | "onedrive"
  | "onenote"
  | "github"
  | "figma"
  | "hubspot"
  | "intercom"
  | "zoom"
  | "quickbooks"
  | "asana"
  | "zapier"
  | "webhooks"
  | "csv"
  | "rest-api"
  | "google-meet"
  | "teams"
  | "discord"
  | "outlook"
  | "statuspage"
  | "word"
  | "excel"
  | "powerpoint";

export interface AppItem {
  id: string;
  name: string;
  brandKey: AppBrandKey;
  badge?: "Essential" | "Workspace";
  category: AppCategory;
  section: AppSection;
  recommended: boolean;
  connected: boolean;
  headline: string;
  description: string;
  tags: string[];
  agent: string;
  permissions: string[];
  developer: string;
  version: string;
}

export interface AppLibraryData {
  totalCatalogCount: number;
  categories: ("All" | AppCategory)[];
  apps: AppItem[];
}
