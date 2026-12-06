import { useCallback, useState } from "react";
import { Link } from "react-router";
import { Navbar } from "./Navbar.tsx";
import DarkLightModeSwitch from "./DarkLightModeSwitch.tsx";
import Sidebar from "./Sidebar.tsx";
import "../../styles/header.css";

function Header() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isLightTheme, setIsLightTheme] = useState(
    () =>
      typeof document !== "undefined" && document.body.dataset.theme === "light",
  );
  const closeSidebar = useCallback(() => setIsSidebarOpen(false), []);

  function toggleTheme() {
    const nextIsLightTheme = !isLightTheme;
    document.body.dataset.theme = nextIsLightTheme ? "light" : "dark";
    setIsLightTheme(nextIsLightTheme);
  }

  return (
    <div className="header">
      <Navbar />
      <div className="header-brand">
        <Link to="/">
          <h2>
            orestas<span>.dev</span>
          </h2>
        </Link>
      </div>
      <div className="header-theme-switch">
        <DarkLightModeSwitch isLightTheme={isLightTheme} onToggle={toggleTheme} />
      </div>
      <button
        id="hamburger-menu-btn"
        type="button"
        aria-label="Open navigation"
        aria-haspopup="dialog"
        aria-controls="mobile-sidebar"
        aria-expanded={isSidebarOpen}
        onClick={() => setIsSidebarOpen(true)}
      >
        {/* Burger menu by Salah Elimam (https://www.figma.com/@salahelimam)
            https://www.svgrepo.com/svg/506800/burger-menu/ · Public domain */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="36"
          height="36"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d="M4 18L20 18" />
          <path d="M4 12L20 12" />
          <path d="M4 6L20 6" />
        </svg>
      </button>
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={closeSidebar}
        isLightTheme={isLightTheme}
        onToggleTheme={toggleTheme}
      />
    </div>
  );
}

export default Header;
