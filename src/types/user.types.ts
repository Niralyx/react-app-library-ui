export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: string;
  initials: string;
  avatarColor: string;
}

export interface CustomerRecord {
  id: string;
  name: string;
  company: string;
  email: string;
  status: "Active" | "Onboarding" | "At Risk";
  plan: "Enterprise" | "Growth" | "Starter";
  mrr: number;
  owner: string;
  lastActivity: string;
}

export interface CustomersData {
  customers: CustomerRecord[];
}
