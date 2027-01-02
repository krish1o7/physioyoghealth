import React, { useEffect, useState } from 'react';

const PHASES = [
  { label: 'Inhale softly', cls: 'inhale', ms: 4000, hint: 'Breathe gently into your ribs and belly.' },
  { label: 'Hold quietly', cls: 'hold', ms: 4000, hint: 'Soften your jaw and drop your shoulders.' },
  { label: 'Exhale slowly', cls: 'exhale', ms: 6000, hint: 'Let tension melt out through your hands.' },
];

export default function BreatheOverlay({ isOpen, onClose }) {
  const [running, setRunning] = useState(false);
  const [phaseIdx, setPhaseIdx] = useState(0);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    if (!isOpen) {
      setRunning(false);
      setPhaseIdx(0);
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    if (!running || !isOpen) return undefined;
    const timer = setTimeout(() => {
      setPhaseIdx((prev) => (prev + 1) % PHASES.length);
    }, PHASES[phaseIdx].ms);
    return () => clearTimeout(timer);
  }, [running, phaseIdx, isOpen]);

  if (!isOpen) return null;

  const current = running
    ? PHASES[phaseIdx]
    : { label: 'Ready', cls: '', hint: 'A soft 4-4-6 rhythm to release shoulder and jaw tension.' };

  return (
    <div
      className="breathe-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Guided 4-4-6 calming breath exercise"
    >
      <button type="button" className="breathe-close" aria-label="Close breathing exercise" onClick={onClose}>
        ✕
      </button>
      <div className="breathe-inner">
        <span className="breathe-eyebrow">Pause &amp; Settle</span>
        <div className="breathe-orb-wrap">
          <div className={`breathe-orb ${current.cls}`} />
          <span className="breathe-cue">{current.label}</span>
        </div>
        <p className="breathe-sub">{current.hint}</p>
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => {
            if (running) {
              setRunning(false);
              setPhaseIdx(0);
            } else {
              setPhaseIdx(0);
              setRunning(true);
            }
          }}
        >
          {running ? 'Pause' : 'Begin Breathing'}
        </button>
      </div>
    </div>
  );
}
