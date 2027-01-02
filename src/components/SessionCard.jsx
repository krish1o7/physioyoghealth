import React from 'react';

export default function SessionCard({ session, compact = false, onBook }) {
  return (
    <article className="service-card reveal">
      <div className={`service-img-wrap${session.image ? '' : ' photo-placeholder'}`}>
        {session.image ? (
          <img src={session.image} alt={session.title} />
        ) : (
          <div className="placeholder-inner">
            <svg
              width={compact ? 26 : 28}
              height={compact ? 26 : 28}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="3" y="3" width="18" height="18" rx="3" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <path d="M21 15l-5-5L5 21" />
            </svg>
            <span>{compact ? 'Add photo' : session.placeholder}</span>
          </div>
        )}
      </div>
      <div className="service-body">
        <h3>{session.title}</h3>
        <p>{session.desc}</p>
        <div className="service-footer">
          <button
            type="button"
            className="service-book"
            onClick={() => onBook({ service: session.title })}
          >
            {compact ? 'Book →' : 'Book session →'}
          </button>
        </div>
      </div>
    </article>
  );
}
