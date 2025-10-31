import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Header.css";

const navItems = ["Product", "Pricing", "Docs", "Contact Us"];

const Header = () => {
  const [activeNav, setActiveNav] = useState(""); // ❌ No default active
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleNavClick = (label, e) => {
    e.preventDefault();
    setActiveNav(label); // Set clicked one as active
    setMenuOpen(false);
  };

  const handleNavigate = (path, e) => {
    e.preventDefault();
    navigate(path);
    setMenuOpen(false);
  };

  return (
    <>
      {/* ✅ Mobile menu icon */}
      <img
        src="/menu-bar.svg"
        alt="Menu"
        className="mobile-menu-icon"
        onClick={() => setMenuOpen(!menuOpen)}
      />

      <section className={`sticky-bottom-nav ${menuOpen ? "menu-open" : ""}`}>
        <div className="nav-items">
          {navItems.map((label) => (
            <a
              key={label}
              href="#"
              className={`nav-link${activeNav === label ? " active" : ""}`}
              onClick={(e) => handleNavClick(label, e)}
              tabIndex={0}
            >
              {label}
            </a>
          ))}
        </div>

        <div className="nav-authbox">
          <div className="nav-auth-innerbox">
            <a
              href="#"
              className="signup nav-auth-link"
              onClick={(e) => handleNavigate("/EmailVerification", e)}
            >
              Sign Up
            </a>
            <a
              href="#"
              className="login nav-auth-link"
              onClick={(e) => handleNavigate("/login", e)}
            >
              Login
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

export default Header;
