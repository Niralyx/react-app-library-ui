import { useState, type FormEvent } from "react";
import { Button, Input, PageHeader, Select } from "../../components/common";
import { Card } from "../../components/ui/Card";
import settingsJson from "../../data/settings.json";
import type { SettingsState } from "../../types/workspace.types";

const INITIAL_SETTINGS = settingsJson as SettingsState;

export function SettingsPage() {
  const [formState, setFormState] = useState<SettingsState>(INITIAL_SETTINGS);
  const [savedNotice, setSavedNotice] = useState(false);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    setSavedNotice(true);
  };

  return (
    <div className="flex flex-col">
      <PageHeader
        title="Settings"
        description="Configure workspace defaults and integration preferences for Locally inc."
      />
      <div className="w-full px-6 py-5">
        <Card className="p-5">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Input
                id="workspace-name"
                label="Workspace Name"
                value={formState.workspaceName}
                onChange={(event) => {
                  setSavedNotice(false);
                  setFormState((prev) => ({
                    ...prev,
                    workspaceName: event.target.value,
                  }));
                }}
              />
              <Input
                id="workspace-slug"
                label="Workspace Slug"
                value={formState.workspaceSlug}
                onChange={(event) => {
                  setSavedNotice(false);
                  setFormState((prev) => ({
                    ...prev,
                    workspaceSlug: event.target.value,
                  }));
                }}
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Input
                id="support-email"
                label="Support Email"
                type="email"
                value={formState.supportEmail}
                onChange={(event) => {
                  setSavedNotice(false);
                  setFormState((prev) => ({
                    ...prev,
                    supportEmail: event.target.value,
                  }));
                }}
              />
              <Select
                id="default-currency"
                label="Default Currency"
                value={formState.defaultCurrency}
                onChange={(event) => {
                  setSavedNotice(false);
                  setFormState((prev) => ({
                    ...prev,
                    defaultCurrency: event.target.value,
                  }));
                }}
                options={[
                  { label: "USD ($)", value: "USD" },
                  { label: "EUR (€)", value: "EUR" },
                  { label: "GBP (£)", value: "GBP" },
                ]}
              />
            </div>

            <div className="space-y-2 border-t border-border-subtle pt-4">
              <label className="flex items-center justify-between text-[13px] text-text-primary">
                <span>Automatically sync connected apps every 15 minutes</span>
                <input
                  type="checkbox"
                  checked={formState.autoSyncApps}
                  onChange={(event) => {
                    setSavedNotice(false);
                    setFormState((prev) => ({
                      ...prev,
                      autoSyncApps: event.target.checked,
                    }));
                  }}
                  className="h-4 w-4 accent-primary"
                />
              </label>

              <label className="flex items-center justify-between text-[13px] text-text-primary">
                <span>Send weekly integration digest to workspace owners</span>
                <input
                  type="checkbox"
                  checked={formState.emailDigest}
                  onChange={(event) => {
                    setSavedNotice(false);
                    setFormState((prev) => ({
                      ...prev,
                      emailDigest: event.target.checked,
                    }));
                  }}
                  className="h-4 w-4 accent-primary"
                />
              </label>
            </div>

            <div className="flex items-center justify-between border-t border-border-subtle pt-4">
              <span className="text-[12.5px] text-emerald-700">
                {savedNotice ? "Preferences updated for this session." : ""}
              </span>
              <Button type="submit" variant="primary">
                Save changes
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
}
