import React from "react";
import logo from "../public/public-removebg-preview.png";

export default function NavBar() {
  return (
    <nav className="navbar">
      <div className="navbar__inner">
        <a href="#top" className="brand" aria-label="Home">
          <img src={logo} alt="Logo" className="brand__logo" />
          <div className="brand__text">
            <span className="brand__name">Rebel Cars</span>
            <span className="brand__subtitle">Production Tool</span>
          </div>
        </a>
      </div>
    </nav>
  );
}
