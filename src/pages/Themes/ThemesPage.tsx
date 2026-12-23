import { Check } from "lucide-react";
import { useState } from "react";
import { Button, PageHeader } from "../../components/common";
import { Card } from "../../components/ui/Card";

interface ThemePreset {
  id: string;
  name: string;
  description: string;
  swatch: string;
}

const THEME_PRESETS: ThemePreset[] = [
  {
    id: "locally-light",
    name: "Locally Light",
    description: "Crisp white workspace with neutral zinc borders and subtle sidebar.",
    swatch: "bg-zinc-100 border-zinc-300",
  },
  {
    id: "soft-slate",
    name: "Soft Slate",
    description: "Cool slate surface tint designed for high-density data tables.",
    swatch: "bg-slate-200 border-slate-400",
  },
  {
    id: "violet-accent",
    name: "Studio Violet",
    description: "Elevated violet focus accents paired with neutral light surfaces.",
    swatch: "bg-violet-100 border-violet-300",
  },
];

export function ThemesPage() {
  const [activeThemeId, setActiveThemeId] = useState("locally-light");

  return (
    <div className="flex flex-col">
      <PageHeader
        title="Themes"
        description="Preview workspace appearance presets and export theme tokens."
      />
      <div className="w-full px-6 py-5">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {THEME_PRESETS.map((preset) => {
            const isActive = preset.id === activeThemeId;
            return (
              <Card key={preset.id} interactive className="flex flex-col justify-between p-4">
                <div>
                  <div className={`mb-3 h-20 w-full rounded-md border ${preset.swatch}`} />
                  <h2 className="text-[14px] font-semibold text-text-primary">
                    {preset.name}
                  </h2>
                  <p className="mt-1 text-[12.5px] text-text-muted">
                    {preset.description}
                  </p>
                </div>
                <div className="mt-4">
                  <Button
                    size="sm"
                    variant={isActive ? "outline" : "primary"}
                    onClick={() => setActiveThemeId(preset.id)}
                    leftIcon={isActive ? <Check className="h-3.5 w-3.5" /> : undefined}
                  >
                    {isActive ? "Active theme" : "Apply preset"}
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
