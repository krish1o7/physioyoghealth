import React, { useState } from 'react';
import { STUDY_VIEWS } from '../data/siteData.js';

export default function BodyStudy() {
  const [mode, setMode] = useState('local');
  const [shift, setShift] = useState(0);

  const headX = shift * 0.9;
  const headTilt = shift * 0.35;
  const thoraxX = -shift * 0.42;
  const thoraxTilt = -shift * 0.14;
  const pelvisX = shift * 0.25;
  const spineX = -shift * 0.18;

  const readout =
    Math.abs(shift) <= 4
      ? 'Centred & balanced'
      : Math.abs(shift) <= 18
      ? 'Gentle compensation'
      : 'Noticeable chain shift';

  const currentView = STUDY_VIEWS[mode];

  return (
    <section id="study" className="study section-bordered">
      <div className="container">
        <div className="study-header reveal">
          <div>
            <div className="section-eyebrow">02 / Interactive Study</div>
            <h2 className="section-title">
              The same body.
              <br />
              <em>Three ways of seeing.</em>
            </h2>
          </div>
          <p className="study-lead">
            Explore how a gentle shift in alignment ripples softly through the entire body — from your head and rib cage down to your feet.
          </p>
        </div>

        <div className="study-layout reveal">
          <div className="study-visual" data-mode={mode}>
            <div className="visual-meta-top">
              <span>Study 01 / Posture &amp; Gravity</span>
              <span>Illustrative guide</span>
            </div>

            <svg
              id="bodySvg"
              viewBox="0 0 440 480"
              role="img"
              aria-label="Interactive serene silhouette showing head, thorax, spine, pelvis and gravity axis"
            >
              <circle cx="220" cy="240" r="175" fill="none" stroke="rgba(34,36,33,0.08)" strokeWidth="1" />
              <circle cx="220" cy="240" r="122" fill="none" stroke="rgba(34,36,33,0.06)" strokeWidth="1" strokeDasharray="3 6" />

              <g className="svg-gravity">
                <line x1="220" y1="30" x2="220" y2="438" stroke="#6E8274" strokeWidth="1.2" strokeDasharray="4 6" />
                <path d="M350 75v320" stroke="#6E8274" strokeWidth="1" opacity="0.45" />
                <path d="M345 385l5 10 5-10" fill="none" stroke="#6E8274" strokeWidth="1" opacity="0.55" />
                <text x="342" y="64" fill="#6E8274" fontSize="9" letterSpacing="1.6" fontFamily="DM Sans, sans-serif">
                  GRAVITY ↓
                </text>
              </g>

              <line x1="120" y1="438" x2="320" y2="438" stroke="#222421" strokeWidth="1.5" opacity="0.5" />
              <text x="172" y="458" fill="#6F706A" fontSize="9" letterSpacing="1.8" fontFamily="DM Sans, sans-serif">
                STABLE SUPPORT
              </text>

              <path
                className="svg-connection"
                d={`M${220 + headX} 112 L${220 + thoraxX} 205 L${220 + pelvisX} 315 L192 435 M${220 + pelvisX} 315 L248 435`}
                fill="none"
                stroke="#B89C7A"
                strokeWidth="1.8"
                strokeDasharray="4 5"
              />

              <g className="svg-legs" stroke="#222421" strokeWidth="2" strokeLinecap="round" opacity="0.68">
                <path d="M200 326 L192 435" />
                <path d="M240 326 L248 435" />
                <path d="M174 436 H198" />
                <path d="M242 436 H266" />
                <circle cx="196" cy="382" r="4" fill="#FDFBF7" stroke="#222421" strokeWidth="1.3" />
                <circle cx="244" cy="382" r="4" fill="#FDFBF7" stroke="#222421" strokeWidth="1.3" />
              </g>

              <g
                className="svg-part svg-other"
                style={{ transform: `translate(${pelvisX}px, 0px)` }}
              >
                <path d="M178 292 H262 C260 324 242 338 220 338 C198 338 180 324 178 292 Z" fill="#D9CFC1" stroke="#222421" strokeWidth="1.2" />
                <circle cx="201" cy="308" r="5" fill="#FDFBF7" stroke="#B89C7A" strokeWidth="1" />
                <circle cx="239" cy="308" r="5" fill="#FDFBF7" stroke="#B89C7A" strokeWidth="1" />
              </g>

              <g
                className="svg-part svg-other"
                fill="#6E8274"
                opacity="0.72"
                style={{ transform: `translate(${spineX}px, 0px)` }}
              >
                <rect x="215" y="156" width="10" height="6" rx="3" />
                <rect x="215" y="168" width="10" height="6" rx="3" />
                <rect x="215" y="180" width="10" height="6" rx="3" />
                <rect x="215" y="260" width="10" height="6" rx="3" />
                <rect x="215" y="272" width="10" height="6" rx="3" />
                <rect x="215" y="284" width="10" height="6" rx="3" />
              </g>

              <g
                className="svg-part svg-other"
                style={{
                  transform: `translate(${thoraxX}px, 0px) rotate(${thoraxTilt}deg)`,
                  transformOrigin: '220px 212px',
                }}
              >
                <path d="M214 166 C164 160 156 232 192 258 H214 Z" fill="#6E8274" opacity="0.86" />
                <path d="M226 166 C276 160 284 232 248 258 H226 Z" fill="#6E8274" opacity="0.86" />
                <g stroke="#F6F3EE" strokeWidth="1.8" strokeLinecap="round" opacity="0.75">
                  <path d="M210 182 L185 189" />
                  <path d="M210 198 L179 206" />
                  <path d="M210 214 L182 222" />
                  <path d="M210 230 L189 237" />
                  <path d="M230 182 L255 189" />
                  <path d="M230 198 L261 206" />
                  <path d="M230 214 L258 222" />
                  <path d="M230 230 L251 237" />
                </g>
                <circle cx="220" cy="212" r="4" fill="#FDFBF7" />
              </g>

              <g
                className="svg-part"
                style={{
                  transform: `translate(${headX}px, ${Math.abs(shift) * 0.08}px) rotate(${headTilt}deg)`,
                  transformOrigin: '220px 150px',
                }}
              >
                <circle className="local-halo" cx="220" cy="108" r="46" fill="rgba(184,156,122,0.12)" stroke="#B89C7A" strokeWidth="1.2" strokeDasharray="3 4" />
                <circle cx="220" cy="108" r="26" fill="#E8DCCB" stroke="#222421" strokeWidth="1.2" />
                <path d="M220 82 A26 26 0 0 1 220 134 Z" fill="#B89C7A" opacity="0.35" />
                <line x1="215" y1="136" x2="215" y2="154" stroke="#222421" strokeWidth="1.4" opacity="0.65" />
                <line x1="225" y1="136" x2="225" y2="154" stroke="#222421" strokeWidth="1.4" opacity="0.65" />
              </g>

              <g fontFamily="DM Sans, sans-serif" fontSize="8.5" letterSpacing="1.4" fill="#6F706A">
                <text x="58" y="112">HEAD</text>
                <text x="58" y="216">THORAX</text>
                <text x="58" y="316">PELVIS</text>
              </g>
            </svg>

            <div className="visual-meta-bottom">
              <span>One connected system</span>
              <span>{readout}</span>
            </div>
          </div>

          <div className="study-controls">
            <div className="study-tabs" role="tablist" aria-label="View perspectives">
              {[
                { id: 'local', label: '01 · Local' },
                { id: 'global', label: '02 · Whole Body' },
                { id: 'gravity', label: '03 · Gravity' },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  className={`study-tab${mode === t.id ? ' active' : ''}`}
                  role="tab"
                  aria-selected={mode === t.id}
                  onClick={() => setMode(t.id)}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div className="study-description" aria-live="polite">
              <span className="study-kicker">{currentView.kicker}</span>
              <h3>{currentView.title}</h3>
              <p>{currentView.copy}</p>
            </div>

            <div className="study-slider-box">
              <label htmlFor="alignmentSlider" className="slider-label">
                <span>Explore a shift in alignment</span>
                <span className="slider-value">{shift > 0 ? `+${shift}°` : `${shift}°`}</span>
              </label>
              <input
                id="alignmentSlider"
                type="range"
                min="-35"
                max="35"
                value={shift}
                step="1"
                onChange={(e) => setShift(Number(e.target.value))}
              />
              <div className="slider-footer">
                <span>Subtle compensation visible across regions</span>
                <button type="button" className="reset-link" onClick={() => setShift(0)}>
                  Reset ↺
                </button>
              </div>
            </div>

            <p className="study-disclaimer">
              An educational illustration of structural integration — not a medical diagnosis. Real assessment happens gently, in person.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
