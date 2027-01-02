import React, { useEffect } from 'react';

export default function HomePlanModal({ routine, onClose }) {
  useEffect(() => {
    document.body.style.overflow = routine ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [routine]);

  if (!routine) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="homePlanTitle"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="modal-sheet">
        <button type="button" className="modal-close" aria-label="Close home routine dialog" onClick={onClose}>
          ✕
        </button>
        <div className="section-eyebrow">Free 5-Minute Routine</div>
        <h3 className="modal-title" id="homePlanTitle">
          Your calm <em>home reset</em>
        </h3>
        <p className="modal-sub">
          Move slowly and stop before any pinch. Soft breathing matters more than range.
        </p>
        <div className="routine-list">
          {routine.map((item) => (
            <div key={item.name} className="routine-step">
              <span>{item.time}</span>
              <strong>{item.name}</strong>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
        <button type="button" className="btn btn-sage btn-full" onClick={onClose}>
          Done — I feel ready
        </button>
      </div>
    </div>
  );
}
