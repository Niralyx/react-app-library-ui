<div align="center">

# ⚡ React App Library UI

**Modern SaaS App Library & Integrations Marketplace UI built with React 19, TypeScript, Vite, and Tailwind CSS v4.**

<p>
  <img src="https://img.shields.io/badge/React-19-087EA4?style=for-the-badge&logo=react&logoColor=white" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-7.x-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS v4" />
  <img src="https://img.shields.io/badge/Vite-8.x-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite 8" />
  <img src="https://img.shields.io/badge/License-MIT-10B981?style=for-the-badge" alt="MIT License" />
</p>

<p>
  <a href="#-ui-showcase">Screenshots</a> •
  <a href="#-key-features">Features</a> •
  <a href="#-quick-start">Quick Start</a> •
  <a href="#-keyboard-shortcuts">Shortcuts</a> •
  <a href="#-workspace-ui-collection">UI Collection</a>
</p>

<br />

<img src="./docs/screenshots/app-library-grid.png" alt="React App Library UI — Card Grid View" width="100%" />

</div>

---

## ✨ UI Showcase

<table>
  <tr>
    <td width="50%" align="center">
      <strong>📊 Data Grid &amp; Resizable Manage View</strong>
      <br /><br />
      <img src="./docs/screenshots/app-library-table.png" alt="Data Table and Manage View Drawer" width="100%" />
    </td>
    <td width="50%" align="center">
      <strong>🧩 App Detail Slide-Over Drawer</strong>
      <br /><br />
      <img src="./docs/screenshots/app-library-detail.png" alt="App Detail Drawer" width="100%" />
    </td>
  </tr>
  <tr>
    <td colspan="2" align="center">
      <strong>🔗 3-Step Interactive Connect Wizard</strong>
      <br /><br />
      <img src="./docs/screenshots/app-library-wizard.png" alt="3-Step Connect App Wizard" width="88%" />
    </td>
  </tr>
</table>

---

## 🚀 Key Features

| Area | What's Included |
| :--- | :--- |
| **Dual Layouts** | Switch cleanly between grouped **Card Grid** and full **Data Table** views with sorting, column visibility, column resizing, and bulk connect/disconnect actions. |
| **Smart Filtering** | Filter by **All apps**, **Connected**, or **Favorites** tabs, category pills (`Collaboration`, `Development`, `CRM`, `Emails`, `Finance`, `Communication`), and live search (`⌘ F`). |
| **Manage View Drawer** | Drag-to-resize side drawer for layout switching, sorting, column toggles, shareable URL query state (`?view=...&tab=...&category=...`), and **CSV Export**. |
| **App Detail Drawer** | Inspect **Overview**, **Automation**, **Configuration**, and **Resources** tabs, star favorites, toggle wide drawer mode, and copy app links. |
| **3-Step Connect Wizard** | Split-pane OAuth flow with visual integration diagram, Read-only / Read & Act permission switches, and agent assignment. |
| **Custom App Requests** | `+ Request app` modal to add custom integrations into the catalog with automatic `localStorage` persistence. |
| **Workspace Shell** | Collapsible sidebar with `⌘ K` quick search, responsive mobile navigation, and interactive **Quick Chat** modal. |

---

## ⌨️ Keyboard Shortcuts

| Shortcut | Action |
| :--- | :--- |
| `⌘ K` / `Ctrl + K` | Focus sidebar navigation search |
| `⌘ F` / `Ctrl + F` | Focus app catalog search bar |
| `Esc` | Close active modal or slide-over drawer |

---

## 🛠️ Quick Start

> **Prerequisites:** Node.js `20.19+` (or `22.12+`) and npm `10+`.

```bash
# Clone the repository
git clone https://github.com/Niralyx/react-app-library-ui.git
cd react-app-library-ui

# Install dependencies
npm install

# Start development server at http://localhost:3000
npm run dev
```

| Script | Purpose |
| :--- | :--- |
| `npm run dev` | Start Vite dev server on port `3000` (opens `/app-library`) |
| `npm run build` | Type-check (`tsc -b`) and create production bundle |
| `npm run lint` | Run `oxlint` static analysis |
| `npm run preview` | Preview production build on port `3000` |

---

## 📁 Project Structure

```text
src/
├── components/
│   ├── common/          # Avatar, Badge, Button, EmptyState, Input, Modal, SearchInput, Select
│   ├── layout/          # AppLayout, Sidebar, MobileNavigation, Navbar, QuickChatModal
│   └── ui/              # Card, Pagination, Table, Tabs
├── contexts/            # UI state context (sidebar, search, quick chat)
├── data/                # Apps catalog, navigation, customers, finance, settings JSON
├── hooks/               # useSidebar, useMobileMenu, useUIContext
├── pages/
│   └── AppLibrary/      # AppLibraryPage, AppCard, AppDataGrid, AppDetailDrawer, ConnectWizard, ManageViewDrawer
├── routes/              # AppRoutes & route metadata
└── styles/              # Tailwind CSS v4 @theme tokens & utility rules
```

---

## 🎨 Workspace UI Collection

Explore the other standalone SaaS UIs built with the same clean design system:

| Project | Description | Repository |
| :--- | :--- | :--- |
| **Meetings & Calendar UI** | Day/Week/Month calendar, mini calendar, 4-step scheduling wizard & detail drawer | [Niralyx/react-meetings-calendar-ui](https://github.com/Niralyx/react-meetings-calendar-ui) |
| **Workspace Chatbot UI** | Editorial prompt composer, structured output cards, persistent history & memory manager | [Niralyx/react-workspace-chatbot-ui](https://github.com/Niralyx/react-workspace-chatbot-ui) |

---

<div align="center">

MIT © 2026 [Niralyx](https://github.com/Niralyx) — Built with React 19, TypeScript & Tailwind CSS v4

</div>
