import { useState, type FormEvent } from "react";
import { Button, Input, Modal, Select } from "../../../components/common";
import type { AppCategory, AppItem } from "../../../types/appLibrary.types";

interface RequestAppModalProps {
  open: boolean;
  categories: ("All" | AppCategory)[];
  onClose: () => void;
  onAddApp: (app: AppItem) => void;
}

export function RequestAppModal({
  open,
  categories,
  onClose,
  onAddApp,
}: RequestAppModalProps) {
  const availableCategories = categories.filter(
    (c): c is AppCategory => c !== "All",
  );
  const [name, setName] = useState("");
  const [category, setCategory] = useState<AppCategory>(
    availableCategories[0] ?? "Others",
  );
  const [headline, setHeadline] = useState("");
  const [developer, setDeveloper] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmedName = name.trim();
    if (!trimmedName) {
      setError("Please enter an application name.");
      return;
    }

    const sectionMap: Record<AppCategory, AppItem["section"]> = {
      Collaboration: "Collaboration",
      Development: "Development",
      CRM: "CRM",
      Emails: "Communication",
      Finance: "Finance",
      Communication: "Communication",
      Others: "Others",
    };

    onAddApp({
      id: `custom-${Date.now()}`,
      name: trimmedName,
      brandKey: "webhooks",
      badge: "Workspace",
      category,
      section: sectionMap[category] ?? "Others",
      recommended: false,
      connected: false,
      headline: headline.trim() || `Connect ${trimmedName} to your workspace`,
      description: `Custom workspace integration for ${trimmedName}. Configure API keys and sync triggers after connecting.`,
      tags: ["Custom", category],
      agent: "Rune",
      permissions: ["Read records", "Webhook events"],
      developer: developer.trim() || "Locally inc. Custom",
      version: "1.0.0",
    });

    setName("");
    setHeadline("");
    setDeveloper("");
    setError("");
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Request or add integration"
      subtitle="Add a custom app integration to your Locally inc. catalog"
      footer={
        <>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" form="request-app-form" variant="primary">
            Add to catalog
          </Button>
        </>
      }
    >
      <form id="request-app-form" onSubmit={handleSubmit} className="space-y-3.5">
        <Input
          id="request-app-name"
          label="Application name"
          placeholder="e.g. Linear, Zendesk, Snowflake"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            if (error) setError("");
          }}
          error={error}
          autoFocus
        />

        <Select
          id="request-app-category"
          label="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value as AppCategory)}
          options={availableCategories.map((c) => ({ label: c, value: c }))}
        />

        <Input
          id="request-app-headline"
          label="Short headline"
          placeholder="e.g. Sync customer tickets and status updates"
          value={headline}
          onChange={(e) => setHeadline(e.target.value)}
        />

        <Input
          id="request-app-developer"
          label="Developer / vendor"
          placeholder="e.g. Acme Software Inc."
          value={developer}
          onChange={(e) => setDeveloper(e.target.value)}
        />
      </form>
    </Modal>
  );
}
