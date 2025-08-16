import React from "react";

export default function Navbar({ activePage, onNavigate }) {
  const NavButton = ({ id, label }) => (
    <button
      className={`nav__link ${activePage === id ? "is-active" : ""}`}
      onClick={() => onNavigate(id)}
      aria-current={activePage === id ? "page" : undefined}
    >
      {label}
    </button>
  );

  return (
    <nav className="nav">
      <div className="nav__brand">My SPA</div>
      <div className="nav__links">
        <NavButton id="home" label="Home" />
        <NavButton id="about" label="About" />
        <NavButton id="contact" label="Contact" />
      </div>
    </nav>
  );
}
