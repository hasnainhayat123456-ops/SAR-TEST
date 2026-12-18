
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="sar-footer">
      <div className="container">

        <div className="row gy-4 py-5">

          <div className="col-lg-4">
            <h2 className="sar-footer-logo">
              SAR<span>TEST</span>
            </h2>
            <p className="sar-footer-desc">
              Discover an unforgettable dining experience.
              Exquisite flavours, elegant atmosphere and
              exceptional hospitality.
            </p>

            <div className="sar-socials">
              <a href="#facebook"><i className="bi bi-facebook"></i></a>
              <a href="#instagram"><i className="bi bi-instagram"></i></a>
              <a href="#whatsapp"><i className="bi bi-whatsapp"></i></a>
            </div>
          </div>

          <div className="col-6 col-lg-2">
            <h5>Explore</h5>
            <Link to="/">Home</Link>
            <Link to="/about">Our Story</Link>
            <Link to="/menu">Our Menu</Link>
            <Link to="/gallery">Gallery</Link>
            <Link to="/contact">Contact</Link>
          </div>

          <div className="col-6 col-lg-3">
            <h5>Opening Hours</h5>
            <p>Monday – Friday</p>
            <span>12:00 PM – 11:00 PM</span>
            <p className="mt-3">Saturday – Sunday</p>
            <span>01:00 PM – 12:00 AM</span>
          </div>

          <div className="col-lg-3">
            <h5>Contact Us</h5>
            <p><i className="bi bi-geo-alt me-2"></i>Karachi, Pakistan</p>
            <p><i className="bi bi-telephone me-2"></i>+92 300 1234567</p>
            <p><i className="bi bi-envelope me-2"></i>info@sartest.com</p>
          </div>

        </div>

        <div className="sar-footer-bottom">
          <p>© 2026 SAR TEST. All Rights Reserved.</p>
          <p>CRAFTED WITH PASSION <span>✦</span></p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
