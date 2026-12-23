import { Check } from "lucide-react";
import { Button } from "../../../components/common";
import { cn } from "../../../utils/helpers";
import type { AppFeatureItem } from "./appDetailHelpers";

interface AppConfigTabProps {
  appName: string;
  domain: string;
  connected: boolean;
  features: AppFeatureItem[];
  selectedAgents: string[];
  onOpenWizardAtStep: (step: 1 | 2 | 3) => void;
  onDisconnect: () => void;
}

export function AppConfigTab({
  appName,
  domain,
  connected,
  features,
  selectedAgents,
  onOpenWizardAtStep,
  onDisconnect,
}: AppConfigTabProps) {
  const enabledFeatures = features.filter((f) => f.enabled);

  return (
    <div>
      <h3 className="text-[11px] font-medium uppercase tracking-wider text-text-muted">
        Set Up {appName}
      </h3>
      <p className="mt-1 text-[12.5px] text-text-secondary">
        {connected
          ? "Connected. Three steps, about two minutes."
          : "Not connected yet. Complete setup in three quick steps."}
      </p>

      <div className="relative mt-5 space-y-6">
        <div
          aria-hidden="true"
          className="absolute top-5 bottom-10 left-[9px] w-px bg-border-subtle"
        />

        <div className="relative flex items-start gap-3.5">
          <span
            className={cn(
              "relative z-10 mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-medium",
              connected
                ? "bg-emerald-500 text-white"
                : "border border-border-strong bg-white text-text-secondary",
            )}
          >
            {connected ? <Check className="h-3 w-3 stroke-[2.5]" /> : "1"}
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[13.5px] font-medium text-text-primary">
              Connect {appName}
            </p>
            <p className="mt-0.5 text-[12.5px] leading-relaxed text-text-muted">
              Sign in at {domain.split("/")[0]} and approve the access Locally asks for. You can disconnect at any time.
            </p>
            <div className="mt-2.5 flex items-center gap-2">
              {connected ? (
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={onDisconnect}
                  leftIcon={<Check className="h-3 w-3 text-text-primary" />}
                >
                  Connected
                </Button>
              ) : (
                <Button
                  size="sm"
                  variant="primary"
                  onClick={() => onOpenWizardAtStep(1)}
                >
                  Connect {appName}
                </Button>
              )}
            </div>
          </div>
        </div>

        <div className="relative flex items-start gap-3.5">
          <span
            className={cn(
              "relative z-10 mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-medium",
              connected
                ? "bg-emerald-500 text-white"
                : "border border-border-strong bg-white text-text-secondary",
            )}
          >
            {connected ? <Check className="h-3 w-3 stroke-[2.5]" /> : "2"}
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[13.5px] font-medium text-text-primary">
              Review what it can access
            </p>
            <p className="mt-0.5 text-[12.5px] text-text-muted">
              Once connected, agents can use these functions:
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {enabledFeatures.map((feature) => (
                <span
                  key={feature.id}
                  className="rounded-md border border-border-default bg-white px-2 py-0.5 text-[11.5px] text-text-secondary"
                >
                  {feature.title}
                </span>
              ))}
            </div>
            <div className="mt-2.5">
              <Button
                size="sm"
                variant="outline"
                onClick={() => onOpenWizardAtStep(2)}
              >
                Review access
              </Button>
            </div>
          </div>
        </div>

        <div className="relative flex items-start gap-3.5">
          <span
            className={cn(
              "relative z-10 mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-medium",
              connected
                ? "bg-emerald-500 text-white"
                : "border border-border-strong bg-white text-text-secondary",
            )}
          >
            {connected ? <Check className="h-3 w-3 stroke-[2.5]" /> : "3"}
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[13.5px] font-medium text-text-primary">
              Choose which agents can use it
            </p>
            <p className="mt-0.5 text-[12.5px] text-text-muted">
              {selectedAgents.length > 0
                ? `${selectedAgents.join(", ")} can use it.`
                : "No agents selected yet."}
            </p>
            <div className="mt-2.5">
              <Button
                size="sm"
                variant="outline"
                onClick={() => onOpenWizardAtStep(3)}
              >
                Choose agents
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
