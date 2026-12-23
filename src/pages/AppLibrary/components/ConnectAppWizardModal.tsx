import { Check, ChevronLeft, Lock, X } from "lucide-react";
import { useEffect, useState } from "react";
import type { AppItem } from "../../../types/appLibrary.types";
import { cn } from "../../../utils/helpers";
import { AppBrandIcon } from "./AppBrandIcon";
import { FeatureAccentIcon } from "./AppOverviewTab";
import { ConnectWizardDiagram } from "./ConnectWizardDiagram";
import { getAppRichDetails, type AppFeatureItem } from "./appDetailHelpers";

interface ConnectAppWizardModalProps {
  app: AppItem | null;
  initialStep?: 1 | 2 | 3;
  initialFeatures: AppFeatureItem[];
  initialAgents: string[];
  onClose: () => void;
  onComplete: (
    appId: string,
    features: AppFeatureItem[],
    agents: string[],
  ) => void;
}

const AVAILABLE_AGENTS = [
  { name: "Rune", role: "Primary CRM & integration agent" },
  { name: "Atlas", role: "Account research & onboarding agent" },
  { name: "Nova", role: "Billing & renewal operations agent" },
];

export function ConnectAppWizardModal({
  app,
  initialStep = 1,
  initialFeatures,
  initialAgents,
  onClose,
  onComplete,
}: ConnectAppWizardModalProps) {
  const [step, setStep] = useState<1 | 2 | 3>(initialStep);
  const [importHistory, setImportHistory] = useState(true);
  const [accessMode, setAccessMode] = useState<"read-only" | "read-act">("read-act");
  const [features, setFeatures] = useState<AppFeatureItem[]>(() =>
    initialFeatures.length > 0
      ? initialFeatures
      : app
        ? getAppRichDetails(app).features
        : [],
  );
  const [agents, setAgents] = useState<string[]>(() =>
    initialAgents.length > 0 ? initialAgents : app ? [app.agent] : [],
  );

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

  const toggleFeature = (featureId: string) => {
    setFeatures((prev) =>
      prev.map((item) =>
        item.id === featureId ? { ...item, enabled: !item.enabled } : item,
      ),
    );
  };

  const toggleAgent = (agentName: string) => {
    setAgents((prev) =>
      prev.includes(agentName)
        ? prev.filter((item) => item !== agentName)
        : [...prev, agentName],
    );
  };

  const handleNext = () => {
    if (step < 3) {
      setStep((prev) => (prev + 1) as 1 | 2 | 3);
      return;
    }
    onComplete(app.id, features, agents);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`Connect ${app.name}`}
      onClick={onClose}
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="grid h-[530px] w-full max-w-[820px] grid-cols-1 overflow-hidden rounded-md border border-border-default bg-white shadow-xl md:grid-cols-2"
      >
        <ConnectWizardDiagram
          app={app}
          step={step}
          accessMode={accessMode}
          features={features}
          selectedAgents={agents}
        />

        <div className="flex h-full flex-col justify-between p-6">
          <div className="min-h-0 flex-1 overflow-y-auto no-scrollbar">
            <div className="mb-5 flex items-center gap-3">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={() => setStep((prev) => (prev - 1) as 1 | 2 | 3)}
                  aria-label="Previous step"
                  className="rounded-md p-1 text-text-muted hover:bg-bg-subtle hover:text-text-primary"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
              ) : null}

              <div className="grid flex-1 grid-cols-3 gap-2">
                {[1, 2, 3].map((idx) => (
                  <span
                    key={idx}
                    className={cn(
                      "h-0.5 rounded-full transition-colors",
                      idx <= step ? "bg-[#2563eb]" : "bg-border-default",
                    )}
                  />
                ))}
              </div>

              <span className="text-[12px] text-text-muted">{step}/3</span>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close connect wizard"
                className="rounded-md p-1 text-text-muted hover:bg-bg-subtle hover:text-text-primary"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {step === 1 ? (
              <div className="space-y-4">
                <div>
                  <h2 className="text-[17px] font-semibold text-text-primary">
                    Connect {app.name}
                  </h2>
                  <p className="mt-1 text-[12.5px] text-text-muted">
                    Sign in at {details.domain.split("/")[0]} and approve access. You can disconnect at any time.
                  </p>
                </div>

                <div className="flex items-center justify-between gap-3 rounded-md border border-border-default p-3">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <AppBrandIcon brandKey={app.brandKey} />
                    <div className="min-w-0">
                      <p className="truncate text-[13px] font-medium text-text-primary">
                        {app.name}
                      </p>
                      <p className="truncate text-[11.5px] text-text-muted">
                        {app.headline}
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700">
                    <Check className="h-3 w-3" />
                    Authorized
                  </span>
                </div>

                <div>
                  <p className="mb-1.5 text-[12px] text-text-muted">
                    {app.name} account
                  </p>
                  <div className="rounded-md border border-border-subtle bg-bg-sidebar px-3 py-2 text-[13px] text-text-primary">
                    jane@locally.inc
                  </div>
                </div>

                <label className="flex cursor-pointer items-start gap-2.5 rounded-md border border-border-default p-3">
                  <input
                    type="checkbox"
                    checked={importHistory}
                    onChange={(event) => setImportHistory(event.target.checked)}
                    className="mt-0.5 h-4 w-4 accent-primary"
                  />
                  <div>
                    <p className="text-[12.5px] font-medium text-text-primary">
                      Import the last 12 months
                    </p>
                    <p className="mt-0.5 text-[11.5px] leading-relaxed text-text-muted">
                      Existing records show up right away; new ones sync every few minutes.
                    </p>
                  </div>
                </label>

                <p className="flex items-center gap-1.5 text-[11.5px] text-text-muted">
                  <Lock className="h-3 w-3 shrink-0" />
                  <span>
                    We never see your {app.name} password. Access is stored encrypted.
                  </span>
                </p>
              </div>
            ) : null}

            {step === 2 ? (
              <div className="space-y-4">
                <div>
                  <h2 className="text-[17px] font-semibold text-text-primary">
                    Review what it can access
                  </h2>
                  <p className="mt-1 text-[12.5px] text-text-muted">
                    Turn off anything agents shouldn&apos;t touch.
                  </p>
                </div>

                <div className="inline-flex rounded-md border border-border-default bg-bg-subtle p-0.5">
                  <button
                    type="button"
                    onClick={() => setAccessMode("read-only")}
                    className={cn(
                      "rounded-md px-3 py-1 text-[12px] font-medium transition-colors",
                      accessMode === "read-only"
                        ? "bg-white text-text-primary shadow-2xs"
                        : "text-text-muted hover:text-text-primary",
                    )}
                  >
                    Read only
                  </button>
                  <button
                    type="button"
                    onClick={() => setAccessMode("read-act")}
                    className={cn(
                      "rounded-md px-3 py-1 text-[12px] font-medium transition-colors",
                      accessMode === "read-act"
                        ? "bg-white text-text-primary shadow-2xs"
                        : "text-text-muted hover:text-text-primary",
                    )}
                  >
                    Read &amp; act
                  </button>
                </div>

                <div className="divide-y divide-border-subtle rounded-md border border-border-default">
                  {features.map((feature) => (
                    <div
                      key={feature.id}
                      className="flex items-center justify-between gap-3 px-3 py-2.5"
                    >
                      <div className="flex min-w-0 items-start gap-2.5">
                        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-bg-sidebar">
                          <FeatureAccentIcon accent={feature.accent} />
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-[12.5px] font-medium text-text-primary">
                            {feature.title}
                          </p>
                          <p className="truncate text-[11.5px] text-text-muted">
                            {feature.description}
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        role="switch"
                        aria-checked={feature.enabled}
                        onClick={() => toggleFeature(feature.id)}
                        className={cn(
                          "relative h-5 w-9 shrink-0 rounded-full transition-colors",
                          feature.enabled ? "bg-[#2563eb]" : "bg-border-strong",
                        )}
                      >
                        <span
                          className={cn(
                            "absolute top-0.5 h-4 w-4 rounded-full bg-white shadow-xs transition-transform",
                            feature.enabled ? "left-4.5" : "left-0.5",
                          )}
                        />
                      </button>
                    </div>
                  ))}
                </div>

                <p className="text-[11.5px] text-text-muted">
                  Agents ask before they change anything in {app.name}.
                </p>
              </div>
            ) : null}

            {step === 3 ? (
              <div className="space-y-4">
                <div>
                  <h2 className="text-[17px] font-semibold text-text-primary">
                    Choose which agents can use it
                  </h2>
                  <p className="mt-1 text-[12.5px] text-text-muted">
                    Select the workspace agents permitted to invoke {app.name}.
                  </p>
                </div>

                <div className="divide-y divide-border-subtle rounded-md border border-border-default">
                  {AVAILABLE_AGENTS.map((agent) => {
                    const enabled = agents.includes(agent.name);
                    return (
                      <div
                        key={agent.name}
                        className="flex items-center justify-between gap-3 px-3.5 py-3"
                      >
                        <div>
                          <p className="text-[13px] font-medium text-text-primary">
                            {agent.name}
                          </p>
                          <p className="text-[11.5px] text-text-muted">
                            {agent.role}
                          </p>
                        </div>
                        <button
                          type="button"
                          role="switch"
                          aria-checked={enabled}
                          onClick={() => toggleAgent(agent.name)}
                          className={cn(
                            "relative h-5 w-9 shrink-0 rounded-full transition-colors",
                            enabled ? "bg-[#2563eb]" : "bg-border-strong",
                          )}
                        >
                          <span
                            className={cn(
                              "absolute top-0.5 h-4 w-4 rounded-full bg-white shadow-xs transition-transform",
                              enabled ? "left-4.5" : "left-0.5",
                            )}
                          />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : null}
          </div>

          <button
            type="button"
            onClick={handleNext}
            className="mt-4 h-9 w-full rounded-md bg-[#2563eb] text-[13px] font-medium text-white transition-colors hover:bg-[#1d4ed8]"
          >
            {step === 3 ? `Finish & Connect ${app.name}` : "Continue"}
          </button>
        </div>
      </div>
    </div>
  );
}
