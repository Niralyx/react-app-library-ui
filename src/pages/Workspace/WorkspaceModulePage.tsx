import { Badge, PageHeader } from "../../components/common";
import { Table, type TableColumn } from "../../components/ui/Table";
import workspaceJson from "../../data/workspace.json";
import type { WorkspaceData, WorkspaceRow } from "../../types/workspace.types";

const WORKSPACE_DATA = workspaceJson as WorkspaceData;

interface WorkspaceModulePageProps {
  sectionKey: string;
}

export function WorkspaceModulePage({ sectionKey }: WorkspaceModulePageProps) {
  const section = WORKSPACE_DATA.sections[sectionKey] ?? WORKSPACE_DATA.sections.more;

  const columns: TableColumn<WorkspaceRow>[] = [
    {
      key: "title",
      header: section.columns.titleLabel,
      render: (row) => <span className="font-medium text-text-primary">{row.title}</span>,
    },
    {
      key: "account",
      header: section.columns.accountLabel,
      render: (row) => <span className="text-text-secondary">{row.account}</span>,
    },
    {
      key: "owner",
      header: "Owner",
      render: (row) => <span className="text-text-secondary">{row.owner}</span>,
    },
    {
      key: "status",
      header: "Status",
      render: (row) => <Badge variant="outline">{row.status}</Badge>,
    },
    {
      key: "value",
      header: section.columns.valueLabel,
      align: "right",
      render: (row) => <span className="font-medium">{row.value}</span>,
    },
    {
      key: "updatedAt",
      header: "Updated",
      align: "right",
      render: (row) => <span className="text-text-muted">{row.updatedAt}</span>,
    },
  ];

  return (
    <div className="flex flex-col">
      <PageHeader title={section.title} description={section.subtitle} />
      <div className="w-full px-6 py-5">
        <Table
          columns={columns}
          data={section.items}
          rowKey={(row) => row.id}
        />
      </div>
    </div>
  );
}
