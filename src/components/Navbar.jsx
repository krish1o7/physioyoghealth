import { useEffect, useState } from 'react';
import { Menu, PhoneCall, X } from 'lucide-react';
import { SITE_CONFIG } from '../data/physioData';

export default function Navbar({ onBookClick }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    { label: 'Services', href: '#services' },
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Care Tiers', href: '#team' },
    { label: 'Areas', href: '#areas' },
    { label: 'FAQ', href: '#faq' },
  ];

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className={`navbar-overlay ${scrolled || mobileOpen ? 'scrolled' : ''}`}>
      <div className="container navbar-inner">
        <a href="#top" className="brand-logo">
          <div className="brand-mark-minimal" aria-hidden="true">
            <svg width="26" height="32" viewBox="0 0 26 32" fill="none">
              <path d="M13 2V30" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.55" />
              <path d="M6 6C9.5 7.5 16.5 7.5 20 6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
              <path d="M5 11.5C9.5 13 16.5 13 21 11.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
              <path d="M7 17C10.5 18.2 15.5 18.2 19 17" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
              <path d="M8.5 22.5C11 23.5 15 23.5 17.5 22.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
            </svg>
          </div>
          <div className="brand-text-wrap">
            <span className="brand-name-serif">
              {SITE_CONFIG.brandName}
            </span>
            <span className="brand-sub-caps">PHYSIO &amp; HOME CARE</span>
          </div>
        </a>

        <nav className="nav-links" aria-label="Primary Navigation">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="nav-link">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            onClick={() => onBookClick('Free Consultation Callback (₹0)')}
            className="nav-callback-link"
          >
            <PhoneCall size={16} />
            <div className="nav-callback-meta">
              <span className="nav-callback-small">Free inquiry</span>
              <span className="nav-callback-bold">Callback (₹0)</span>
            </div>
          </button>
        </div>

        <button
          type="button"
          className="mobile-menu-btn"
          aria-label="Toggle navigation menu"
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <div className={`mobile-drawer ${mobileOpen ? 'open' : ''}`}>
        {navItems.map((item) => (
          <a key={item.href} href={item.href} onClick={handleLinkClick}>
            {item.label}
          </a>
        ))}
        <button
          type="button"
          className="btn btn-outline"
          onClick={() => {
            setMobileOpen(false);
            onBookClick('Free Consultation Callback (₹0)');
          }}
        >
          Request Free Callback (₹0)
        </button>
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => {
            setMobileOpen(false);
            onBookClick('Home Visit — Standard Plan (₹999/session)');
          }}
        >
          Book Appointment
        </button>
      </div>
    </header>
  );
}
