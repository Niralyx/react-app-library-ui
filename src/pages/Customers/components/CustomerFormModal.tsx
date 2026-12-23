import { useState, type FormEvent } from "react";
import { Button, Input, Modal, Select } from "../../../components/common";
import type { CustomerRecord } from "../../../types/user.types";

interface CustomerFormModalProps {
  open: boolean;
  onClose: () => void;
  onCreate: (record: CustomerRecord) => void;
}

export function CustomerFormModal({
  open,
  onClose,
  onCreate,
}: CustomerFormModalProps) {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [plan, setPlan] = useState<CustomerRecord["plan"]>("Growth");

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!name.trim() || !company.trim() || !email.trim()) return;

    onCreate({
      id: `cus-${Date.now()}`,
      name: name.trim(),
      company: company.trim(),
      email: email.trim(),
      status: "Onboarding",
      plan,
      mrr: plan === "Enterprise" ? 4500 : plan === "Growth" ? 1200 : 390,
      owner: "Jane Moore",
      lastActivity: "Just now",
    });

    setName("");
    setCompany("");
    setEmail("");
    setPlan("Growth");
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Add Customer"
      subtitle="Create a local sample record in this session."
      maxWidthClass="max-w-md"
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" form="add-customer-form" variant="primary">
            Create Customer
          </Button>
        </>
      }
    >
      <form id="add-customer-form" onSubmit={handleSubmit} className="space-y-3.5">
        <Input
          id="customer-name"
          label="Contact Name"
          placeholder="e.g. Alex Rivera"
          value={name}
          onChange={(event) => setName(event.target.value)}
          required
        />
        <Input
          id="customer-company"
          label="Company"
          placeholder="e.g. Meridian Labs"
          value={company}
          onChange={(event) => setCompany(event.target.value)}
          required
        />
        <Input
          id="customer-email"
          label="Work Email"
          type="email"
          placeholder="alex@meridian.io"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />
        <Select
          id="customer-plan"
          label="Subscription Plan"
          value={plan}
          onChange={(event) => setPlan(event.target.value as CustomerRecord["plan"])}
          options={[
            { label: "Starter ($390/mo)", value: "Starter" },
            { label: "Growth ($1,200/mo)", value: "Growth" },
            { label: "Enterprise ($4,500/mo)", value: "Enterprise" },
          ]}
        />
      </form>
    </Modal>
  );
}
