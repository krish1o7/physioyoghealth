import { useMemo, useState } from 'react';
import { BookOpen, CheckCircle2, MapPin, Search, ShieldCheck, UserCheck, X } from 'lucide-react';
import {
  CARE_STANDARDS,
  CLINICIAN_TIERS,
  RECOVERY_GUIDES,
  SERVICE_AREAS,
} from '../data/physioData';

export default function TeamAreasReviews({ onRequestTier, onSelectArea }) {
  const cities = Object.keys(SERVICE_AREAS);
  const [activeCity, setActiveCity] = useState(cities[0]);
  const [areaQuery, setAreaQuery] = useState('');
  const [activeGuide, setActiveGuide] = useState(null);

  const filteredAreas = useMemo(() => {
    const query = areaQuery.trim().toLowerCase();
    if (!query) {
      return SERVICE_AREAS[activeCity].map((area) => ({
        city: activeCity,
        area,
      }));
    }
    const matches = [];
    for (const city of cities) {
      for (const area of SERVICE_AREAS[city]) {
        if (
          area.toLowerCase().includes(query) ||
          city.toLowerCase().includes(query)
        ) {
          matches.push({ city, area });
        }
      }
    }
    return matches;
  }, [activeCity, areaQuery, cities]);

  return (
    <>
      <section id="team" className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Clinician Matching</span>
            <h2 className="section-title">Physiotherapists Matched to Your Condition</h2>
            <p className="section-subtitle">
              Our care team confirms your therapist match and route based on your pain concern,
              recovery goals, and chosen home-visit tier.
            </p>
          </div>

          <div className="team-grid">
            {CLINICIAN_TIERS.map((tier) => (
              <article key={tier.id} className="team-card">
                <div className={`avatar-circle avatar-${tier.accent}`}>
                  <ShieldCheck size={28} />
                </div>
                <h3 className="team-name">{tier.title}</h3>
                <div className="team-creds">{tier.tierLabel}</div>
                <div className="team-exp">{tier.duration}</div>
                <div className="team-spec">{tier.focus}</div>
                <p className="team-bio">{tier.desc}</p>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => onRequestTier(`${tier.title} (${tier.tierLabel})`)}
                >
                  <UserCheck size={15} />
                  Request This Tier
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="areas" className="section section-alt">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Delhi NCR Coverage</span>
            <h2 className="section-title">Home Physiotherapy Across Listed NCR Areas</h2>
            <p className="section-subtitle">
              Select your city or search your neighbourhood below. Home-visit rates are identical
              across every listed location; click any area to pre-fill your booking request.
            </p>
          </div>

          <div className="areas-box">
            <div className="city-tabs" role="tablist" aria-label="Cities served">
              {cities.map((city) => (
                <button
                  key={city}
                  type="button"
                  role="tab"
                  aria-selected={activeCity === city && !areaQuery}
                  className={`city-tab ${activeCity === city && !areaQuery ? 'active' : ''}`}
                  onClick={() => {
                    setAreaQuery('');
                    setActiveCity(city);
                  }}
                >
                  {city}
                </button>
              ))}
            </div>

            <div className="areas-search-row">
              <Search size={18} color="#5C706B" />
              <input
                type="text"
                className="area-search-input"
                placeholder="Search your neighbourhood (e.g., Saket, Sector 76, Indirapuram, DLF)..."
                value={areaQuery}
                onChange={(e) => setAreaQuery(e.target.value)}
                aria-label="Search neighbourhood"
              />
              {areaQuery && (
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => setAreaQuery('')}
                >
                  Clear
                </button>
              )}
            </div>

            <div className="area-pills-grid">
              {filteredAreas.length > 0 ? (
                filteredAreas.map(({ city, area }) => (
                  <button
                    key={`${city}-${area}`}
                    type="button"
                    className="area-pill"
                    onClick={() => onSelectArea(`${area}, ${city}`)}
                  >
                    <MapPin size={14} />
                    <span>
                      {area}
                      {areaQuery ? ` (${city})` : ''}
                    </span>
                  </button>
                ))
              ) : (
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem' }}>
                  Don’t see your exact sector?{' '}
                  <a
                    href="#book"
                    style={{ color: 'var(--teal-600)', fontWeight: 700, textDecoration: 'underline' }}
                  >
                    Share your address in the booking form
                  </a>{' '}
                  so our team can verify therapist route coverage for your location.
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="section section-tint">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Booking &amp; Care Commitments</span>
            <h2 className="section-title">Clear Pricing &amp; Transparent Confirmation</h2>
            <p className="section-subtitle">
              Every inquiry follows straightforward rules with zero hidden charges or premature
              payment collection.
            </p>
          </div>

          <div className="reviews-grid">
            {CARE_STANDARDS.map((item) => (
              <article key={item.title} className="review-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--teal-700)' }}>
                    <CheckCircle2 size={20} />
                    <strong style={{ fontSize: '1.05rem', color: 'var(--text-primary)' }}>{item.title}</strong>
                  </div>
                  <span className="review-badge">{item.badge}</span>
                </div>
                <p className="review-quote" style={{ color: 'var(--text-secondary)' }}>{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Patient Education</span>
            <h2 className="section-title">Care &amp; Planning Guides</h2>
            <p className="section-subtitle">
              Helpful overviews on starting physiotherapy, choosing between home, online, and clinic
              care, and estimating monthly visit costs.
            </p>
          </div>

          <div className="guides-grid">
            {RECOVERY_GUIDES.map((guide) => (
              <article key={guide.id} className="guide-card">
                <div className="guide-time">{guide.readTime}</div>
                <h3>{guide.title}</h3>
                <p>{guide.summary}</p>
                <button
                  type="button"
                  className="service-link"
                  onClick={() => setActiveGuide(guide)}
                >
                  <BookOpen size={15} />
                  Read guide
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {activeGuide && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="guide-modal-title"
          onClick={() => setActiveGuide(null)}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close"
              aria-label="Close guide"
              onClick={() => setActiveGuide(null)}
            >
              <X size={18} />
            </button>
            <span className="eyebrow">{activeGuide.readTime}</span>
            <h3 id="guide-modal-title" style={{ fontSize: '1.45rem', marginBottom: '14px' }}>
              {activeGuide.title}
            </h3>
            <div style={{ display: 'grid', gap: '12px', marginBottom: '22px' }}>
              {activeGuide.content.map((para, i) => (
                <p key={i} style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                  {para}
                </p>
              ))}
            </div>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <a
                href="#book"
                className="btn btn-primary"
                onClick={() => setActiveGuide(null)}
              >
                Request an Assessment
              </a>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => setActiveGuide(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
