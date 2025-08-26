import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [lang, setLang] = useState("EN");

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <header className="kisan-header">
      <div className="nav-container">
        {/* Logo */}
        <Link to="/" className="kisan-logo">
          <span className="leaf">🌱</span>
          KISAN&nbsp;<span className="thin">Mitra</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="desktop-nav">
          <ul>
            <li><Link to="/">Home</Link></li>

            <li
              onMouseEnter={() => setActiveDropdown("about")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <span>About ▾</span>
              {activeDropdown === "about" && (
                <ul className="mega">
                  <li><Link to="/about/history">History</Link></li>
                  <li><Link to="/about/team">Team</Link></li>
                  <li><Link to="/about/mission">Mission</Link></li>
                </ul>
              )}
            </li>

            <li
              onMouseEnter={() => setActiveDropdown("visitor")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <span>Visitor ▾</span>
              {activeDropdown === "visitor" && (
                <ul className="mega">
                  <li><Link to="/visitor/guide">Visitor Guide</Link></li>
                  <li><Link to="/visitor/tickets">Tickets</Link></li>
                </ul>
              )}
            </li>

            <li
              onMouseEnter={() => setActiveDropdown("exhibitor")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <span>Exhibitor ▾</span>
              {activeDropdown === "exhibitor" && (
                <ul className="mega">
                  <li><Link to="/exhibitor/register">Register</Link></li>
                  <li><Link to="/exhibitor/rules">Rules</Link></li>
                </ul>
              )}
            </li>

            <li><Link to="/contact">Contact</Link></li>
            <li><Link to="/careers">Careers</Link></li>
           {/* <li> <Link to="/signin" className="career-signin">
  🔐 Sign In
</Link></li> */}
          </ul>

          
        </nav>

        {/* Language + Burger */}
        <div className="extras">
          <div className="lang-switch">
           {["English", "हिंदी", "मराठी"].map((l) => (
              <button
                key={l}
                className={`lang-btn ${l === lang ? "active" : ""}`}
                onClick={() => {
                  setLang(l);
                }}
              >
                {l}
              </button>
            ))}
          </div>
         
       


         <button
  className={`side-burger ${isOpen ? "active" : ""}`}
  onClick={toggleMenu}
  aria-label="menu"
>
  <span></span>
  <span></span>
  <span></span>
</button>

{/* Side Drawer */}
{/* Side Drawer */}
<div className={`side-drawer ${isOpen ? "open" : ""}`}>
  <div className="backdrop" onClick={toggleMenu}></div>
  <nav className="drawer-content">
    <button className="close-btn" onClick={toggleMenu}>✕</button>

    <ul>
      <li><Link to="/" onClick={toggleMenu}>🏠 Home</Link></li>

      {/* About Dropdown */}
      <li className="accordion">
        <button 
          className="accordion-btn" 
          onClick={() => setActiveDropdown(activeDropdown === "about" ? null : "about")}
        >
          ℹ️ About <span className={`arrow ${activeDropdown === "about" ? "up" : ""}`}>▼</span>
        </button>
        <div className={`accordion-panel ${activeDropdown === "about" ? "open" : ""}`}>
          <Link to="/about/history" onClick={toggleMenu}>History</Link>
          <Link to="/about/team" onClick={toggleMenu}>Team</Link>
          <Link to="/about/mission" onClick={toggleMenu}>Mission</Link>
        </div>
      </li>

      {/* Visitor Dropdown */}
      <li className="accordion">
        <button 
          className="accordion-btn" 
          onClick={() => setActiveDropdown(activeDropdown === "visitor" ? null : "visitor")}
        >
          🎟️ Visitor <span className={`arrow ${activeDropdown === "visitor" ? "up" : ""}`}>▼</span>
        </button>
        <div className={`accordion-panel ${activeDropdown === "visitor" ? "open" : ""}`}>
          <Link to="/visitor/guide" onClick={toggleMenu}>Visitor Guide</Link>
          <Link to="/visitor/tickets" onClick={toggleMenu}>Tickets</Link>
        </div>
      </li>

      {/* Exhibitor Dropdown */}
      <li className="accordion">
        <button 
          className="accordion-btn" 
          onClick={() => setActiveDropdown(activeDropdown === "exhibitor" ? null : "exhibitor")}
        >
          🏢 Exhibitor <span className={`arrow ${activeDropdown === "exhibitor" ? "up" : ""}`}>▼</span>
        </button>
        <div className={`accordion-panel ${activeDropdown === "exhibitor" ? "open" : ""}`}>
          <Link to="/exhibitor/register" onClick={toggleMenu}>Register</Link>
          <Link to="/exhibitor/rules" onClick={toggleMenu}>Rules</Link>
        </div>
      </li>

      <li><Link to="/contact" onClick={toggleMenu}>📞 Contact</Link></li>
      <li><Link to="/careers" onClick={toggleMenu}>💼 Careers</Link></li>
    </ul>
  </nav>
</div>

        </div>
      </div>

      
    </header>
  );
}

export default Navbar;