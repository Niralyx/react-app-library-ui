import { ArrowRight, Check, Plus, Zap } from "lucide-react";
import { Button } from "../../../components/common";
import { FeatureAccentIcon } from "./AppOverviewTab";
import type { AppWorkflowTemplate } from "./appDetailHelpers";

interface AppAutomationTabProps {
  appName: string;
  workflows: AppWorkflowTemplate[];
  activeWorkflowIds: string[];
  onToggleWorkflow: (workflowId: string) => void;
}

export function AppAutomationTab({
  appName,
  workflows,
  activeWorkflowIds,
  onToggleWorkflow,
}: AppAutomationTabProps) {
  return (
    <div>
      <h3 className="text-[11px] font-medium uppercase tracking-wider text-text-muted">
        Workflow Templates
      </h3>
      <p className="mt-1 text-[12.5px] text-text-secondary">
        Start from a ready-made workflow that runs with {appName}. You can change every step before turning it on.
      </p>

      <div className="mt-4 space-y-2.5">
        {workflows.map((workflow) => {
          const isAdded = activeWorkflowIds.includes(workflow.id);
          return (
            <div
              key={workflow.id}
              className="rounded-md border border-border-default bg-white p-3.5"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 items-start gap-3">
                  <div className="mt-0.5">
                    <FeatureAccentIcon accent={workflow.accent} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[13.5px] font-medium text-text-primary">
                      {workflow.title}
                    </p>
                    <p className="mt-0.5 text-[12.5px] leading-relaxed text-text-muted">
                      {workflow.description}
                    </p>

                    <div className="mt-2.5 flex flex-wrap items-center gap-1.5 text-[11.5px] text-text-secondary">
                      <span className="inline-flex items-center gap-1 rounded-md border border-border-default bg-bg-sidebar px-2 py-0.5">
                        <Zap className="h-3 w-3 text-amber-500" />
                        {workflow.trigger}
                      </span>
                      <ArrowRight className="h-3 w-3 text-text-muted" />
                      <span className="rounded-md border border-border-default bg-white px-2 py-0.5 font-medium text-text-primary">
                        {appName}
                      </span>
                      <ArrowRight className="h-3 w-3 text-text-muted" />
                      <span className="rounded-md border border-border-default bg-white px-2 py-0.5">
                        {workflow.action}
                      </span>
                    </div>
                  </div>
                </div>

                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => onToggleWorkflow(workflow.id)}
                  className="shrink-0"
                  leftIcon={
                    isAdded ? (
                      <Check className="h-3 w-3 text-emerald-600" />
                    ) : (
                      <Plus className="h-3 w-3 text-text-muted" />
                    )
                  }
                >
                  {isAdded ? "Added" : "Use"}
                </Button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
