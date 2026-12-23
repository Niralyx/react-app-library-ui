import type { AppItem } from "../../../types/appLibrary.types";

export interface AppFeatureItem {
  id: string;
  title: string;
  description: string;
  accent: "orange" | "blue" | "purple" | "emerald";
  enabled: boolean;
}

export interface AppWorkflowTemplate {
  id: string;
  title: string;
  description: string;
  trigger: string;
  action: string;
  accent: "orange" | "blue" | "purple" | "emerald";
}

export interface AppResourceItem {
  id: string;
  title: string;
  subtitle: string;
  kind: "website" | "docs" | "api" | "status" | "support" | "community";
}

export interface AppRichDetails {
  domain: string;
  overviewParagraphs: string[];
  features: AppFeatureItem[];
  workflows: AppWorkflowTemplate[];
  resources: AppResourceItem[];
  allTags: string[];
}

const DOMAIN_MAP: Record<string, string> = {
  "stripe-mcp": "stripe.com/apps/mcp",
  slack: "slack.com/apps",
  notion: "notion.so",
  "email-inbox": "locally.inc/mail",
  "google-calendar": "calendar.google.com",
  "jira-work-management": "atlassian.com/jira",
  linear: "linear.app",
  dropbox: "dropbox.com",
  onedrive: "onedrive.live.com",
  onenote: "onenote.com",
  "microsoft-word": "microsoft.com/word",
  "microsoft-excel": "microsoft.com/excel",
  "microsoft-powerpoint": "microsoft.com/powerpoint",
  webhooks: "locally.inc/webhooks",
  "csv-import": "locally.inc/import",
  "rest-api": "locally.inc/api",
  "google-meet": "meet.google.com",
  teams: "teams.microsoft.com",
  github: "github.com",
  hubspot: "hubspot.com",
  discord: "discord.com",
  outlook: "outlook.office.com",
  statuspage: "statuspage.io",
};

