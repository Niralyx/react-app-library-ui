import { useNavigate } from "react-router-dom";
import { Badge, PageHeader, type BadgeVariant } from "../../components/common";
import { Card } from "../../components/ui/Card";
import { Table, type TableColumn } from "../../components/ui/Table";
import { Tabs } from "../../components/ui/Tabs";
import financeJson from "../../data/finance.json";
import type {
  FinanceData,
  InvoiceRecord,
  TransactionRecord,
} from "../../types/workspace.types";
import { formatCurrency, formatShortDate } from "../../utils/formatters";

const FINANCE_DATA = financeJson as FinanceData;

export type FinanceSectionTab = "invoices" | "balances" | "transactions";

const INVOICE_BADGE_MAP: Record<InvoiceRecord["status"], BadgeVariant> = {
  Paid: "success",
  Pending: "neutral",
  Overdue: "danger",
};

interface FinancePageProps {
  activeSection: FinanceSectionTab;
}

export function FinancePage({ activeSection }: FinancePageProps) {
  const navigate = useNavigate();

  const invoiceColumns: TableColumn<InvoiceRecord>[] = [
    {
      key: "number",
      header: "Invoice",
      render: (row) => <span className="font-medium">{row.number}</span>,
    },
    {
      key: "customer",
      header: "Customer",
      render: (row) => <span>{row.customer}</span>,
    },
    {
      key: "status",
      header: "Status",
      render: (row) => (
        <Badge variant={INVOICE_BADGE_MAP[row.status]}>{row.status}</Badge>
      ),
    },
    {
      key: "dueDate",
      header: "Due Date",
      render: (row) => (
        <span className="text-text-muted">{formatShortDate(row.dueDate)}</span>
      ),
    },
    {
      key: "amount",
      header: "Amount",
      align: "right",
      render: (row) => (
        <span className="font-medium">{formatCurrency(row.amount)}</span>
      ),
    },
  ];

  const transactionColumns: TableColumn<TransactionRecord>[] = [
    {
      key: "date",
      header: "Date",
      render: (row) => (
        <span className="text-text-muted">{formatShortDate(row.date)}</span>
      ),
    },
    {
      key: "description",
      header: "Description",
      render: (row) => <span className="font-medium">{row.description}</span>,
    },
    {
      key: "source",
      header: "Source",
      render: (row) => <Badge variant="outline">{row.source}</Badge>,
    },
    {
      key: "status",
      header: "Status",
      render: (row) => (
        <Badge variant={row.status === "Completed" ? "success" : "neutral"}>
          {row.status}
        </Badge>
      ),
    },
    {
      key: "amount",
      header: "Amount",
      align: "right",
      render: (row) => (
        <span className="font-medium">
          {row.type === "Debit" ? "-" : "+"}
          {formatCurrency(row.amount)}
        </span>
      ),
    },
  ];

  return (
    <div className="flex flex-col">
      <PageHeader
        title="Finance"
        description="Invoices, balances, and payment settlements imported from Stripe MCP."
      />

      <div className="border-b border-border-subtle bg-white px-6 py-2">
        <Tabs
          activeId={activeSection}
          onChange={(tab) => navigate(`/finance/${tab}`)}
          items={[
            { id: "invoices", label: "Invoices", count: 17 },
            { id: "balances", label: "Balances" },
            { id: "transactions", label: "Transactions" },
          ]}
        />
      </div>

      <div className="w-full space-y-6 px-6 py-5">
        {activeSection === "balances" ? (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {FINANCE_DATA.balances.map((item) => (
              <Card key={item.id} className="p-4">
                <p className="text-[12.5px] font-medium text-text-muted">
                  {item.label}
                </p>
                <p className="mt-2 text-[22px] font-semibold text-text-primary">
                  {formatCurrency(item.amount)}
                </p>
                <p className="mt-1 text-[12px] text-text-secondary">{item.delta}</p>
                <p className="mt-0.5 text-[11.5px] text-text-muted">{item.note}</p>
              </Card>
            ))}
          </div>
        ) : null}

        {activeSection === "invoices" ? (
          <Table
            columns={invoiceColumns}
            data={FINANCE_DATA.invoices}
            rowKey={(row) => row.id}
          />
        ) : null}

        {activeSection === "transactions" ? (
          <Table
            columns={transactionColumns}
            data={FINANCE_DATA.transactions}
            rowKey={(row) => row.id}
          />
        ) : null}
      </div>
    </div>
  );
}
