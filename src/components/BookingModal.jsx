import React, { useEffect, useState } from 'react';
import { GOOGLE_SCRIPT_URL, SESSIONS, TIME_SLOTS } from '../data/siteData.js';

function getTomorrowISO() {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().split('T')[0];
}

export default function BookingModal({ isOpen, initialService, initialSpecialist, onClose }) {
  const [service, setService] = useState(SESSIONS[0].title);
  const [specialist, setSpecialist] = useState('First Available');
  const [date, setDate] = useState(getTomorrowISO());
  const [name, setName] = useState('');
  const [time, setTime] = useState(TIME_SLOTS[0]);
  const [contact, setContact] = useState('');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      if (initialService) setService(initialService);
      if (initialSpecialist) setSpecialist(initialSpecialist);
      setSubmitted(false);
      setError('');
    }
  }, [isOpen, initialService, initialSpecialist]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setError('');

    const payload = {
      source: 'Booking Modal',
      service,
      specialist,
      date,
      time,
      name: name.trim(),
      contact: contact.trim(),
      notes: notes.trim(),
    };

    try {
      if (GOOGLE_SCRIPT_URL) {
        await fetch(GOOGLE_SCRIPT_URL, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify(payload),
        });
      }
      setSubmitted(true);
    } catch {
      setError('Could not save your request right now. Please try again or email us directly.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="bookingTitle"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="modal-sheet">
        <button type="button" className="modal-close" aria-label="Close booking dialog" onClick={onClose}>
          ✕
        </button>

        {!submitted ? (
          <div>
            <div className="section-eyebrow">Quiet Reservation</div>
            <h3 className="modal-title" id="bookingTitle">
              Reserve your <em>session</em>
            </h3>
            <p className="modal-sub">
              No payment required today. We’ll confirm your peaceful time slot gently by email or message.
            </p>

            <form className="booking-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <label htmlFor="bookService">Session Focus</label>
                <select
                  id="bookService"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                >
                  {SESSIONS.map((s) => (
                    <option key={s.id} value={s.title}>
                      {s.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-row">
                <label htmlFor="bookSpecialist">Practitioner</label>
                <select
                  id="bookSpecialist"
                  value={specialist}
                  onChange={(e) => setSpecialist(e.target.value)}
                >
                  <option value="First Available">First Available Specialist</option>
                  <option value="Dr. Maya Kapoor">Dr. Maya Kapoor — Structural &amp; Chronic Pain</option>
                  <option value="Dr. Arjun Mehta">Dr. Arjun Mehta — Joint Rehab &amp; Mobility</option>
                </select>
              </div>

              <div className="form-grid-2">
                <div className="form-row">
                  <label htmlFor="bookDate">Preferred Date</label>
                  <input
                    type="date"
                    id="bookDate"
                    min={new Date().toISOString().split('T')[0]}
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    required
                  />
                </div>
                <div className="form-row">
                  <label htmlFor="bookName">Your Name</label>
                  <input
                    type="text"
                    id="bookName"
                    placeholder="e.g., Ananya"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <label>Preferred Time</label>
                <div className="time-pills">
                  {TIME_SLOTS.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      className={`time-pill${time === slot ? ' active' : ''}`}
                      onClick={() => setTime(slot)}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              <div className="form-row">
                <label htmlFor="bookContact">Phone or Email</label>
                <input
                  type="text"
                  id="bookContact"
                  placeholder="+91 ··· or you@email.com"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  required
                />
              </div>

              <div className="form-row">
                <label htmlFor="bookNotes">
                  Anything we should know? <span className="optional">(optional)</span>
                </label>
                <textarea
                  id="bookNotes"
                  rows="2"
                  placeholder="A gentle note about what feels tight or preferred pace…"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </div>

              {error && (
                <p style={{ color: '#A3483A', fontSize: '13px', margin: 0 }}>{error}</p>
              )}

              <button type="submit" className="btn btn-primary btn-full" disabled={submitting}>
                {submitting ? 'Saving request…' : 'Request Quiet Slot →'}
              </button>
            </form>
          </div>
        ) : (
          <div className="booking-success">
            <div className="success-icon" aria-hidden="true">✓</div>
            <h3>
              You’re warmly <em>booked in.</em>
            </h3>
            <p>
              Thank you, {name}. We have noted your request for {service} with {specialist} on {date} at {time}. We’ll send a gentle confirmation shortly.
            </p>
            <button type="button" className="btn btn-primary" onClick={onClose}>
              Return to Studio
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
