import { Routes, Route, Link } from "react-router-dom";
import logo from "./assets/dopamine2.png";
import name from "./assets/name.png";
import "./App.css";
import Home from "./Pages/home";
import WhatWeDo from "./Pages/WhatWeDo.jsx";
import Gallery from "./Pages/Gallery.jsx";
import Contact from "./Pages/Contact.jsx";

function App() {
  return (
    <div>
      <nav>
        <img src={logo} alt="Dopamine Designs Logo" className="logo" />
        <ul>
          <li>
            <Link to="/">
              <button>Home</button>
            </Link>
          </li>
          <li>
            <Link to="/what-we-do">
              <button>What We Do</button>
            </Link>
          </li>
          <li>
            <Link to="/gallery ">
              <button>Gallery</button>
            </Link>
          </li>
          <li>
            <Link to="/contact">
              <button>Contact</button>
            </Link>
          </li>
        </ul>
      </nav>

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
