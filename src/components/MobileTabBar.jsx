import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function MobileTabBar({ onOpenBooking }) {
  const { pathname } = useLocation();

  return (
    <nav className="mobile-tab-bar" aria-label="Mobile navigation">
      <Link to="/" className={`tab-link${pathname === '/' ? ' active' : ''}`}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z" />
        </svg>
        <span>Home</span>
      </Link>
      <Link to="/#study" className="tab-link">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="5" r="2.5" />
          <path d="M12 8v6M8 12h8M9.5 21l2.5-7 2.5 7" />
        </svg>
        <span>Study</span>
      </Link>
      <Link to="/sessions" className={`tab-link${pathname === '/sessions' ? ' active' : ''}`}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="4" y="4" width="16" height="16" rx="2" />
          <path d="M8 12h8M12 8v8" />
        </svg>
        <span>Care</span>
      </Link>
      <Link to="/pricing" className={`tab-link${pathname === '/pricing' ? ' active' : ''}`}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
        </svg>
        <span>Pricing</span>
      </Link>
      <button type="button" className="tab-link" onClick={() => onOpenBooking()}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="4" width="18" height="17" rx="2" />
          <path d="M16 2v4M8 2v4M3 10h18" />
        </svg>
        <span>Book</span>
      </button>
    </nav>
  );
}
