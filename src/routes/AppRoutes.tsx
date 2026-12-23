import { Navigate, Route, Routes } from "react-router-dom";
import { AppLayout } from "../components/layout/AppLayout";
import { AppLibraryPage } from "../pages/AppLibrary/AppLibraryPage";
import { CustomersPage } from "../pages/Customers/CustomersPage";
import { FinancePage } from "../pages/Finance/FinancePage";
import { NotFoundPage } from "../pages/NotFound/NotFoundPage";
import { SettingsPage } from "../pages/Settings/SettingsPage";
import { ThemesPage } from "../pages/Themes/ThemesPage";
import { WorkspaceModulePage } from "../pages/Workspace/WorkspaceModulePage";

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<Navigate to="/app-library" replace />} />
        <Route path="/app-library" element={<AppLibraryPage />} />
        <Route path="/agents" element={<WorkspaceModulePage sectionKey="agents" />} />
        <Route path="/dashboard" element={<WorkspaceModulePage sectionKey="dashboard" />} />
        <Route path="/inbox" element={<WorkspaceModulePage sectionKey="inbox" />} />
        <Route path="/messages" element={<WorkspaceModulePage sectionKey="messages" />} />
        <Route path="/emails" element={<WorkspaceModulePage sectionKey="emails" />} />
        <Route path="/meetings" element={<WorkspaceModulePage sectionKey="meetings" />} />
        <Route path="/tasks" element={<WorkspaceModulePage sectionKey="tasks" />} />
        <Route path="/notes" element={<WorkspaceModulePage sectionKey="notes" />} />
        <Route path="/whiteboards" element={<WorkspaceModulePage sectionKey="whiteboards" />} />
        <Route path="/customers" element={<CustomersPage />} />
        <Route path="/leads" element={<WorkspaceModulePage sectionKey="leads" />} />
        <Route path="/quotes" element={<WorkspaceModulePage sectionKey="quotes" />} />
        <Route path="/contracts" element={<WorkspaceModulePage sectionKey="contracts" />} />
        <Route path="/products" element={<WorkspaceModulePage sectionKey="products" />} />
        <Route path="/network" element={<WorkspaceModulePage sectionKey="network" />} />
        <Route path="/helpdesk" element={<WorkspaceModulePage sectionKey="helpdesk" />} />
        <Route path="/documents" element={<WorkspaceModulePage sectionKey="documents" />} />
        <Route path="/workflows" element={<WorkspaceModulePage sectionKey="workflows" />} />
        <Route path="/finance/invoices" element={<FinancePage activeSection="invoices" />} />
        <Route path="/finance/balances" element={<FinancePage activeSection="balances" />} />
        <Route path="/finance/transactions" element={<FinancePage activeSection="transactions" />} />
        <Route path="/themes" element={<ThemesPage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="/more" element={<WorkspaceModulePage sectionKey="more" />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
