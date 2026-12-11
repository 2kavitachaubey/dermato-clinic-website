import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import "./Header.css";
import Button from "./Button";
import FlowerIcon from "./FlowerIcon";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo" onClick={closeMenu}>
          <img src="/images/five-petal-flower.png" alt="" />
          <span>Dermato</span>
        </Link>
        <nav className={menuOpen ? "nav open" : "nav"}>
          <NavLink to="/" onClick={closeMenu}>
            Home
          </NavLink>
          <NavLink to="/about" onClick={closeMenu}>
            About
          </NavLink>
          <NavLink to="/services" onClick={closeMenu}>
            Service
          </NavLink>
          <NavLink to="/blogs" onClick={closeMenu}>
            Blogs
          </NavLink>
          <NavLink to="/contact" onClick={closeMenu}>
            Contact
          </NavLink>
        </nav>
        <Button
          to="/appointment"
          variant="light"
          className="header-btn flower-hover"
        >
          <FlowerIcon size={28} />
          Book Appointment
        </Button>

        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>
    </header>
  );
};

export default Header;
