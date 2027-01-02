import React, { useState } from 'react';
import { GOOGLE_SCRIPT_URL, SESSIONS, TIME_SLOTS } from '../data/siteData.js';

function getTomorrowISO() {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().split('T')[0];
}

export default function ReservationSection() {
  const [service, setService] = useState(SESSIONS[0].title);
  const [date, setDate] = useState(getTomorrowISO());
  const [name, setName] = useState('');
  const [time, setTime] = useState(TIME_SLOTS[0]);
  const [contact, setContact] = useState('');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setError('');

    const payload = {
      source: 'Home Reservation Section',
      service,
      specialist: 'First Available',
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
    <section id="reserve" className="reservation-section section-bordered">
      <div className="container reservation-layout">
        <div className="reservation-intro reveal">
          <div className="section-eyebrow">Quiet Reservation</div>
          <h2 className="section-title">
            Reserve your
            <br />
            <em>home session today.</em>
          </h2>
          <p className="reservation-copy">
            No payment required upfront. Share a time that feels calm for you and our team will gently confirm your home session.
          </p>
        </div>

        <div className="reservation-card reveal">
          {!submitted ? (
            <form className="booking-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <label htmlFor="resService">Session Focus</label>
                <select
                  id="resService"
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

              <div className="form-grid-2">
                <div className="form-row">
                  <label htmlFor="resDate">Preferred Date</label>
                  <input
                    type="date"
                    id="resDate"
                    min={new Date().toISOString().split('T')[0]}
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    required
                  />
                </div>
                <div className="form-row">
                  <label htmlFor="resName">Your Name</label>
                  <input
                    type="text"
                    id="resName"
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
                <label htmlFor="resContact">Phone or Email</label>
                <input
                  type="text"
                  id="resContact"
                  placeholder="+91 ··· or you@email.com"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  required
                />
              </div>

              <div className="form-row">
                <label htmlFor="resNotes">
                  Anything we should know? <span className="optional">(optional)</span>
                </label>
                <textarea
                  id="resNotes"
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
          ) : (
            <div className="booking-success">
              <div className="success-icon" aria-hidden="true">✓</div>
              <h3>
                You’re warmly <em>booked in.</em>
              </h3>
              <p>
                Thank you, {name}. We have noted your request for {service} on {date} at {time}. We’ll send a gentle confirmation shortly.
              </p>
              <button
                type="button"
                className="btn btn-sage"
                onClick={() => {
                  setSubmitted(false);
                  setName('');
                  setContact('');
                  setNotes('');
                }}
              >
                Book Another Slot
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
