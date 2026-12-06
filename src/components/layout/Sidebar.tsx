import { useEffect, useRef } from "react";
import DarkLightModeSwitch from "./DarkLightModeSwitch";
import { Navbar } from "./Navbar";
import "../../styles/sidebar.css";

type SidebarProps = {
  isOpen: boolean;
  onClose: () => void;
  isLightTheme: boolean;
  onToggleTheme: () => void;
};

function Sidebar({ isOpen, onClose, isLightTheme, onToggleTheme }: SidebarProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !isOpen) return;

    // Match the desktop navigation breakpoint in header.css.
    const desktop = window.matchMedia("screen and (min-width: 56.25em)");
    if (desktop.matches) {
      onClose();
      return;
    }

    function closeOnDesktop(event: MediaQueryListEvent) {
      if (event.matches) onClose();
    }

    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    desktop.addEventListener("change", closeOnDesktop);

    return () => {
      desktop.removeEventListener("change", closeOnDesktop);
      dialog.close();
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen, onClose]);

  return (
    <dialog
      ref={dialogRef}
      id="mobile-sidebar"
      className="mobile-sidebar"
      aria-label="Mobile navigation"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="mobile-sidebar-content">
        <button
          type="button"
          className="sidebar-close-button"
          aria-label="Close navigation"
          onClick={onClose}
        >
          ×
        </button>
        <nav className="mobile-sidebar-nav" aria-label="Main navigation">
          <Navbar onNavigate={onClose} />
        </nav>
        <div className="mobile-sidebar-theme">
          <span>Theme</span>
          <DarkLightModeSwitch isLightTheme={isLightTheme} onToggle={onToggleTheme} />
        </div>
      </div>
    </dialog>
  );
}

export default Sidebar;
