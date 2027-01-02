import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import BrandLogo from './BrandLogo.jsx';
import { THEMES } from '../data/siteData.js';

export default function Header({ theme, onThemeChange, onOpenBreathe, onOpenBooking }) {
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`site-header${scrolled ? ' scrolled' : ''}`} id="siteHeader">
      <BrandLogo />

      <nav className="desktop-nav" aria-label="Primary navigation">
        <Link to="/#approach">Approach</Link>
        <Link to="/#study">Body Map</Link>
        <Link
          to="/sessions"
          style={pathname === '/sessions' ? { color: 'var(--sage-deep)', fontWeight: 600 } : undefined}
        >
          Sessions
        </Link>
        <Link
          to="/pricing"
          style={pathname === '/pricing' ? { color: 'var(--sage-deep)', fontWeight: 600 } : undefined}
        >
          Pricing
        </Link>
        <Link
          to="/blog"
          style={pathname.startsWith('/blog') ? { color: 'var(--sage-deep)', fontWeight: 600 } : undefined}
        >
          Journal
        </Link>
        <Link to="/#faq">FAQ</Link>
      </nav>

      <div className="header-actions">
        <div className="theme-switcher" role="group" aria-label="Switch pastel theme">
          {THEMES.map((t) => (
            <button
              key={t.id}
              type="button"
              className={`theme-swatch${theme === t.id ? ' active' : ''}`}
              title={t.label}
              aria-label={`${t.label} theme`}
              aria-pressed={theme === t.id}
              style={{ '--sw': t.color }}
              onClick={() => onThemeChange(t.id)}
            />
          ))}
        </div>
        <button
          type="button"
          className="breathe-trigger"
          onClick={onOpenBreathe}
          aria-label="Open guided breathing exercise"
        >
          <span className="breathe-dot" aria-hidden="true" />
          <span>Breathe</span>
        </button>
        <button type="button" className="btn-header" onClick={() => onOpenBooking()}>
          Book Session
        </button>
      </div>
    </header>
  );
}
