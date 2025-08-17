import React from "react";
import "./footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* About Section */}
        <div className="footer-about">
          <p>
            At <span className="brand">Vizionexl</span>, we empower businesses with
            end-to-end technology solutions — Whether you're a startup or an
            enterprise, we provide scalable, secure, and high-performing digital
            products tailored to your goals.
          </p>
          <p>
            Our team of expert developers, ethical hackers, marketers, and
            trainers ensure every project is future-ready and result-driven.
          </p>
        </div>

        {/* Contact Details */}
        <div className="footer-section">
          <h3>Contact Details</h3>
          <p>📧 vizionexlpvtltd@gmail.com</p>
          <p>🌐 www.vizionexltechnologies.in</p>
          <p>
            📍 Opp Hanamashetty Tyres Shop, Gurukul Road, Vijayapura – 586101,
            Karnataka, India
          </p>
          <a
            href="https://maps.google.com"
            target="_blank"
            rel="noreferrer"
            className="map-link"
          >
            View on Google Maps
          </a>
          <p>📞 +91 6362789427</p>
        </div>

        {/* Information */}
        <div className="footer-section">
          <h3>Information</h3>
          <ul>
            <li><a href="#">Home</a></li>
            <li><a href="#">Who are we</a></li>
            <li><a href="#">What we do</a></li>
            <li><a href="#">Our Projects</a></li>
            <li><a href="#">Consult Us</a></li>
            <li><a href="#">Career</a></li>
          </ul>
        </div>

        {/* Social */}
        <div className="footer-section">
          <h3>Social</h3>
          <div className="social-links">
            <a href="#">LinkedIn</a>
            <a href="#">Facebook</a>
            <a href="#">Instagram</a>
            <a href="#">GitHub</a>
          </div>
        </div>
      </div>

      <hr />
      <div className="footer-bottom">
        <p>
          All Rights Reserved. © 2025 Website designed and developed by{" "}
          <span className="brand">Vizionexl</span>.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
