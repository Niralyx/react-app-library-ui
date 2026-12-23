import { Plus, Users } from "lucide-react";
import { useMemo, useState } from "react";
import {
  Avatar,
  Badge,
  Button,
  EmptyState,
  PageHeader,
  SearchInput,
  type BadgeVariant,
} from "../../components/common";
import { Pagination } from "../../components/ui/Pagination";
import { Table, type TableColumn } from "../../components/ui/Table";
import { useUIContext } from "../../hooks/useUIContext";
import customersJson from "../../data/customers.json";
import type { CustomerRecord, CustomersData } from "../../types/user.types";
import { formatCurrency } from "../../utils/formatters";
import { CustomerFormModal } from "./components/CustomerFormModal";

const INITIAL_CUSTOMERS = (customersJson as CustomersData).customers;
const PAGE_SIZE = 5;

const STATUS_BADGE_MAP: Record<CustomerRecord["status"], BadgeVariant> = {
  Active: "success",
  Onboarding: "neutral",
  "At Risk": "warning",
};

export function CustomersPage() {
  const { appSearchQuery } = useUIContext();
  const [customers, setCustomers] = useState<CustomerRecord[]>(INITIAL_CUSTOMERS);
  const [localSearch, setLocalSearch] = useState("");
  const [page, setPage] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);

  const combinedQuery = (localSearch || appSearchQuery).trim().toLowerCase();

  const filtered = useMemo(() => {
    if (!combinedQuery) return customers;
    return customers.filter(
      (customer) =>
        customer.name.toLowerCase().includes(combinedQuery) ||
        customer.company.toLowerCase().includes(combinedQuery) ||
        customer.email.toLowerCase().includes(combinedQuery),
    );
  }, [customers, combinedQuery]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pagedRows = filtered.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  );

  const columns: TableColumn<CustomerRecord>[] = [
    {
      key: "name",
      header: "Customer",
      render: (row) => (
        <div className="flex items-center gap-2.5">
          <Avatar name={row.name} size="sm" />
          <div>
            <p className="font-medium text-text-primary">{row.name}</p>
            <p className="text-[12px] text-text-muted">{row.email}</p>
          </div>
        </div>
      ),
    },
    {
      key: "company",
      header: "Company",
      render: (row) => <span className="font-medium">{row.company}</span>,
    },
    {
      key: "plan",
      header: "Plan",
      render: (row) => <Badge variant="outline">{row.plan}</Badge>,
    },
    {
      key: "status",
      header: "Status",
      render: (row) => (
        <Badge variant={STATUS_BADGE_MAP[row.status]}>{row.status}</Badge>
      ),
    },
    {
      key: "mrr",
      header: "MRR",
      align: "right",
      render: (row) => (
        <span className="font-medium">{formatCurrency(row.mrr)}</span>
      ),
    },
    {
      key: "lastActivity",
      header: "Last Activity",
      align: "right",
      render: (row) => <span className="text-text-muted">{row.lastActivity}</span>,
    },
  ];

  return (
    <div className="flex flex-col">
      <PageHeader
        title="Customers"
        description="Manage active customer accounts synced with your CRM and Stripe MCP."
        actions={
          <>
            <SearchInput
              value={localSearch}
              onChange={(val) => {
                setLocalSearch(val);
                setPage(1);
              }}
              placeholder="Filter customers"
              className="w-48"
            />
            <Button
              variant="primary"
              onClick={() => setModalOpen(true)}
              leftIcon={<Plus className="h-3.5 w-3.5" />}
            >
              Add customer
            </Button>
          </>
        }
      />

      <div className="w-full px-6 py-5">
        <Table
          columns={columns}
          data={pagedRows}
          rowKey={(row) => row.id}
          emptyState={
            <EmptyState
              icon={<Users className="h-5 w-5" />}
              title="No matching customers"
              description="Try clearing your search filter or add a new customer record."
            />
          }
        />
        <Pagination
          page={currentPage}
          totalPages={totalPages}
          onPageChange={setPage}
        />
      </div>

      <CustomerFormModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onCreate={(record) => setCustomers((prev) => [record, ...prev])}
      />
    </div>
  );
}
