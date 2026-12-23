import { Code2, Presentation, Sparkles, TrendingUp } from "lucide-react";
import type { AppFeatureItem } from "./appDetailHelpers";

interface AppOverviewTabProps {
  paragraphs: string[];
  features: AppFeatureItem[];
}

export function FeatureAccentIcon({ accent }: { accent: AppFeatureItem["accent"] }) {
  switch (accent) {
    case "orange":
      return <Presentation className="h-4 w-4 shrink-0 text-orange-500" />;
    case "blue":
      return <TrendingUp className="h-4 w-4 shrink-0 text-blue-500" />;
    case "purple":
      return <Sparkles className="h-4 w-4 shrink-0 text-fuchsia-500" />;
    case "emerald":
      return <Code2 className="h-4 w-4 shrink-0 text-emerald-500" />;
  }
}

export function AppOverviewTab({ paragraphs, features }: AppOverviewTabProps) {
  return (
    <div className="space-y-6">
      <section>
        <h3 className="mb-2 text-[11px] font-medium uppercase tracking-wider text-text-muted">
          Details
        </h3>
        <div className="space-y-3 text-[13px] leading-relaxed text-text-secondary">
          {paragraphs.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
      </section>

      <section>
        <h3 className="mb-2.5 text-[11px] font-medium uppercase tracking-wider text-text-muted">
          Features
        </h3>
        <div className="space-y-2.5">
          {features.map((feature) => (
            <div
              key={feature.id}
              className="flex items-start gap-3 rounded-md border border-border-default bg-white p-3.5"
            >
              <div className="mt-0.5">
                <FeatureAccentIcon accent={feature.accent} />
              </div>
              <div className="min-w-0">
                <p className="text-[13.5px] font-medium text-text-primary">
                  {feature.title}
                </p>
                <p className="mt-0.5 text-[12.5px] leading-relaxed text-text-muted">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
