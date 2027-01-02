import React from 'react';
import { Link } from 'react-router-dom';
import { SESSIONS } from '../data/siteData.js';
import SessionCard from '../components/SessionCard.jsx';

export default function SessionsPage({ onOpenBooking }) {
  return (
    <main>
      <section className="sessions-page-hero">
        <div className="container">
          <Link to="/#services" className="back-home-link">
            ← Back to home
          </Link>
          <div className="section-eyebrow">Care &amp; Sessions Directory</div>
          <h1 className="section-title">
            Every treatment, shaped
            <br />
            <em>around your comfort.</em>
          </h1>
          <p className="sessions-hero-copy">
            Explore our full range of physiotherapy and home care programs. Each card includes a clean photo frame ready for you to add your own studio or treatment image.
          </p>
        </div>
      </section>

      <section className="services section-bordered">
        <div className="container">
          <div className="services-grid services-grid-4">
            {SESSIONS.map((session) => (
              <SessionCard
                key={session.id}
                session={session}
                compact
                onBook={onOpenBooking}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="closing-cta">
        <div className="container closing-inner reveal">
          <div className="section-eyebrow">Begin gently</div>
          <h2>
            Not sure which session
            <br />
            <em>feels right for you?</em>
          </h2>
          <div className="closing-actions">
            <button type="button" className="btn btn-primary" onClick={() => onOpenBooking()}>
              Book Your First Session →
            </button>
            <Link to="/#checkin" className="btn btn-quiet">
              Take the 3-question check-in
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
