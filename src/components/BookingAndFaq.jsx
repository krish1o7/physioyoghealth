import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Download,
  History,
  MapPin,
  Send,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import { FAQS, QUICK_CONDITIONS, SITE_CONFIG } from '../data/physioData';

const STORAGE_KEY = 'physioyoghealth_booking_requests';

const VISIT_OPTIONS = [
  'Home Visit — Standard Plan (₹999/session)',
  'Home Visit — Advanced Plan (₹1,299/session)',
  'Home Visit — Premium Plan (₹1,699/session)',
  'Online Physiotherapy Consultation (₹499)',
  'Free Consultation Callback (₹0)',
  'In-Clinic Appointment (Confirm Availability & Fees)',
];

function loadSavedRequests() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export default function BookingAndFaq({ prefill }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    area: '',
    visitType: VISIT_OPTIONS[0],
    condition: QUICK_CONDITIONS[0],
    planOrPreference: '',
    timeSlot: 'Morning (8:00 AM – 12:00 PM)',
    notes: '',
  });
  const [submittedData, setSubmittedData] = useState(null);
  const [savedRequests, setSavedRequests] = useState(loadSavedRequests);
  const [showSaved, setShowSaved] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      condition: prefill.condition || prev.condition,
      area: prefill.area || prev.area,
      visitType: prefill.visitType || prev.visitType,
      planOrPreference: prefill.planOrPreference || prev.planOrPreference,
    }));
    setSubmittedData(null);
  }, [prefill]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const record = {
      ...formData,
      id: `REQ-${Date.now().toString().slice(-6)}`,
      submittedAt: new Date().toLocaleString('en-IN'),
    };
    const updated = [record, ...savedRequests];
    setSavedRequests(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage quota errors in restricted environments
    }
    setSubmittedData(record);
  };

  const handleClearSaved = () => {
    setSavedRequests([]);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(savedRequests, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'physioyoghealth-booking-requests.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <section id="book" className="section">
        <div className="container">
          <div className="booking-wrapper">
            <div className="booking-info-panel">
              <div>
                <h2>Request a Visit, Online Consult, or Free Callback</h2>
                <p>
                  Share your city or neighbourhood, main pain concern, and preferred timing.
                  Submitting this form places an inquiry — it does not lock a slot or collect
                  payment.
                </p>
              </div>

              <div className="booking-contact-list">
                <div className="booking-contact-item">
                  <Clock size={18} style={{ flexShrink: 0, marginTop: 2 }} />
                  <div>
                    <strong>Home Visit Hours:</strong>
                    <div>{SITE_CONFIG.hours} (same-day subject to availability)</div>
                  </div>
                </div>
                <div className="booking-contact-item">
                  <MapPin size={18} style={{ flexShrink: 0, marginTop: 2 }} />
                  <div>
                    <strong>Service Areas:</strong>
                    <div>{SITE_CONFIG.coverageSummary}</div>
                  </div>
                </div>
                <div className="booking-contact-item">
                  <ShieldCheck size={18} style={{ flexShrink: 0, marginTop: 2 }} />
                  <div>
                    <strong>Clinic Care (Greater Noida West):</strong>
                    <div>{SITE_CONFIG.clinicHours} • Fees &amp; slot confirmed on inquiry</div>
                  </div>
                </div>
              </div>

              <div className="booking-panel-note">
                Our team confirms the recommended plan, exact address, timing, therapist match, and
                route before finalizing any visit.
              </div>
            </div>

            <div>
              {submittedData ? (
                <div className="confirmation-box" role="status">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <CheckCircle2 size={28} color="#2E524C" />
                    <h3>Booking Inquiry Saved ({submittedData.id})</h3>
                  </div>
                  <p style={{ color: '#213D38', fontSize: '0.95rem' }}>
                    Thank you, <strong>{submittedData.name}</strong>. Your request has been
                    recorded locally on this device. Remember: submitting a request does{' '}
                    <strong>not</strong> confirm a slot or collect payment until the team verifies
                    your plan, exact address, timing, and therapist route for{' '}
                    <strong>{submittedData.area}</strong>.
                  </p>
                  <div
                    style={{
                      background: '#fff',
                      borderRadius: 12,
                      padding: 16,
                      fontSize: '0.9rem',
                      display: 'grid',
                      gap: 6,
                      border: '1px solid #9FB2A0',
                    }}
                  >
                    <div>
                      <strong>Request Type:</strong> {submittedData.visitType}
                    </div>
                    <div>
                      <strong>Main Concern:</strong> {submittedData.condition}
                    </div>
                    <div>
                      <strong>Location:</strong> {submittedData.area}
                    </div>
                    <div>
                      <strong>Preferred Timing:</strong> {submittedData.timeSlot}
                    </div>
                    {submittedData.planOrPreference && (
                      <div>
                        <strong>Plan / Preference:</strong> {submittedData.planOrPreference}
                      </div>
                    )}
                  </div>

                  <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={() => setSubmittedData(null)}
                    >
                      Submit Another Request
                    </button>
                    <button
                      type="button"
                      className="btn btn-outline btn-sm"
                      onClick={() => setShowSaved((prev) => !prev)}
                    >
                      <History size={15} />
                      View Saved Requests ({savedRequests.length})
                    </button>
                  </div>
                </div>
              ) : (
                <form className="booking-form" onSubmit={handleSubmit}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
                    <h3 style={{ fontSize: '1.35rem' }}>Request Your Physiotherapy Session</h3>
                    {savedRequests.length > 0 && (
                      <button
                        type="button"
                        className="btn btn-outline btn-sm"
                        onClick={() => setShowSaved((prev) => !prev)}
                      >
                        <History size={15} />
                        Saved Requests ({savedRequests.length})
                      </button>
                    )}
                  </div>

                  <div className="form-row-2">
                    <div className="form-group">
                      <label htmlFor="patient-name">Patient Full Name *</label>
                      <input
                        id="patient-name"
                        name="name"
                        type="text"
                        required
                        className="form-control"
                        placeholder="Enter patient name"
                        value={formData.name}
                        onChange={handleChange}
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="patient-phone">Contact Phone / WhatsApp *</label>
                      <input
                        id="patient-phone"
                        name="phone"
                        type="tel"
                        required
                        className="form-control"
                        placeholder="Your phone number for callback"
                        value={formData.phone}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  <div className="form-row-2">
                    <div className="form-group">
                      <label htmlFor="visit-type">Plan / Visit Option *</label>
                      <select
                        id="visit-type"
                        name="visitType"
                        className="form-control"
                        value={formData.visitType}
                        onChange={handleChange}
                      >
                        {VISIT_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="form-group">
                      <label htmlFor="patient-condition">Main Concern *</label>
                      <select
                        id="patient-condition"
                        name="condition"
                        className="form-control"
                        value={formData.condition}
                        onChange={handleChange}
                      >
                        {QUICK_CONDITIONS.map((cond) => (
                          <option key={cond} value={cond}>
                            {cond}
                          </option>
                        ))}
                        <option value="Other Pain / Mobility Issue">
                          Other Pain / Mobility Issue
                        </option>
                      </select>
                    </div>
                  </div>

                  <div className="form-row-2">
                    <div className="form-group">
                      <label htmlFor="patient-area">City &amp; Neighbourhood / Sector *</label>
                      <input
                        id="patient-area"
                        name="area"
                        type="text"
                        required
                        className="form-control"
                        placeholder="e.g., Greater Noida West / Sector 76 Noida / Saket"
                        value={formData.area}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="time-slot">Preferred Timing</label>
                      <select
                        id="time-slot"
                        name="timeSlot"
                        className="form-control"
                        value={formData.timeSlot}
                        onChange={handleChange}
                      >
                        <option>Morning (8:00 AM – 12:00 PM)</option>
                        <option>Afternoon (12:00 PM – 4:00 PM)</option>
                        <option>Evening (4:00 PM – 8:00 PM)</option>
                        <option>Late Evening (8:00 PM – 10:00 PM)</option>
                        <option>Earliest Same-Day Availability</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="plan-preference">
                      Additional Preference (e.g., caregiver guidance, female therapist, clinic inquiry)
                    </label>
                    <input
                      id="plan-preference"
                      name="planOrPreference"
                      type="text"
                      className="form-control"
                      placeholder="Optional preference or selected service focus"
                      value={formData.planOrPreference}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="patient-notes">
                      Symptom / Access Notes (e.g., post-surgery week, lift access)
                    </label>
                    <textarea
                      id="patient-notes"
                      name="notes"
                      rows="2"
                      className="form-control"
                      placeholder="Briefly describe your pain concern or society/lift entry instructions..."
                      value={formData.notes}
                      onChange={handleChange}
                    />
                  </div>

                  <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                    <Send size={17} />
                    Submit Booking Inquiry
                  </button>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textAlign: 'center' }}>
                    No doctor referral required • Submitting places an inquiry and does not confirm
                    a slot or collect payment.
                  </p>
                </form>
              )}

              {showSaved && savedRequests.length > 0 && (
                <div className="saved-requests-panel">
                  <div className="saved-requests-header">
                    <strong>Saved Inquiries in Browser ({savedRequests.length})</strong>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <button
                        type="button"
                        className="btn btn-outline btn-sm"
                        onClick={handleExportJson}
                      >
                        <Download size={14} />
                        Export JSON
                      </button>
                      <button
                        type="button"
                        className="btn btn-outline btn-sm"
                        onClick={handleClearSaved}
                      >
                        <Trash2 size={14} />
                        Clear
                      </button>
                    </div>
                  </div>
                  <div className="saved-requests-list">
                    {savedRequests.map((req) => (
                      <div key={req.id} className="saved-request-item">
                        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                          <strong>{req.name} ({req.phone})</strong>
                          <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                            {req.submittedAt}
                          </span>
                        </div>
                        <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                          {req.visitType} • {req.condition} • {req.area} ({req.timeSlot})
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="section section-tint">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Common Questions</span>
            <h2 className="section-title">Frequently Asked Questions</h2>
            <p className="section-subtitle">
              Clear answers about pricing, booking rules, online consultations, and service hours.
            </p>
          </div>

          <div className="faq-list">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="faq-item">
                  <button
                    type="button"
                    className="faq-question"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  >
                    <span>{item.q}</span>
                    {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                  </button>
                  {isOpen && <div className="faq-answer">{item.a}</div>}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
