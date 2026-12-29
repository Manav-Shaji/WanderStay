import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CircleUserRound, Compass, LogIn, LogOut, Moon, Sun } from "lucide-react";

function Navbar({ currentUser, theme, onThemeToggle, onLogout }) {
  const [profileOpen, setProfileOpen] = useState(false);
  const navigate = useNavigate();
  const isStaff = ["admin", "seller"].includes(currentUser?.role);
  const initial = currentUser?.fullName?.trim().charAt(0).toUpperCase();

  const handleLogout = () => {
    setProfileOpen(false);
    onLogout();
    navigate("/login", { replace: true });
  };

  return (
    <header className="site-header">
      <nav className="nav-container" aria-label="Main navigation">
        <Link className="brand" to="/">
          <span className="brand-mark" aria-hidden="true"><Compass size={23} /></span>
          <span>Wanderstay</span>
        </Link>
        <div className="nav-links">
          <Link to="/#stays" className="travel-discover" aria-label="Discover stays" title="Discover stays"><Compass size={18} aria-hidden="true" /><span>Discover stays</span></Link>
          {currentUser ? (
            <button className="nav-action" type="button" onClick={handleLogout} title="Logout" aria-label="Logout">
              <LogOut size={22} aria-hidden="true" />
            </button>
          ) : (
            <>
              <Link to="/login" title="Login" aria-label="Login"><LogIn size={22} aria-hidden="true" /></Link>
            </>
          )}
          <button
            className="nav-action theme-toggle"
            type="button"
            aria-pressed={theme === "dark"}
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            onClick={onThemeToggle}
          >
            {theme === "light" ? <Moon size={20} aria-hidden="true" /> : <Sun size={20} aria-hidden="true" />}
          </button>
          {currentUser && (
            <div
              className="profile-dropdown"
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) setProfileOpen(false);
              }}
              onKeyDown={(event) => {
                if (event.key === "Escape") {
                  setProfileOpen(false);
                  event.currentTarget.querySelector("button")?.focus();
                }
              }}
            >
              <button
                className="nav-action profile-menu-toggle"
                type="button"
                title="Profile menu"
                aria-label="Profile menu"
                aria-expanded={profileOpen}
                aria-controls="profile-menu"
                onClick={() => setProfileOpen(!profileOpen)}
              >
                {initial ? <span className="profile-initial">{initial}</span> : <CircleUserRound size={22} aria-hidden="true" />}
                <span aria-hidden="true">▾</span>
              </button>
              {profileOpen && (
                <div className="profile-menu" id="profile-menu">
                  <Link to="/profile" onClick={() => setProfileOpen(false)}>My Profile</Link>
                  <Link to={isStaff ? "/admin" : "/dashboard"} onClick={() => setProfileOpen(false)}>Dashboard</Link>
                </div>
              )}
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
