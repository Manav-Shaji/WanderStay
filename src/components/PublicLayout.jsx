import { Link, Outlet } from "react-router-dom";
import Navbar from "./Navbar.jsx";

// Every public page shares this navigation and footer. Outlet renders the current page.
function PublicLayout({ currentUser, theme, onThemeToggle, onLogout }) {
  return (
    <>
      <a className="skip-link" href="/#stays">Skip to hotel stays</a>
      <Navbar
        currentUser={currentUser}
        theme={theme}
        onThemeToggle={onThemeToggle}
        onLogout={onLogout}
      />
      <Outlet />
      <footer className="site-footer">
        <div className="travel-footer-main">
          <div className="travel-footer-brand">
            <Link className="brand" to="/"><img src="/wanderstay-favicon.svg" alt="" width="34" height="34" /> Wanderstay</Link>
          </div>
          <nav className="travel-footer-links" aria-label="Footer navigation">
            <Link to="/">Explore stays</Link>
            <Link to={currentUser ? "/profile" : "/login"}> {currentUser ? "My profile" : "Sign in"}</Link>
            {currentUser && <Link to="/bookings">My bookings</Link>}
            <a href="/destination-photos/credits.html" target="_blank" rel="noreferrer">Photo credits</a>
          </nav>
        </div>
        <div className="travel-footer-bottom">
          <span>© {new Date().getFullYear()} Wanderstay</span>
          <span className="travel-footer-demo"><span aria-hidden="true">●</span> Simulated bookings only · No real reservations</span>
        </div>
      </footer>
    </>
  );
}

export default PublicLayout;
