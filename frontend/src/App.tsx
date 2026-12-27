import type { LucideIcon } from "lucide-react";
import { Routes, Route, NavLink, Outlet, Navigate } from "react-router-dom";
import Overview from "../pages/Overview";
import Incidents from "../pages/Incidents";
import Services from "../pages/Services";
import Runbooks from "../pages/Runbooks";
import Analytics from "../pages/Analytics";
import SettingsPage from "../pages/Settings";
import Help from "../pages/Help";
import {
  Shield,
  Zap,
  House,
  TriangleAlert,
  Layers,
  BookOpen,
  BarChart3,
  Settings,
  CircleHelp,
  Search,
  Bell,
  ChevronDown,
} from "lucide-react";
import "./App.css";

type NavItem = {
  label: string;
  icon: LucideIcon;
};

const mainNavigation: NavItem[] = [
  { label: "Overview", icon: House },
  { label: "Incidents", icon: TriangleAlert },
  { label: "Services", icon: Layers },
  { label: "Runbooks", icon: BookOpen },
  { label: "Analytics", icon: BarChart3 },
];

const bottomNavigation: NavItem[] = [
  { label: "Settings", icon: Settings },
  { label: "Help", icon: CircleHelp },
];

function AppLayout() {
  return (
    <div className="app-layout">
      <Sidebar />
      <main className="main-content">
        <TopBar />
        <Outlet />
      </main>
    </div>
  );
}

function Sidebar() {
  //const [activeItem, setActiveItem] = useState("Incidents");

  const renderNavItem = ({ label, icon: Icon }: NavItem) => (
    <NavLink
      to={`/${label.toLowerCase()}`}
      key={label}
      className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`} >
      <Icon size={20} strokeWidth={2} />
      <span>{label}</span>
    </NavLink>
  );

  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon">
          <Shield size={34} />
          <Zap size={17} className="brand-zap" />
        </div>

        <div className="brand-name">
          <span>Incident</span>
          <span>Intelligence</span>
        </div>
      </div>

      <nav className="main-navigation">
        {mainNavigation.map(renderNavItem)}
      </nav>

      <div className="sidebar-divider" />

      <nav className="bottom-navigation">
        {bottomNavigation.map(renderNavItem)}
      </nav>

      <div className="system-status">
        <div className="status-graph">
          <svg viewBox="0 0 180 35" preserveAspectRatio="none">
            <path
              d="M0 22 C20 8, 30 30, 48 19 S75 9, 92 20 S120 29, 140 13 S160 18, 180 10"
              fill="none"
              stroke="#22b8b0"
              strokeWidth="2.5"
            />
          </svg>
        </div>

        <div className="status-label">
          <span className="status-dot" />
          <span>All Systems Operational</span>
        </div>
        <p>Last updated: just now</p>
      </div>
    </aside>
  );
}

function TopBar() {
  return (
    <header className="topbar">
      <div className="global-search">
        <Search size={19} />
        <input
          type="text"
          placeholder="Search incidents, services..."
        />
      </div>

      <div className="topbar-actions">
        <button className="notification-button" aria-label="Notifications">
          <Bell size={21} />
          <span className="notification-count">3</span>
        </button>

        <button className="user-profile">
          <span className="avatar">AT</span>
          <span className="user-name">Account</span>
          <ChevronDown size={16} />
        </button>
      </div>
    </header>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<AppLayout />}>
        <Route index element={<Navigate to="/incidents" replace />} />
        <Route path="overview" element={<Overview />} />
        <Route path="incidents" element={<Incidents />} />
        <Route path="services" element={<Services />} />
        <Route path="runbooks" element={<Runbooks />} />
        <Route path="analytics" element={<Analytics />} />
        <Route path="settings" element={<SettingsPage />} />
        <Route path="help" element={<Help />} />
      </Route>
    </Routes>
  );
}
export default App;
