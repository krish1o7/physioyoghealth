import { useState } from 'react';
import {
  Activity,
  ArrowRight,
  Bone,
  Brain,
  CheckCircle2,
  HeartPulse,
  Home,
  ShieldCheck,
  Smile,
  Stethoscope,
  Users,
  X,
  Zap,
} from 'lucide-react';
import { SERVICES } from '../data/physioData';

const ICON_MAP = {
  Activity,
  Bone,
  ShieldCheck,
  Brain,
  HeartPulse,
  Users,
  Zap,
  Smile,
};

const MODALITIES = [
  'IFT & Therapeutic Ultrasound',
  'Cupping Therapy',
  'Kinesio Taping',
  'Dry Needling',
  'IASTM',
  'Mulligan Techniques',
];

export default function ServicesSection({ onSelectServiceForBooking }) {
  const [activeService, setActiveService] = useState(null);

  return (
    <>
      <section id="services" className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Services Covered</span>
            <h2 className="section-title">Comprehensive Physiotherapy Tailored to Your Recovery</h2>
            <p className="section-subtitle">
              From arthritis and slip disc relief to post-surgery and neurological rehabilitation,
              every care plan starts with an individual functional assessment.
            </p>
          </div>

          <div className="services-grid">
            {SERVICES.map((service) => {
              const IconComponent = ICON_MAP[service.iconName] || Activity;
              return (
                <article key={service.id} className="service-card">
                  <div className="service-top">
                    <div className="service-icon">
                      <IconComponent size={24} />
                    </div>
                  </div>
                  <h3 className="service-title">{service.title}</h3>
                  <p className="service-desc">{service.shortDesc}</p>
                  <button
                    type="button"
                    className="service-link"
                    onClick={() => setActiveService(service)}
                  >
                    View treatment details
                    <ArrowRight size={16} />
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container split-grid">
          <div className="split-image">
            <img
              src="/images/physio-care.jpg"
              alt="Physiotherapist providing gentle shoulder rehabilitation at home with portable kit"
            />
          </div>

          <div>
            <span className="eyebrow">Home, Online &amp; Clinic Care</span>
            <h2 className="section-title">Structured Rehabilitation Matched to Your Setting</h2>
            <p className="section-subtitle">
              Whether you need hands-on therapy at home, a remote Google Meet consultation (₹499),
              or an in-clinic appointment in Greater Noida West, we guide you to the right next step.
            </p>

            <div className="feature-list">
              <div className="feature-row">
                <div className="feature-row-icon">
                  <Home size={18} />
                </div>
                <div>
                  <h4>Doorstep Home Visits (8:00 AM – 10:00 PM)</h4>
                  <p>
                    Available 7 days a week across listed Delhi NCR areas with same-day visits
                    subject to availability and route confirmation.
                  </p>
                </div>
              </div>

              <div className="feature-row">
                <div className="feature-row-icon">
                  <Stethoscope size={18} />
                </div>
                <div>
                  <h4>Assessment-Guided Session Plans</h4>
                  <p>
                    Your physiotherapist recommends the appropriate plan and session frequency after
                    evaluating your condition and goals.
                  </p>
                </div>
              </div>

              <div className="feature-row">
                <div className="feature-row-icon">
                  <ShieldCheck size={18} />
                </div>
                <div>
                  <h4>In-Clinic Option in Greater Noida West</h4>
                  <p>
                    Open daily from 9:00 AM – 8:00 PM. Submit a clinic inquiry via our form so the
                    team can confirm appointment availability and clinic fees.
                  </p>
                </div>
              </div>
            </div>

            <div className="modalities-bar">
              <strong>Clinic &amp; Specialist Modalities Available:</strong>
              <div className="modalities-list">
                {MODALITIES.map((mod) => (
                  <span key={mod} className="modality-chip">
                    {mod}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {activeService && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
          onClick={() => setActiveService(null)}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close"
              aria-label="Close service details"
              onClick={() => setActiveService(null)}
            >
              <X size={18} />
            </button>
            {activeService.tag && <span className="eyebrow">{activeService.tag}</span>}
            <h3 id="service-modal-title" style={{ fontSize: '1.5rem', marginBottom: '10px' }}>
              {activeService.title}
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.96rem', marginBottom: '12px' }}>
              {activeService.shortDesc}
            </p>
            <p style={{ fontSize: '0.88rem', color: 'var(--teal-700)', fontWeight: 600, marginBottom: '6px' }}>
              Covers: {activeService.idealFor}
            </p>
            <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)', fontWeight: 600 }}>
              Suggested plan: {activeService.recommendedPlan} (final plan confirmed after assessment)
            </p>

            <ul className="modal-list">
              {activeService.highlights.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={18} color="#2E524C" style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  const title = activeService.title;
                  setActiveService(null);
                  onSelectServiceForBooking(title);
                }}
              >
                Request Assessment for This Concern
              </button>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => setActiveService(null)}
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
