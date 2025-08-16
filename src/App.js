import React, { useState } from "react";
import "./App.css";
import Navbar from "./Navbar";

export default function App() {
  // Track the active page in React state
  const [activePage, setActivePage] = useState("home");

  // Conditional rendering of page content (no full reload)
  const renderPage = () => {
    switch (activePage) {
      case "home":
        return (
          <section className="page">
            <h1>Welcome to Home</h1>
            <p>This is a simple Single Page Application built with React.</p>
          </section>
        );
      case "about":
        return (
          <section className="page">
            <h1>About Us</h1>
            <p>We love building clean, minimal SPAs with React state.</p>
          </section>
        );
      case "contact":
        return (
          <section className="page">
            <h1>Contact Us</h1>
            <p>Say hi at <a href="mailto:hello@example.com">hello@example.com</a>.</p>
          </section>
        );
      default:
        return null;
    }
  };

  return (
    <div className={`app app--${activePage}`}>
      <Navbar activePage={activePage} onNavigate={setActivePage} />
      <main className="container">{renderPage()}</main>
      <footer className="footer">© {new Date().getFullYear()} My SPA</footer>
    </div>
  );
}

