import React from 'react';
import { Link } from 'react-router-dom';
import { APPROACH_STEPS, SESSIONS, PRICING_PLANS } from '../data/siteData.js';
import BodyStudy from '../components/BodyStudy.jsx';
import SessionCard from '../components/SessionCard.jsx';
import CheckInQuiz from '../components/CheckInQuiz.jsx';
import FaqAccordion from '../components/FaqAccordion.jsx';
import BlogCard from '../components/BlogCard.jsx';
import ReservationSection from '../components/ReservationSection.jsx';
import { BLOG_POSTS } from '../data/blogPosts.js';

export default function HomePage({ onOpenBooking, onOpenHomePlan }) {
  const featuredSessions = SESSIONS.slice(0, 4);

  return (
    <main>
      {/* 1. SPLIT-SCREEN ARCHITECTURAL HERO */}
      <section id="hero" className="hero">
        <div className="hero-media">
          <img
            src="/images/hero-studio-branded.jpg"
            alt="Sunlit minimalist Physioyoghealth physiotherapy studio with logo on plaster wall, oak treatment table, linen curtains, and olive branches"
            className="hero-img"
          />
          <div className="hero-media-caption">
            <span>Quiet Private Studio</span>
            <span>60-Minute Sessions</span>
          </div>
        </div>

        <div className="hero-content">
          <div className="hero-top-meta">
            <span>Physiotherapy &amp; Home Care</span>
            <span className="meta-dot" />
            <span>Est. 2024</span>
          </div>

          <div className="hero-center">
            <h1 className="hero-title">
              Move without tension.
              <br />
              <em>Live at ease.</em>
            </h1>
            <p className="hero-subtitle">
              An unhurried space for lasting recovery. We combine gentle hands-on physiotherapy with whole-body alignment so you feel heard, grounded, and quietly stronger.
            </p>

            <div className="hero-values" aria-label="Studio principles">
              <span>One-on-One Care</span>
              <span>Evidence-Based</span>
              <span>No Rushed Visits</span>
            </div>

            <div className="hero-ctas">
              <a href="#checkin" className="btn btn-primary">
                <span>Begin Gentle Assessment</span>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
              <button type="button" className="btn btn-quiet" onClick={() => onOpenBooking()}>
                Skip to booking →
              </button>
            </div>
          </div>

          <div className="hero-bottom-note">
            <a href="#approach" className="scroll-cue" aria-label="Scroll to our approach">
              <span className="scroll-line" aria-hidden="true" />
              <span>Scroll to explore</span>
            </a>
            <span className="studio-hours">Mon–Sat · 08:00 – 19:00</span>
          </div>
        </div>
      </section>

      {/* 2. GENTLE AMBIENT STRIP */}
      <div className="calm-ribbon" aria-hidden="true">
        <div className="ribbon-track">
          {[0, 1].map((dup) => (
            <React.Fragment key={dup}>
              <span>Alignment before exercise</span>
              <span className="ribbon-sep">·</span>
              <span>Listen to the whole body</span>
              <span className="ribbon-sep">·</span>
              <span>Small, steady steps</span>
              <span className="ribbon-sep">·</span>
              <span>Breath &amp; nervous system calm</span>
              <span className="ribbon-sep">·</span>
              <span>Structure before strength</span>
              <span className="ribbon-sep">·</span>
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* 3. APPROACH & 5-STEP CHECKERBOARD */}
      <section id="approach" className="approach section-bordered">
        <div className="container">
          <div className="approach-intro reveal">
            <div className="section-eyebrow">01 / Our Philosophy</div>
            <h2 className="section-title">
              Recovery should feel
              <br />
              <em>calm, not clinical.</em>
            </h2>
            <p className="approach-copy">
              Most clinics rush you between curtained beds and loud machines. Here, every session unfolds calmly — unhurried, attentive, and shaped around how your body actually feels today.
            </p>
          </div>

          <div className="steps-checkerboard reveal" aria-label="Five steps of our calm care philosophy">
            <article className="cb-step">
              <span className="cb-num">{APPROACH_STEPS[0].num}</span>
              <div className="cb-text">
                <h3>{APPROACH_STEPS[0].title}</h3>
                <p>{APPROACH_STEPS[0].desc}</p>
              </div>
            </article>

            <div className="cb-arrow" aria-hidden="true">
              <svg viewBox="0 0 88 88" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M16 40 H48 V24 L74 44 L48 64 V48 H16 Z" />
              </svg>
            </div>

            <article className="cb-step">
              <span className="cb-num">{APPROACH_STEPS[1].num}</span>
              <div className="cb-text">
                <h3>{APPROACH_STEPS[1].title}</h3>
                <p>{APPROACH_STEPS[1].desc}</p>
              </div>
            </article>

            <div className="cb-arrow" aria-hidden="true">
              <svg viewBox="0 0 88 88" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M16 40 H48 V24 L74 44 L48 64 V48 H16 Z" />
              </svg>
            </div>

            <article className="cb-step">
              <span className="cb-num">{APPROACH_STEPS[2].num}</span>
              <div className="cb-text">
                <h3>{APPROACH_STEPS[2].title}</h3>
                <p>{APPROACH_STEPS[2].desc}</p>
              </div>
            </article>

            <div className="cb-arrow cb-arrow-diag" aria-hidden="true">
              <svg viewBox="0 0 88 88" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M62 20 L68 26 L36 58 L46 68 L22 68 L22 44 L32 54 Z" />
              </svg>
            </div>

            <article className="cb-step">
              <span className="cb-num">{APPROACH_STEPS[3].num}</span>
              <div className="cb-text">
                <h3>{APPROACH_STEPS[3].title}</h3>
                <p>{APPROACH_STEPS[3].desc}</p>
              </div>
            </article>

            <div className="cb-arrow" aria-hidden="true">
              <svg viewBox="0 0 88 88" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M16 40 H48 V24 L74 44 L48 64 V48 H16 Z" />
              </svg>
            </div>

            <article className="cb-step">
              <span className="cb-num">{APPROACH_STEPS[4].num}</span>
              <div className="cb-text">
                <h3>{APPROACH_STEPS[4].title}</h3>
                <p>{APPROACH_STEPS[4].desc}</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE BODY ALIGNMENT STUDY */}
      <BodyStudy />

      {/* 5. CARE & SESSIONS (4 FEATURED ON HOME) */}
      <section id="services" className="services section-bordered">
        <div className="container">
          <div className="services-header reveal">
            <div>
              <div className="section-eyebrow">03 / Care &amp; Sessions</div>
              <h2 className="section-title">
                Tailored sessions for
                <br />
                <em>quiet, lasting relief.</em>
              </h2>
            </div>
            <p className="services-sub">
              Every appointment includes unhurried, one-on-one care shaped around your comfort and home recovery.
            </p>
          </div>

          <div className="services-grid">
            {featuredSessions.map((session) => (
              <SessionCard
                key={session.id}
                session={session}
                onBook={onOpenBooking}
              />
            ))}
          </div>

          <div className="services-more-row reveal">
            <Link to="/sessions" className="btn btn-primary">
              <span>View All 8 Sessions</span>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* 6. GENTLE 3-STEP CHECK-IN QUIZ */}
      <CheckInQuiz onOpenBooking={onOpenBooking} onOpenHomePlan={onOpenHomePlan} />

      {/* 7. HOME VISIT PRICING PLANS */}
      <section id="pricing" className="pricing section-bordered">
        <div className="container">
          <div className="pricing-header reveal">
            <div className="section-eyebrow">05 / Home Visit Plans</div>
            <h2 className="section-title">
              Transparent care,
              <br />
              <em>in the comfort of home.</em>
            </h2>
            <p className="pricing-sub">
              Choose the level of one-on-one physiotherapy support that best fits your recovery today.
            </p>
          </div>

          <div className="pricing-grid reveal">
            {PRICING_PLANS.map((plan) => (
              <article
                key={plan.id}
                className={`price-card${plan.featured ? ' price-card-featured' : ''}`}
              >
                {plan.badge && <span className="plan-badge">{plan.badge}</span>}
                <div className="price-top">
                  <span className="plan-label">Home Visit</span>
                  <h3 className="plan-name">{plan.name}</h3>
                  <div className="plan-cost">
                    <span className="plan-amount">{plan.price}</span>
                    <span className="plan-unit">/ session</span>
                  </div>
                  <p className="plan-duration">{plan.duration}</p>
                </div>

                <ul className="plan-features">
                  {plan.features.map((feat) => (
                    <li key={feat}>{feat}</li>
                  ))}
                </ul>

                <button
                  type="button"
                  className={`btn ${plan.btnClass} btn-full`}
                  onClick={() => onOpenBooking()}
                >
                  {plan.cta}
                </button>
              </article>
            ))}
          </div>

          <div className="services-more-row reveal">
            <Link to="/pricing" className="btn btn-primary">
              <span>View Other Prices</span>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* 8. FAQ */}
      <FaqAccordion />

      {/* 9. JOURNAL & GUIDES TEASER */}
      <section id="journal" className="blog-section section-bordered">
        <div className="container">
          <div className="services-header reveal">
            <div>
              <div className="section-eyebrow">07 / Journal &amp; Guides</div>
              <h2 className="section-title">
                Quiet reads for
                <br />
                <em>daily relief.</em>
              </h2>
            </div>
            <p className="services-sub">
              Calm, practical guides on posture, joint stiffness, and preparing for home physiotherapy.
            </p>
          </div>

          <div className="blog-grid">
            {BLOG_POSTS.slice(0, 3).map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>

          <div className="services-more-row reveal">
            <Link to="/blog" className="btn btn-primary">
              <span>View All Articles</span>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* 10. CLOSING CTA */}
      <section className="closing-cta">
        <div className="container closing-inner reveal">
          <div className="section-eyebrow">Begin gently</div>
          <h2>
            Your body doesn’t need force.
            <br />
            <em>It needs space to listen.</em>
          </h2>
          <div className="closing-actions">
            <a href="#reserve" className="btn btn-primary">
              Book Your First Session →
            </a>
            <a href="#checkin" className="btn btn-quiet">
              Take the 3-question check-in
            </a>
          </div>
        </div>
      </section>

      {/* 11. INLINE RESERVATION SECTION */}
      <ReservationSection />
    </main>
  );
}
