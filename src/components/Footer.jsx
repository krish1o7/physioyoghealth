import React from 'react';
import { Link } from 'react-router-dom';
import BrandLogo from './BrandLogo.jsx';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <BrandLogo className="footer-brand" />
          <p className="footer-note">
            Calm, evidence-based physiotherapy &amp; home care.
            <br />
            Unhurried sessions for lasting ease.
          </p>
        </div>

        <div className="footer-col">
          <h5>Explore</h5>
          <Link to="/#approach">Our Philosophy</Link>
          <Link to="/#study">Body Alignment Study</Link>
          <Link to="/sessions">All Sessions</Link>
          <Link to="/pricing">Pricing &amp; Plans</Link>
          <Link to="/blog">Journal &amp; Guides</Link>
        </div>

        <div className="footer-col">
          <h5>Studio</h5>
          <p>
            A-65 GF Block A, Brij Vihar
            <br />
            Surya Nagar, Ghaziabad
          </p>
          <p>Mon–Sat · 08:00 – 19:00</p>
          <a href="mailto:hello@physioyoghealth.com">hello@physioyoghealth.com</a>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>© 2026 Physioyoghealth — Physio &amp; Home Care</span>
        <span>Unhurried care · Always one-on-one</span>
      </div>
    </footer>
  );
}
