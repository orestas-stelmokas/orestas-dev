import { Navbar } from "./Navbar.tsx";
import DarkLightModeSwitch from "./DarkLightModeSwitch.tsx";
import "../../styles/header.css";

function Header() {
  return (
    <div className="header">
      <Navbar />
      <div id="container">
        <a href="/">
          <h2>
            orestas<span>.dev</span>
          </h2>
        </a>
      </div>
      <div id="placeholder">
        <DarkLightModeSwitch />
      </div>
    </div>
  );
}

export default Header;
