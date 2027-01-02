import React from 'react';
import { Link } from 'react-router-dom';
import { FOUR_WEEK_ESTIMATES } from '../data/siteData.js';

export default function PricingPage({ onOpenBooking }) {
  return (
    <main>
      <section className="sessions-page-hero">
        <div className="container">
          <Link to="/#pricing" className="back-home-link">
            ← Back to pricing plans
          </Link>
          <div className="section-eyebrow">4-Week Home Visit Estimates</div>
          <h1 className="section-title">
            Simple, honest
            <br />
            <em>monthly totals.</em>
          </h1>
          <p className="sessions-hero-copy">
            These are simple multiplications (<strong>per-session price × number of sessions</strong>),{' '}
            <strong>not discounted packages</strong> — so you can plan your recovery clearly with zero guesswork.
          </p>
        </div>
      </section>

      <section className="pricing section-bordered" style={{ background: 'var(--linen)' }}>
        <div className="container">
          <div className="pricing-table-wrap reveal">
            <table className="pricing-table" aria-label="4-week home visit cost breakdown">
              <thead>
                <tr>
                  <th>Frequency (4 Weeks)</th>
                  <th>
                    <span className="th-plan">Standard Plan</span>
                    <span className="th-rate">₹999 / session</span>
                  </th>
                  <th className="th-featured">
                    <span className="th-plan">Advanced Plan</span>
                    <span className="th-rate">₹1,299 / session</span>
                  </th>
                  <th>
                    <span className="th-plan">Premium Plan</span>
                    <span className="th-rate">₹1,699 / session</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {FOUR_WEEK_ESTIMATES.map((row) => (
                  <tr key={row.freq}>
                    <td className="td-freq">
                      <strong>{row.freq}</strong>
                      <span>{row.sessions}</span>
                    </td>
                    <td className="td-price">{row.standard}</td>
                    <td className="td-price td-featured">{row.advanced}</td>
                    <td className="td-price">{row.premium}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="pricing-note reveal">
            <strong>Please note:</strong> All figures above are straightforward multiplications (
            <em>per-session rate × total sessions</em>) and are not discounted packages. Session frequency is always tailored gently to your comfort and goals.
          </p>

          <div className="services-more-row reveal">
            <button type="button" className="btn btn-primary" onClick={() => onOpenBooking()}>
              Book a Home Visit →
            </button>
          </div>
        </div>
      </section>

      <section className="closing-cta">
        <div className="container closing-inner reveal">
          <div className="section-eyebrow">Questions?</div>
          <h2>
            We’ll help you choose
            <br />
            <em>the gentlest pace.</em>
          </h2>
          <div className="closing-actions">
            <button type="button" className="btn btn-primary" onClick={() => onOpenBooking()}>
              Book Your First Session →
            </button>
            <Link to="/sessions" className="btn btn-quiet">
              Explore all 8 sessions
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
