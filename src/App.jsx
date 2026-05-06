import { Routes, Route, Link } from "react-router-dom";
import { useState } from "react";
import logo from "./assets/dopamine2.png";
import "./App.css";
import Home from "./Pages/home";
import WhatWeDo from "./Pages/WhatWeDo.jsx";
import Gallery from "./Pages/Gallery.jsx";
import Contact from "./Pages/Contact.jsx";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const closeMenu = () => setMenuOpen(false);

  return (
    <div>
      {/* Navbar with hamburger */}
      <nav>
        <img src={logo} alt="Dopamine Designs Logo" className="logo" />

        {/* Desktop navigation */}
        <ul className="nav-links">
          <li>
            <Link to="/" onClick={closeMenu}>
              <button>Home</button>
            </Link>
          </li>
          <li>
            <Link to="/what-we-do" onClick={closeMenu}>
              <button>What We Do</button>
            </Link>
          </li>
          <li>
            <Link to="/gallery" onClick={closeMenu}>
              <button>Gallery</button>
            </Link>
          </li>
          <li>
            <Link to="/contact" onClick={closeMenu}>
              <button>Contact</button>
            </Link>
          </li>
        </ul>

        {/* Hamburger button (visible only on mobile) */}
        <button
          className={`hamburger ${menuOpen ? "active" : ""}`}
          onClick={toggleMenu}
          aria-label="Menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </nav>

      {/* Mobile dropdown menu */}
      <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
        <Link to="/" onClick={closeMenu}>
          <button>Home</button>
        </Link>
        <Link to="/what-we-do" onClick={closeMenu}>
          <button>What We Do</button>
        </Link>
        <Link to="/gallery" onClick={closeMenu}>
          <button>Gallery</button>
        </Link>
        <Link to="/contact" onClick={closeMenu}>
          <button>Contact</button>
        </Link>
      </div>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/what-we-do" element={<WhatWeDo />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <footer>
        <div className="footer">
          <div>
            <h2>Kgomotso Msimango</h2>
            <p>Founder & Lead Consultant</p>
            <p>Email: Kgomotso@kfmconsulting.com</p>
            <p>083 682 1039</p>
          </div>
          <div>
            <img src={logo} alt="Dopamine Designs Logo" className="logo" />
          </div>
        </div>
        <div className="copyright">
          <p>© Copyright 2026. Made by Dopamine Designs</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
