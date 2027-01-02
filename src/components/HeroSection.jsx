import {
  ArrowUpRight,
  Award,
  MapPin,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { QUICK_CONDITIONS, SITE_CONFIG } from '../data/physioData';

export default function HeroSection({
  selectedCondition,
  onSelectCondition,
  onBookClick,
}) {
  return (
    <>
      <section id="top" className="hero-editorial">
        <img
          src="/images/nordic-hero.jpg"
          alt="Calm sunlit physiotherapy studio session"
          className="hero-bg-image"
        />
        <div className="hero-scrim" aria-hidden="true" />

        <div className="container hero-editorial-inner">
          <div className="hero-top-caption">
      
            <br />
           
          </div>

          <div className="hero-bottom-block">
            <h1 className="hero-editorial-title">
              Physiotherapeutic
              <br />
              Treatments
            </h1>

            <div className="hero-editorial-row">
              {/* <p className="hero-editorial-sub">
                Home visits from ₹999
                 <br />
                online video consultations (₹499), and free inquiry callbacks (₹0).
              </p> */}

              <div className="hero-cta-group">
                <button
                  type="button"
                  onClick={() => onBookClick('Home Visit — Standard Plan (₹999/session)')}
                  className="hero-pill-btn"
                >
                  Book Appointment
                </button>
                <button
                  type="button"
                  aria-label="Jump to pricing plans"
                  onClick={() => {
                    const el = document.getElementById('pricing');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="hero-circle-arrow"
                >
                  <ArrowUpRight size={20} strokeWidth={1.8} />
                </button>
              </div>
            </div>

            <div className="hero-quick-conditions">
              <span className="hero-quick-label">Quick-select your concern:</span>
              <div className="hero-quick-pills">
                {QUICK_CONDITIONS.slice(0, 5).map((cond) => (
                  <button
                    key={cond}
                    type="button"
                    className={`hero-glass-pill ${selectedCondition === cond ? 'active' : ''}`}
                    onClick={() => onSelectCondition(cond)}
                  >
                    {cond}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="trust-strip" aria-label="Service Highlights">
        <div className="container trust-grid">
          <div className="trust-item">
            <div className="trust-icon-box">
              <Award size={22} />
            </div>
            <div>
              <div className="trust-value">Home visits from ₹999</div>
              <div className="trust-label">Per session • Therapist travel included</div>
            </div>
          </div>

          <div className="trust-item">
            <div className="trust-icon-box">
              <ShieldCheck size={22} />
            </div>
            <div>
              <div className="trust-value">No Referral Needed</div>
              <div className="trust-label">Zero advance payment to submit a request</div>
            </div>
          </div>

          <div className="trust-item">
            <div className="trust-icon-box">
              <Sparkles size={22} />
            </div>
            <div>
              <div className="trust-value">Clinical Modalities</div>
              <div className="trust-label">IFT, Ultrasound, Cupping, Dry Needling &amp; More</div>
            </div>
          </div>

          <div className="trust-item">
            <div className="trust-icon-box">
              <MapPin size={22} />
            </div>
            <div>
              <div className="trust-value">6 Delhi NCR Regions</div>
              <div className="trust-label">Delhi, Gurgaon, Noida, Gr. Noida, Ghaziabad, Faridabad</div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
