export interface InvoiceRecord {
  id: string;
  number: string;
  customer: string;
  amount: number;
  status: "Paid" | "Pending" | "Overdue";
  dueDate: string;
  issuedDate: string;
}

export interface TransactionRecord {
  id: string;
  date: string;
  description: string;
  source: string;
  amount: number;
  type: "Credit" | "Debit";
  status: "Completed" | "Processing";
}

export interface BalanceSummary {
  id: string;
  label: string;
  amount: number;
  delta: string;
  note: string;
}

export interface FinanceData {
  balances: BalanceSummary[];
  invoices: InvoiceRecord[];
  transactions: TransactionRecord[];
}

export interface WorkspaceRow {
  id: string;
  title: string;
  account: string;
  owner: string;
  status: string;
  updatedAt: string;
  value: string;
}

export interface WorkspaceSectionConfig {
  id: string;
  title: string;
  subtitle: string;
  columns: {
    titleLabel: string;
    accountLabel: string;
    valueLabel: string;
  };
  items: WorkspaceRow[];
}

export interface WorkspaceData {
  sections: Record<string, WorkspaceSectionConfig>;
}

export interface SettingsState {
  workspaceName: string;
  workspaceSlug: string;
  supportEmail: string;
  defaultCurrency: string;
  autoSyncApps: boolean;
  emailDigest: boolean;
  auditLogging: boolean;
}
