import React, { useState } from 'react';
import { FAQS } from '../data/siteData.js';

export default function FaqAccordion() {
  const [openIdx, setOpenIdx] = useState(null);

  return (
    <section id="faq" className="faq section-bordered">
      <div className="container faq-layout">
        <div className="faq-side reveal">
          <div className="section-eyebrow">06 / Common Questions</div>
          <h2 className="section-title">
            Before you
            <br />
            <em>arrive.</em>
          </h2>
          <p>Everything you might wonder before stepping into a session for the first time.</p>
        </div>

        <div className="faq-list reveal">
          {FAQS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={item.q} className="faq-item">
                <button
                  type="button"
                  className="faq-trigger"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                >
                  <span>{item.q}</span>
                  <span className="faq-plus" aria-hidden="true" />
                </button>
                <div
                  className="faq-panel"
                  style={{ maxHeight: isOpen ? '260px' : '0px' }}
                >
                  <p>{item.a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
