import { Activity, CalendarCheck, Clock, MapPin, MessageSquare, PhoneCall } from 'lucide-react';
import { SITE_CONFIG } from '../data/physioData';

export default function Footer({ onBookClick, onOpenAssistant }) {
  return (
    <>
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <div className="brand-logo" style={{ marginBottom: 14 }}>
                <div className="brand-mark">
                  <Activity size={20} />
                </div>
                <div className="brand-text-wrap">
                  <span className="brand-name" style={{ color: '#fff' }}>
                    {SITE_CONFIG.brandPrefix}
                    <span>{SITE_CONFIG.brandAccent}</span>
                  </span>
                  <span className="brand-tag" style={{ color: '#DCE3D9' }}>
                    {SITE_CONFIG.brandTagline}
                  </span>
                </div>
              </div>
              <p style={{ fontSize: '0.9rem', color: '#DCE3D9', maxWidth: 320 }}>
                Home visits across Delhi NCR, Google Meet video consultations, and daily in-clinic
                physiotherapy in Greater Noida West.
              </p>
            </div>

            <div>
              <h4>Quick Links</h4>
              <ul className="footer-links">
                <li>
                  <a href="#services">Services Covered</a>
                </li>
                <li>
                  <a href="#how-it-works">How Booking Works</a>
                </li>
                <li>
                  <a href="#pricing">Per-Session Pricing</a>
                </li>
                <li>
                  <a href="#team">Clinician Tiers</a>
                </li>
                <li>
                  <a href="#areas">NCR Service Areas</a>
                </li>
                <li>
                  <a href="#faq">FAQs</a>
                </li>
              </ul>
            </div>

            <div>
              <h4>Services Covered</h4>
              <ul className="footer-links">
                <li>
                  <a href="#services">Knee &amp; Joint Pain</a>
                </li>
                <li>
                  <a href="#services">Back &amp; Neck Pain</a>
                </li>
                <li>
                  <a href="#services">Neurological Rehabilitation</a>
                </li>
                <li>
                  <a href="#services">Post-Surgery Recovery</a>
                </li>
                <li>
                  <a href="#services">Fall Prevention &amp; Senior Care</a>
                </li>
                <li>
                  <a href="#services">Sports &amp; Children’s Therapy</a>
                </li>
              </ul>
            </div>

            <div>
              <h4>Operating Hours &amp; Coverage</h4>
              <ul className="footer-links">
                <li style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                  <Clock size={15} style={{ marginTop: 4, flexShrink: 0 }} />
                  <span>Home Visits: {SITE_CONFIG.hours}</span>
                </li>
                <li style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                  <Clock size={15} style={{ marginTop: 4, flexShrink: 0 }} />
                  <span>Clinic (Greater Noida West): {SITE_CONFIG.clinicHours}</span>
                </li>
                <li style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                  <MapPin size={15} style={{ marginTop: 4, flexShrink: 0 }} />
                  <span>{SITE_CONFIG.coverageSummary}</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer-disclaimer">
            <p>
              <strong>Booking &amp; Medical Disclaimer:</strong> Information on this website is
              educational and does not replace an individual clinical assessment. Submitting a
              request does not confirm a slot or collect payment; final plan, timing, therapist
              match, and route are confirmed by the care team.
            </p>
            <p>© {new Date().getFullYear()} {SITE_CONFIG.brandName}. All rights reserved.</p>
          </div>
        </div>
      </footer>

      <div className="mobile-sticky-bar" aria-label="Quick mobile actions">
        <button
          type="button"
          className="mobile-sticky-btn"
          style={{ background: '#C3CEC0', color: '#2E524C' }}
          onClick={() => onBookClick('Free Consultation Callback (₹0)')}
        >
          <PhoneCall size={15} />
          Callback ₹0
        </button>
        <button
          type="button"
          className="mobile-sticky-btn"
          style={{ background: '#DCE3D9', color: '#213D38' }}
          onClick={onOpenAssistant}
        >
          <MessageSquare size={15} />
          Assistant
        </button>
        <button
          type="button"
          className="mobile-sticky-btn"
          style={{ background: '#2E524C', color: '#fff' }}
          onClick={() => onBookClick('Home Visit — Standard Plan (₹999/session)')}
        >
          <CalendarCheck size={15} />
          Book Visit
        </button>
      </div>
    </>
  );
}
