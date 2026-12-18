
import { Link, NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="sar-navbar">
      <div className="sar-navbar-inner">

        <Link to="/" className="sar-logo">
          SAR<span>TEST</span>
          <small>FINE DINING EXPERIENCE</small>
        </Link>

        <div className="sar-nav-links">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/about">Our Story</NavLink>
          <NavLink to="/menu">Menu</NavLink>
          <NavLink to="/gallery">Gallery</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </div>

        <Link to="/contact" className="sar-book-btn">
          RESERVE A TABLE <i className="bi bi-arrow-up-right"></i>
        </Link>

      </div>
    </nav>
  );
}

export default Navbar;
