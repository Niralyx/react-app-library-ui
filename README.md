# React App Library UI

A clean, modern SaaS **App Library & Integrations Marketplace UI** built with **React 19**, **TypeScript**, **Vite**, and **Tailwind CSS v4**. Designed for B2B workspaces, developer platforms, and CRM dashboards that need a polished integration directory out of the box.

![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-7.x-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8.x-646CFF?style=flat-square&logo=vite&logoColor=white)
![License: MIT](https://img.shields.io/badge/License-MIT-green?style=flat-square)

---

## Features

- **Card Grid & Data Table Views:** Switch seamlessly between grouped integration cards and a full data grid with sorting, resizable columns, sticky headers, and bulk connect/disconnect actions.
- **All Apps, Connected & Favorites Tabs:** Filter the catalog by connection state, starred favorites, category pills (`Collaboration`, `Development`, `CRM`, `Emails`, `Finance`, `Communication`), or live search (`⌘ F` / `Ctrl+F`).
- **Resizable Manage View Drawer:** Slide-over view customizer supporting layout switching, filter controls, sorting, column visibility toggles, shareable URL query state, and **CSV Export**.
- **App Detail Side Drawer:** Inspect integration overview, permissions, automation workflows, configuration, and resources, plus favorite bookmarking and wide-mode toggle.
- **3-Step Connect App Wizard:** Guided integration setup flow with visual connection diagram, Read-only / Read & Act permission switches, and team/agent access assignment.
- **Request Custom App Modal:** Add custom integrations directly into the catalog with `localStorage` persistence.
- **Collapsible Workspace Sidebar:** Keyboard-searchable navigation (`⌘ K` / `Ctrl+K`), collapsible groups, responsive mobile drawer, and interactive **Quick Chat** modal.

## Tech Stack

- **Framework:** React 19 + React Router DOM 7
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Icons:** Lucide React
- **Tooling:** Vite 8 + Oxlint

## Getting Started

> Requires **Node.js 20.19+** (or 22.12+).

```bash
git clone https://github.com/Niralyx/react-app-library-ui.git
cd react-app-library-ui
npm install
npm run dev
```

The development server runs at **`http://localhost:3000`** and opens directly on `/app-library`.

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start Vite dev server on port `3000` |
| `npm run build` | Type-check (`tsc -b`) and build for production |
| `npm run lint` | Run `oxlint` checks |
| `npm run preview` | Preview the production build on port `3000` |

## Project Structure

```text
src/
├── components/
│   ├── common/          # Reusable Avatar, Badge, Button, EmptyState, Input, Modal, SearchInput, Select
│   ├── layout/          # AppLayout, Sidebar, MobileNavigation, Navbar, QuickChatModal
│   └── ui/              # Card, Pagination, Table, Tabs
├── contexts/            # UI state provider (sidebar, search, quick chat)
├── data/                # App catalog, navigation, customers, finance, settings seed JSON
├── hooks/               # useSidebar, useMobileMenu, useUIContext
├── pages/
│   └── AppLibrary/      # Toolbar, AppCard, AppDataGrid, AppDetailDrawer, ConnectWizard, ManageViewDrawer
├── routes/              # AppRoutes and route metadata
└── styles/              # Tailwind v4 @theme design tokens and base rules
```

## Related UI Projects

Part of the **Locally inc. Workspace UI Collection**:
- [react-meetings-calendar-ui](https://github.com/Niralyx/react-meetings-calendar-ui) — Meetings & Calendar Scheduling UI
- [react-workspace-chatbot-ui](https://github.com/Niralyx/react-workspace-chatbot-ui) — Workspace Chat Bot & Prompt Composer UI

## License

MIT © 2026 [Niralyx](https://github.com/Niralyx)
