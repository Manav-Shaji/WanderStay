import { useState } from "react";
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  CalendarCheck,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  CircleUserRound,
  Compass,
  Hotel,
  LayoutDashboard,
  LogOut,
  UsersRound,
} from "lucide-react";

function DashboardLayout({ user, onLogout }) {
  const [expanded, setExpanded] = useState(() =>
    window.matchMedia("(min-width: 992px)").matches,
  );
  const navigate = useNavigate();
  const isStaff = ["admin", "seller"].includes(user.role);
  const links = [];
  if (isStaff) {
    links.push(
      { to: "/admin", label: "Dashboard", icon: LayoutDashboard },
      { to: "/admin/stays", label: "Manage stays", icon: Hotel },
      { to: "/admin/bookings", label: "Received bookings", icon: CalendarCheck },
    );
  }
  // Everyone gets their own account and bookings links.
  links.push(
    { to: "/dashboard", label: "My Dashboard", icon: LayoutDashboard },
    { to: "/bookings", label: "My bookings", icon: CalendarDays },
  );
  if (user.role === "admin") {
    links.push({ to: "/admin/users", label: "Manage accounts", icon: UsersRound });
  }
  links.push({ to: "/", label: "Back to stays", icon: ArrowLeft });

  const handleLogout = () => {
    onLogout();
    navigate("/login", { replace: true });
  };

  return (
    <div className="dashboard-layout">
      <a className="skip-link" href="#dashboard-content">Skip to dashboard content</a>
      <aside className={`dashboard-sidebar ${expanded ? "is-expanded" : "is-collapsed"}`}>
        <button
          type="button"
          className="dashboard-sidebar-toggle"
          aria-label={expanded ? "Collapse sidebar" : "Expand sidebar"}
          title={expanded ? "Collapse sidebar" : "Expand sidebar"}
          aria-expanded={expanded}
          aria-controls="dashboard-navigation"
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? <ChevronLeft size={18} aria-hidden="true" /> : <ChevronRight size={18} aria-hidden="true" />}
        </button>
        <nav id="dashboard-navigation" aria-label={isStaff ? "Staff navigation" : "User navigation"}>
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to} end aria-label={label} title={label}>
              <Icon size={20} aria-hidden="true" />
              {expanded && <span>{label}</span>}
            </NavLink>
          ))}
        </nav>
      </aside>
      <div className="dashboard-main">
        <header className="dashboard-topbar">
          <nav aria-label="Account actions">
            <Link to="/" className="travel-dashboard-brand" aria-label="Wanderstay home"><Compass size={23} aria-hidden="true" /><span>Wanderstay</span></Link>
            <Link to="/profile" aria-label="My Profile" title="My Profile"><CircleUserRound size={22} aria-hidden="true" /> My Profile</Link>
            <button type="button" aria-label="Sign out" title="Sign out" onClick={handleLogout}><LogOut size={22} aria-hidden="true" /> Sign out</button>
          </nav>
        </header>
        <div id="dashboard-content" tabIndex={-1}>
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default DashboardLayout;
