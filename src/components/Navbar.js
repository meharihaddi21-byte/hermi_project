import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/navbar.css';

const NavBar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="navbar">

      {/* Brand - NOW LINKS TO HOME PAGE ("/") */}
      <div className="navbar-brand">
        <Link to="/" className="navbar-title">
          EROBELLA
        </Link>
      </div>

      {/* Hamburger Icon */}
      <div className="mobile-menu-icon" onClick={toggleMenu}>
        <div className="bar"></div>
        <div className="bar"></div>
        <div className="bar"></div>
      </div>

      {/* Desktop Links */}
      <div className="navbar-links desktop-only">
        <Link to="/profiles/female" className="nav-link">Female Escorts</Link>
        <Link to="/profiles/male" className="nav-link">Male Escorts</Link>
      </div>

      {/* Desktop Auth */}
      <div className="navbar-auth desktop-only">
        <button className="auth-button sign-in">Sign in</button>
        <button className="auth-button sign-up">Sign up</button>
      </div>

      {/* Mobile Menu */}
      <div className={`mobile-nav-menu ${isOpen ? 'open' : ''}`}>

        {/* Mobile Links */}
        <Link to="/profiles/female" className="mobile-nav-item">Female Escorts</Link>
        <Link to="/profiles/male" className="mobile-nav-item">Male Escorts</Link>

        {/* Mobile Auth Buttons */}
        <div className="mobile-auth-buttons">
          <button className="auth-button sign-in-mobile">Sign in</button>
          <button className="auth-button sign-up-mobile">Sign up</button>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;