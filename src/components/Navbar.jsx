import React, { useState } from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false); // To handle mobile menu toggle

  // Toggle the mobile menu
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          Crypto Dashboard
        </Link>

        {/* Desktop Menu */}
        <ul className={`navbar-links ${isMenuOpen ? "active" : ""}`}>
          <li className="navbar-item">
            <Link to="/" className="navbar-link">Markets</Link>
          </li>
          <li className="navbar-item">
            <Link to="/spot" className="navbar-link">Spot</Link>
          </li>
          <li className="navbar-item">
            <Link to="/futures" className="navbar-link">Futures</Link>
          </li>
          <li className="navbar-item">
            <Link to="/wallet" className="navbar-link">Wallet</Link>
          </li>
          <li className="navbar-item">
            <Link to="/settings" className="navbar-link">Settings</Link>
          </li>
        </ul>

        {/* Hamburger Icon for Mobile */}
        <div className="navbar-hamburger" onClick={toggleMenu}>
          <div className={`line ${isMenuOpen ? "open" : ""}`}></div>
          <div className={`line ${isMenuOpen ? "open" : ""}`}></div>
          <div className={`line ${isMenuOpen ? "open" : ""}`}></div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
