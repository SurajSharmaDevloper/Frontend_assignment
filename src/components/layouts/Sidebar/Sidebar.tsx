import { useState } from "react";
import { NavLink } from "react-router-dom";
import ThemeToggle from "@/components/common/ThemeToggle/ThemeToggle";
import { useTheme } from "@/context/useTheme";
import {
  SquaresFour,
  Camera,
  FilmStrip,
  Package,
  UserGear,
  Briefcase,
  List,
  X,
  Plus,
} from "@phosphor-icons/react";

import "./Sidebar.css";

const productionLinks = [
  { label: "All work", path: "/work", icon: SquaresFour, tone: "work" },
  { label: "Shoots", path: "/shoots", icon: Camera, tone: "shoots" },
  { label: "Post", path: "/post", icon: FilmStrip, tone: "post" },
  { label: "Deliveries", path: "/deliveries", icon: Package, tone: "deliveries" },
];

const clients = [
  { name: "Sunrise Foods", path: "/clients/sunrise-foods", tone: "amber" },
  { name: "Kestrel Motors", path: "/clients/kestrel-motors", tone: "blue" },
  { name: "Bloom Skincare", path: "/clients/bloom-skincare", tone: "teal" },
  { name: "Northwind Telecom", path: "/clients/northwind-telecom", tone: "violet" },
  { name: "Halo Jewellers", path: "/clients/halo-jewellers", tone: "coral" },
];

const internalLinks = [
  { label: "Admin", path: "/admin", icon: UserGear, tone: "admin" },
  { label: "Hiring", path: "/hiring", icon: Briefcase, tone: "hiring" },
];

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { theme } = useTheme();

  const closeSidebar = () => setIsOpen(false);

  return (
    <>
      <button
        className="sidebar-mobile-toggle"
        onClick={() => setIsOpen(true)}
        aria-label="Open navigation"
      >
        <List size={22} />
      </button>

      {isOpen && (
        <button
          className="sidebar-overlay"
          onClick={closeSidebar}
          aria-label="Close navigation"
        />
      )}

      <aside className={`sidebar ${isOpen ? "sidebar--open" : ""}`}>
        <div className="sidebar-header">
          <NavLink to="/work" className="sidebar-brand" onClick={closeSidebar}>
            <span className="brand-mark">W</span>
            <span className="brand-copy">
              <span className="brand-name">
                wyrd<span>.</span>
              </span>
              <span className="brand-workspace">Workspace</span>
            </span>
          </NavLink>

          <button
            className="sidebar-close"
            onClick={closeSidebar}
            aria-label="Close navigation"
          >
            <X size={20} />
          </button>
        </div>

        <div className="sidebar-content">
          <section className="sidebar-section">
            <p className="sidebar-section-title">Production</p>

            <nav className="sidebar-nav">
              {productionLinks.map(({ label, path, icon: Icon, tone }) => (
                <NavLink
                  key={path}
                  to={path}
                  onClick={closeSidebar}
                  className={({ isActive }) =>
                    `sidebar-link sidebar-link--${tone} ${isActive ? "active" : ""}`
                  }
                >
                  <Icon size={19} weight="regular" />
                  <span>{label}</span>
                </NavLink>
              ))}
            </nav>
          </section>

          <section className="sidebar-section">
            <div className="sidebar-section-heading">
              <p className="sidebar-section-title">Clients</p>
              <button className="sidebar-add-button" aria-label="Add client">
                <Plus size={16} />
              </button>
            </div>

            <nav className="sidebar-nav">
              {clients.map((client) => (
                <NavLink
                  key={client.path}
                  to={client.path}
                  onClick={closeSidebar}
                  className={({ isActive }) =>
                    `sidebar-client-link ${isActive ? "active" : ""}`
                  }
                >
                  <span className={`client-indicator client-indicator--${client.tone}`}>
                    {client.name.charAt(0)}
                  </span>
                  <span>{client.name}</span>
                </NavLink>
              ))}
            </nav>
          </section>

          <section className="sidebar-section">
            <p className="sidebar-section-title">Internal</p>

            <nav className="sidebar-nav">
              {internalLinks.map(({ label, path, icon: Icon, tone }) => (
                <NavLink
                  key={path}
                  to={path}
                  onClick={closeSidebar}
                  className={({ isActive }) =>
                    `sidebar-link sidebar-link--${tone} ${isActive ? "active" : ""}`
                  }
                >
                  <Icon size={19} weight="regular" />
                  <span>{label}</span>
                </NavLink>
              ))}
            </nav>
          </section>
        </div>

        <div className="sidebar-theme-control">
          <div className="sidebar-theme-copy">
            <span className="sidebar-theme-label">Appearance</span>
            <span className="sidebar-theme-mode" aria-live="polite">
              {theme === "dark" ? "Dark mode" : "Light mode"}
            </span>
          </div>
          <ThemeToggle />
        </div>

        <div className="sidebar-footer">
          <div className="sidebar-avatar">SM</div>
          <div className="sidebar-user-info">
            <span className="sidebar-user-name">Workspace</span>
            <span className="sidebar-user-role">Team workspace</span>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
