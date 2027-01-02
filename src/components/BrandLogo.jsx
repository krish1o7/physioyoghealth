import React from 'react';
import { Link } from 'react-router-dom';

export default function BrandLogo({ className = '' }) {
  return (
    <Link to="/" className={`brand ${className}`} aria-label="Physioyoghealth Home">
      <svg
        className="brand-mark"
        width="28"
        height="32"
        viewBox="0 0 28 32"
        fill="none"
        aria-hidden="true"
      >
        <line x1="14" y1="3" x2="14" y2="29" stroke="#9A9B94" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M8.5 7.5C11.2 9.5 16.8 9.5 19.5 7.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        <path d="M5.5 12.2C9.8 14.8 18.2 14.8 22.5 12.2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        <path d="M7.5 17C10.8 19.2 17.2 19.2 20.5 17" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        <path d="M9.8 21.8C12 23.4 16 23.4 18.2 21.8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
      <span className="brand-stack">
        <span className="brand-name">Physioyoghealth</span>
        <span className="brand-tagline">Physio &amp; Home Care</span>
      </span>
    </Link>
  );
}
