import { Bot, Check, ShieldCheck } from "lucide-react";
import type { AppItem } from "../../../types/appLibrary.types";
import { AppBrandIcon } from "./AppBrandIcon";
import { FeatureAccentIcon } from "./AppOverviewTab";
import type { AppFeatureItem } from "./appDetailHelpers";

interface ConnectWizardDiagramProps {
  app: AppItem;
  step: 1 | 2 | 3;
  accessMode: "read-only" | "read-act";
  features: AppFeatureItem[];
  selectedAgents: string[];
}

function AccordeeSparkLogo() {
  return (
    <svg viewBox="0 0 16 16" className="h-5 w-5" aria-hidden="true">
      <circle cx="8" cy="3.5" r="2" fill="#f43f5e" />
      <circle cx="11.9" cy="5.8" r="2" fill="#f59e0b" />
      <circle cx="11.9" cy="10.2" r="2" fill="#10b981" />
      <circle cx="8" cy="12.5" r="2" fill="#3b82f6" />
      <circle cx="4.1" cy="10.2" r="2" fill="#8b5cf6" />
      <circle cx="4.1" cy="5.8" r="2" fill="#ec4899" />
    </svg>
  );
}

export function ConnectWizardDiagram({
  app,
  step,
  accessMode,
  features,
  selectedAgents,
}: ConnectWizardDiagramProps) {
  const top = features[0];
  const right = features[1];
  const bottom = features[2];
  const left = features[3];

  return (
    <div className="relative hidden flex-col items-center justify-center overflow-hidden border-r border-border-subtle bg-[radial-gradient(circle_at_top_left,#fff0e4_0%,#f9f9fb_45%,#f5f6f8_100%)] p-6 md:flex">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45 [background-image:radial-gradient(#d4d4d8_1px,transparent_1px)] [background-size:16px_16px]"
      />

      {step === 1 ? (
        <div className="relative z-10 flex flex-col items-center gap-8">
          <div className="flex items-center gap-5">
            <div className="flex flex-col items-center gap-2">
              <div className="flex h-16 w-16 items-center justify-center rounded-md border border-border-default bg-white shadow-sm">
                <AccordeeSparkLogo />
              </div>
              <span className="text-[12px] font-medium text-text-secondary">
                Accordee
              </span>
            </div>

            <div className="flex items-center gap-2 pb-5">
              <span className="w-8 border-t-2 border-dashed border-emerald-400" />
              <span className="flex h-6 w-6 items-center justify-center rounded-full border border-emerald-200 bg-white text-emerald-600 shadow-xs">
                <Check className="h-3.5 w-3.5 stroke-[2.2]" />
              </span>
              <span className="w-8 border-t-2 border-dashed border-emerald-400" />
            </div>

            <div className="flex flex-col items-center gap-2">
              <div className="flex h-16 w-16 items-center justify-center rounded-md border-2 border-emerald-100 bg-white shadow-sm">
                <AppBrandIcon brandKey={app.brandKey} size="lg" />
              </div>
              <span className="text-[12px] font-medium text-text-secondary">
                {app.name}
              </span>
            </div>
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50/90 px-3 py-1 text-[12px] font-medium text-emerald-700 shadow-2xs">
            <ShieldCheck className="h-3.5 w-3.5" />
            Connected securely
          </span>
        </div>
      ) : null}

      {step === 2 ? (
        <div className="relative z-10 flex h-[320px] w-[340px] items-center justify-center">
          <div
            aria-hidden="true"
            className="absolute inset-x-1/2 top-16 bottom-16 w-px -translate-x-1/2 border-l border-dashed border-border-strong"
          />
          <div
            aria-hidden="true"
            className="absolute inset-y-1/2 right-12 left-12 h-px -translate-y-1/2 border-t border-dashed border-border-strong"
          />

          {top ? (
            <div className="absolute top-0 left-1/2 flex w-36 -translate-x-1/2 flex-col items-center gap-1.5 rounded-md border border-border-default bg-white p-2.5 text-center shadow-xs">
              <FeatureAccentIcon accent={top.accent} />
              <span className="text-[11px] font-medium leading-tight text-text-primary">
                {top.title}
              </span>
            </div>
          ) : null}

          {left ? (
            <div className="absolute top-1/2 left-0 flex w-28 -translate-y-1/2 flex-col items-center gap-1.5 rounded-md border border-border-default bg-white p-2.5 text-center shadow-xs">
              <FeatureAccentIcon accent={left.accent} />
              <span className="text-[11px] font-medium leading-tight text-text-primary">
                {left.title}
              </span>
            </div>
          ) : null}

          {right ? (
            <div className="absolute top-1/2 right-0 flex w-28 -translate-y-1/2 flex-col items-center gap-1.5 rounded-md border border-border-default bg-white p-2.5 text-center shadow-xs">
              <FeatureAccentIcon accent={right.accent} />
              <span className="text-[11px] font-medium leading-tight text-text-primary">
                {right.title}
              </span>
            </div>
          ) : null}

          {bottom ? (
            <div className="absolute bottom-0 left-1/2 flex w-36 -translate-x-1/2 flex-col items-center gap-1.5 rounded-md border border-border-default bg-white p-2.5 text-center shadow-xs">
              <FeatureAccentIcon accent={bottom.accent} />
              <span className="text-[11px] font-medium leading-tight text-text-primary">
                {bottom.title}
              </span>
            </div>
          ) : null}

          <div className="relative z-10 flex flex-col items-center gap-2">
            <div className="flex h-14 w-14 items-center justify-center rounded-md border border-border-default bg-white shadow-sm">
              <AppBrandIcon brandKey={app.brandKey} size="lg" />
            </div>
            <span className="rounded-full bg-[#2563eb] px-2.5 py-0.5 text-[11px] font-medium text-white shadow-xs">
              {accessMode === "read-act" ? "Read & act" : "Read only"}
            </span>
          </div>
        </div>
      ) : null}

      {step === 3 ? (
        <div className="relative z-10 flex flex-col items-center gap-6">
          <div className="flex h-14 w-14 items-center justify-center rounded-md border border-border-default bg-white shadow-sm">
            <AppBrandIcon brandKey={app.brandKey} size="lg" />
          </div>

          <div className="flex flex-wrap justify-center gap-2.5">
            {(selectedAgents.length > 0 ? selectedAgents : ["None"]).map((agent) => (
              <div
                key={agent}
                className="flex items-center gap-2 rounded-md border border-border-default bg-white px-3 py-2 shadow-xs"
              >
                <Bot className="h-4 w-4 text-[#2563eb]" />
                <span className="text-[12px] font-medium text-text-primary">
                  {agent}
                </span>
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
