import type { ReactNode } from "react";
import { NavLink } from "react-router";

export function Navbar({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <ul>
      <NavItem link="/" onNavigate={onNavigate}>
        Home
      </NavItem>
      <NavItem link="/about" onNavigate={onNavigate}>
        About Me
      </NavItem>
      <NavItem link="/blogs" onNavigate={onNavigate}>
        Blog
      </NavItem>
      <NavItem
        link="https://github.com/orestas-stelmokas?tab=repositories"
        external
        onNavigate={onNavigate}
      >
        Projects
      </NavItem>
    </ul>
  );
}

interface Props {
  children: ReactNode;
  link: string;
  external?: boolean;
  onNavigate?: () => void;
}

function NavItem({ children, link, external, onNavigate }: Props) {
  return (
    <li className="navbar-itm">
      {external ? (
        <a href={link} target="_blank" rel="noopener" onClick={onNavigate}>
          {children}
        </a>
      ) : (
        <NavLink to={link} onClick={onNavigate}>
          {children}
        </NavLink>
      )}
    </li>
  );
}