export function getAppRichDetails(app: AppItem): AppRichDetails {
  const domain = DOMAIN_MAP[app.id] ?? `${app.id}.app`;

  if (app.id === "stripe-mcp") {
    return {
      domain,
      allTags: ["Accounting", "Finance", "Payment", "Payout", "Customer", "Subscription"],
      overviewParagraphs: [
        "Enhance the efficiency of your Stripe integrations with AI-powered support integrated directly into our CRM through Stripe MCP (Model Context Protocol).",
        "By connecting to the Stripe MCP (Model Context Protocol) server, you will elevate our CRM's agent functionalities, enabling seamless access to your Stripe data and the ability to execute actions on your Stripe account from within our CRM.",
      ],
      features: [
        {
          id: "read-stripe",
          title: "Read Stripe Data",
          description:
            "Explore your Stripe data thoroughly to uncover vital insights that can shape your business strategies.",
          accent: "orange",
          enabled: true,
        },
        {
          id: "analyze-events",
          title: "Analyze Recent Events",
          description:
            "Regularly reviewing this information allows you to adapt swiftly and maintain your industry edge.",
          accent: "blue",
          enabled: true,
        },
        {
          id: "suggest-actions",
          title: "Suggest Possible Actions",
          description:
            "Identify practical steps you can take based on your recent Stripe activities.",
          accent: "purple",
          enabled: true,
        },
        {
          id: "perform-actions",
          title: "Perform Actions On Your Behalf",
          description:
            "Take advantage of automated tasks that can optimize your Stripe operations.",
          accent: "emerald",
          enabled: true,
        },
      ],
      workflows: [
        {
          id: "wf-read-stripe",
          title: "Read Stripe Data",
          description:
            "Explore your Stripe data thoroughly to uncover vital insights that can shape your business strategies.",
          trigger: "Contract is signed",
          action: "Notify team",
          accent: "orange",
        },
        {
          id: "wf-analyze-events",
          title: "Analyze Recent Events",
          description:
            "Regularly reviewing this information allows you to adapt swiftly and maintain your industry edge.",
          trigger: "Every Monday at 9:00",
          action: "Notify team",
          accent: "blue",
        },
        {
          id: "wf-suggest-actions",
          title: "Suggest Possible Actions",
          description:
            "Identify practical steps you can take based on your recent Stripe activities.",
          trigger: "Invoice becomes overdue",
          action: "Notify team",
          accent: "purple",
        },
        {
          id: "wf-perform-actions",
          title: "Perform Actions On Your Behalf",
          description:
            "Take advantage of automated tasks that can optimize your Stripe operations.",
          trigger: "Contract enters renewal window",
          action: "Notify team",
          accent: "emerald",
        },
      ],
      resources: [
        { id: "web", title: "Website", subtitle: "Learn about Stripe", kind: "website" },
        { id: "docs", title: "Documentation", subtitle: "Setup guide and how each function works", kind: "docs" },
        { id: "api", title: "API reference", subtitle: "Endpoints, scopes and webhooks", kind: "api" },
        { id: "status", title: "Status", subtitle: "Check for outages and incidents", kind: "status" },
        { id: "support", title: "Contact support", subtitle: "support@stripe.com", kind: "support" },
        { id: "community", title: "Community", subtitle: "Ask other teams how they use it", kind: "community" },
      ],
    };
  }

  const baseHost = domain.split("/")[0];

  return {
    domain,
    allTags: app.tags.length > 0 ? app.tags : [app.category, "Workspace", "CRM"],
    overviewParagraphs: [
      `${app.headline}. ${app.description}`,
      `Connecting ${app.name} allows your CRM agents (${app.agent}) to surface live context on customer records and trigger team workflows without switching tabs.`,
    ],
    features: [
      {
        id: "search-kb",
        title: "Search Knowledge Base",
        description: `Instantly surface relevant ${app.name} records and documentation inside CRM timelines.`,
        accent: "orange",
        enabled: true,
      },
      {
        id: "draft-docs",
        title: "Draft Documents",
        description: `Automatically format and push meeting notes directly to ${app.name}.`,
        accent: "blue",
        enabled: true,
      },
      {
        id: "sync-tasks",
        title: "Sync Tasks",
        description: `Keep ${app.name} items aligned with CRM action items and owners.`,
        accent: "purple",
        enabled: true,
      },
      {
        id: "analyze-status",
        title: "Analyze Project Status",
        description: "Review milestones and activity updates directly from the CRM.",
        accent: "emerald",
        enabled: true,
      },
    ],
    workflows: [
      {
        id: `wf-${app.id}-1`,
        title: `Sync ${app.name} updates`,
        description: `Keep customer records synchronized whenever changes happen in ${app.name}.`,
        trigger: "Record is updated",
        action: "Notify team",
        accent: "orange",
      },
      {
        id: `wf-${app.id}-2`,
        title: "Weekly Activity Digest",
        description: `Summarize ${app.name} milestones and post a digest for account owners.`,
        trigger: "Every Monday at 9:00",
        action: "Send summary",
        accent: "blue",
      },
      {
        id: `wf-${app.id}-3`,
        title: "Alert on Customer Escalation",
        description: `Route urgent ${app.name} updates to your primary channel automatically.`,
        trigger: "High priority ticket",
        action: "Notify team",
        accent: "purple",
      },
    ],
    resources: [
      { id: "web", title: "Website", subtitle: `Learn about ${app.name}`, kind: "website" },
      { id: "docs", title: "Documentation", subtitle: "Setup guide and how each function works", kind: "docs" },
      { id: "api", title: "API reference", subtitle: "Endpoints, scopes and webhooks", kind: "api" },
      { id: "status", title: "Status", subtitle: "Check for outages and incidents", kind: "status" },
      { id: "support", title: "Contact support", subtitle: `support@${baseHost}`, kind: "support" },
      { id: "community", title: "Community", subtitle: "Ask other teams how they use it", kind: "community" },
    ],
  };
}
