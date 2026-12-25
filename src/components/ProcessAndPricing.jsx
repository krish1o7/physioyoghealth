import {
  Activity,
  ArrowRight,
  Calendar,
  Check,
  ClipboardCheck,
  FileText,
  Info,
  Sparkles,
  Trophy,
} from 'lucide-react';
import {
  ADDITIONAL_OPTIONS,
  HOW_IT_WORKS,
  MONTHLY_EXAMPLES,
  PRICING_PLANS,
} from '../data/physioData';

const STEP_ICON_MAP = {
  Calendar,
  ClipboardCheck,
  FileText,
  Activity,
  Trophy,
};

export default function ProcessAndPricing({ onSelectPlan }) {
  return (
    <>
      <section id="how-it-works" className="section journey-section">
        <div className="container">
          <div className="section-header" style={{ marginBottom: 56 }}>
            <div className="journey-eyebrow">
              <Sparkles size={15} />
              <span>Your Healing Journey</span>
            </div>
            <h2 className="section-title journey-title">
              5 Steps to a <span>Clear Recovery Plan</span>
            </h2>
            <p className="section-subtitle">
              Our process turns symptoms into a practical plan, then builds mobility, strength, and
              confidence step by step.
            </p>
          </div>

          <div className="journey-timeline">
            <div className="journey-line" aria-hidden="true" />
            {HOW_IT_WORKS.map((item) => {
              const IconComponent = STEP_ICON_MAP[item.iconName] || Activity;
              return (
                <div key={item.step} className="journey-step">
                  <div className="journey-node-wrap">
                    <div className={`journey-circle ${item.featured ? 'featured' : ''}`}>
                      <IconComponent size={24} strokeWidth={1.85} />
                    </div>
                    <span className="journey-num-badge">{item.step}</span>
                  </div>
                  <h3 className="journey-step-title">{item.title}</h3>
                  <p className="journey-step-desc">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="pricing" className="section section-alt">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Transparent Per-Session Pricing</span>
            <h2 className="section-title">Home-Visit Plans — Therapist Travel Included</h2>
            <p className="section-subtitle">
              All home-visit rates are per session (not per hour), include therapist travel, and are
              identical across every listed Delhi NCR area. No multi-session package discounts apply.
            </p>
          </div>

          <div className="pricing-grid">
            {PRICING_PLANS.map((plan) => (
              <article
                key={plan.id}
                className={`pricing-card ${plan.popular ? 'popular' : ''}`}
              >
                <span className="plan-badge">{plan.badge}</span>
                <h3 className="plan-name">{plan.name}</h3>
                <p className="plan-desc">{plan.description}</p>

                <div className="plan-price-row">
                  <span className="plan-price">₹{plan.price.toLocaleString('en-IN')}</span>
                  <span className="plan-unit">/ session</span>
                </div>
                <div className="plan-duration">
                  {plan.duration} • Travel included
                </div>

                <ul className="plan-features">
                  {plan.features.map((feat) => (
                    <li key={feat}>
                      <Check size={17} color="#2E524C" style={{ flexShrink: 0, marginTop: 3 }} />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  className={`btn ${plan.popular ? 'btn-primary' : 'btn-outline'}`}
                  onClick={() =>
                    onSelectPlan(`${plan.name} (₹${plan.price.toLocaleString('en-IN')}/session)`)
                  }
                >
                  Request {plan.name.replace('Home Visit — ', '')}
                  <ArrowRight size={16} />
                </button>
              </article>
            ))}
          </div>

          {/* Callback, Online & Clinic Options */}
          <div className="extra-options-grid">
            {ADDITIONAL_OPTIONS.map((opt) => (
              <article key={opt.id} className="extra-option-card">
                <div className="extra-option-top">
                  <div>
                    <div className="extra-option-sub">{opt.subtitle}</div>
                    <h3>{opt.title}</h3>
                  </div>
                  <span className="extra-option-price">{opt.priceLabel}</span>
                </div>
                <p>{opt.description}</p>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => onSelectPlan(opt.visitType, true)}
                >
                  {opt.cta}
                  <ArrowRight size={15} />
                </button>
              </article>
            ))}
          </div>

          {/* Monthly Cost Examples */}
          <div className="monthly-box">
            <div className="monthly-header">
              <div>
                <h3>Monthly Home-Visit Cost Examples (4 Weeks)</h3>
                <p>
                  Straightforward calculations (<strong>per-session rate × total sessions</strong>) —
                  these are cost examples, <strong>not discounted packages</strong>. Final frequency
                  is confirmed after your clinical assessment.
                </p>
              </div>
              <span className="monthly-note-pill">
                <Info size={15} />
                No Package Discounts
              </span>
            </div>

            <div className="monthly-table-wrap">
              <table className="monthly-table">
                <thead>
                  <tr>
                    <th>Weekly Frequency</th>
                    <th>Total Sessions (4 Wks)</th>
                    <th>Standard (₹999)</th>
                    <th>Advanced (₹1,299)</th>
                    <th>Premium (₹1,699)</th>
                  </tr>
                </thead>
                <tbody>
                  {MONTHLY_EXAMPLES.map((row) => (
                    <tr key={row.frequency}>
                      <td><strong>{row.frequency}</strong></td>
                      <td>{row.sessions} sessions</td>
                      <td>₹{row.standard.toLocaleString('en-IN')}</td>
                      <td>₹{row.advanced.toLocaleString('en-IN')}</td>
                      <td>₹{row.premium.toLocaleString('en-IN')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
