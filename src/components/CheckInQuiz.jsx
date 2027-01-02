import React, { useState } from 'react';
import { QUIZ_RECOMMENDATIONS } from '../data/siteData.js';

const AREA_OPTIONS = [
  { value: 'neck', title: 'Neck, jaw & shoulders', sub: 'Screen stiffness, headaches, or raised shoulders' },
  { value: 'back', title: 'Lower back & pelvis', sub: 'Dull ache while sitting, standing, or waking up' },
  { value: 'joints', title: 'Hips, knees or recovery', sub: 'Limited mobility, old injury, or sports strain' },
  { value: 'stress', title: 'All-over tightness & stress', sub: 'Shallow breathing, fatigue, hard to unwind' },
];

const DURATION_OPTIONS = [
  { value: 'recent', title: 'Just a few days', sub: 'A recent flare-up, awkward sleep, or long week' },
  { value: 'weeks', title: 'A few weeks to months', sub: 'It comes and goes with work or movement' },
  { value: 'chronic', title: 'More than 6 months', sub: 'A familiar pattern you’re ready to gently change' },
];

export default function CheckInQuiz({ onOpenBooking, onOpenHomePlan }) {
  const [step, setStep] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [answers, setAnswers] = useState({ area: null, duration: null, scale: null });

  const isStepReady =
    (step === 0 && Boolean(answers.area)) ||
    (step === 1 && Boolean(answers.duration)) ||
    (step === 2 && Boolean(answers.scale));

  const rec = QUIZ_RECOMMENDATIONS[answers.area] || QUIZ_RECOMMENDATIONS.neck;
  const intensityNote =
    answers.scale >= 7
      ? ' Because your discomfort feels quite present today, we recommend starting gently alongside very soft breathing at home.'
      : ' You can begin softly at home right away, or pair it with a calming one-on-one session.';

  function handleNext() {
    if (step < 2) {
      setStep(step + 1);
    } else {
      setShowResult(true);
    }
  }

  function handleRestart() {
    setStep(0);
    setShowResult(false);
    setAnswers({ area: null, duration: null, scale: null });
  }

  return (
    <section id="checkin" className="checkin section-bordered">
      <div className="container checkin-container">
        <div className="checkin-intro reveal">
          <div className="section-eyebrow">04 / Gentle Check-In</div>
          <h2 className="section-title">
            Not sure where to begin?
            <br />
            <em>Let’s listen together.</em>
          </h2>
          <p>
            Answer three quiet questions. We’ll suggest either a free 5-minute home reset you can try today, or the session that best fits your body.
          </p>
        </div>

        <div className="quiz-card reveal">
          <div className="quiz-progress">
            <div className="step-dots" aria-hidden="true">
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className={`dot${showResult || i < step ? ' done' : i === step ? ' active' : ''}`}
                />
              ))}
            </div>
            <span className="step-label">
              {showResult ? 'Complete' : `Step ${step + 1} of 3`}
            </span>
          </div>

          {!showResult && step === 0 && (
            <div className="quiz-step active">
              <h3 className="quiz-question">Where are you noticing tension today?</h3>
              <p className="quiz-hint">Choose the area that feels most present.</p>
              <div className="quiz-options">
                {AREA_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    className={`quiz-opt${answers.area === opt.value ? ' selected' : ''}`}
                    onClick={() => setAnswers({ ...answers, area: opt.value })}
                  >
                    <div>
                      <div className="opt-title">{opt.title}</div>
                      <div className="opt-sub">{opt.sub}</div>
                    </div>
                    <span className="opt-radio" aria-hidden="true" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {!showResult && step === 1 && (
            <div className="quiz-step active">
              <h3 className="quiz-question">How long has this been with you?</h3>
              <p className="quiz-hint">There is no wrong answer — this helps us pace your care.</p>
              <div className="quiz-options">
                {DURATION_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    className={`quiz-opt${answers.duration === opt.value ? ' selected' : ''}`}
                    onClick={() => setAnswers({ ...answers, duration: opt.value })}
                  >
                    <div>
                      <div className="opt-title">{opt.title}</div>
                      <div className="opt-sub">{opt.sub}</div>
                    </div>
                    <span className="opt-radio" aria-hidden="true" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {!showResult && step === 2 && (
            <div className="quiz-step active">
              <h3 className="quiz-question">How strong is the discomfort right now?</h3>
              <p className="quiz-hint">1 feels like mild stiffness. 10 feels intense or hard to ignore.</p>
              <div className="scale-row" role="group" aria-label="Discomfort level from 1 to 10">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                  <button
                    key={num}
                    type="button"
                    className={`scale-btn${answers.scale === num ? ' selected' : ''}`}
                    onClick={() => setAnswers({ ...answers, scale: num })}
                  >
                    {num}
                  </button>
                ))}
              </div>
              <div className="scale-labels">
                <span>Mild &amp; manageable</span>
                <span>Moderate</span>
                <span>Persistent / sharp</span>
              </div>
            </div>
          )}

          {!showResult && (
            <div className="quiz-nav">
              <button
                type="button"
                className="btn-back"
                disabled={step === 0}
                onClick={() => setStep(Math.max(0, step - 1))}
              >
                ← Back
              </button>
              <button
                type="button"
                className="btn btn-primary"
                disabled={!isStepReady}
                onClick={handleNext}
              >
                {step === 2 ? 'See Recommendation →' : 'Continue →'}
              </button>
            </div>
          )}

          {showResult && (
            <div className="quiz-result visible" aria-live="polite">
              <div className="result-badge">Your Gentle Recommendation</div>
              <h3 className="result-title">{rec.title}</h3>
              <p className="result-copy">{rec.copy + intensityNote}</p>

              <div className="result-paths">
                <div className="path-box path-home">
                  <span className="path-kicker">Free · Start at home</span>
                  <h4>5-Minute Guided Reset</h4>
                  <p>Three gentle, breath-led movements to soften tension right where you are.</p>
                  <button
                    type="button"
                    className="btn btn-sage"
                    onClick={() => onOpenHomePlan(rec.routine)}
                  >
                    View Routine →
                  </button>
                </div>
                <div className="path-box path-studio">
                  <span className="path-kicker">Home Care · 1-on-1</span>
                  <h4>{rec.service}</h4>
                  <p>Recommended with {rec.specialist} for an unhurried, one-on-one session.</p>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => onOpenBooking({ service: rec.service, specialist: rec.specialist })}
                  >
                    Book Session →
                  </button>
                </div>
              </div>

              <button type="button" className="reset-link restart-quiz" onClick={handleRestart}>
                Start check-in again ↺
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
