import { useState } from 'react';
import { ArrowRight, Bot, MessageSquare, Send, X } from 'lucide-react';
import { SITE_CONFIG } from '../data/physioData';

const QUICK_PROMPTS = [
  'What are your home visit prices?',
  'Show monthly cost examples',
  'I need neuro or post-surgery rehab',
  'Online consultation details',
  'Which areas & hours do you cover?',
];

function buildAssistantReply(input) {
  const q = input.toLowerCase();

  if (q.includes('neuro') || q.includes('stroke') || q.includes('parkinson') || q.includes('paralysis') || q.includes('post-surgery') || q.includes('surgery') || q.includes('replacement') || q.includes('fracture')) {
    return {
      text: `For neurological rehabilitation or post-surgery recovery, I recommend the **Home Visit — Advanced Plan (₹1,299/session)**, which includes a specialized physiotherapist, personalized rehab program, balance & gait training, progress tracking, and caregiver guidance if needed (therapist travel included). Final plan and session count are confirmed after assessment.\n\nPlease share your **city/neighbourhood, main concern, and preferred timing** — or click below to pre-fill the booking form.`,
      suggestedVisitType: 'Home Visit — Advanced Plan (₹1,299/session)',
      suggestedCondition: q.includes('stroke') || q.includes('neuro') || q.includes('parkinson') ? 'Neurological Rehabilitation' : 'Post-Surgery Recovery',
    };
  }

  if (q.includes('senior') || q.includes('fall') || q.includes('balance') || q.includes('elder')) {
    return {
      text: `For fall prevention & senior care, you can start with the **Standard Plan (₹999/session, 40–45 mins)** for general stiffness/mobility, or the **Advanced Plan (₹1,299/session)** if balance & gait training or caregiver guidance is required. Both include therapist travel.\n\nShare your **city/neighbourhood and preferred timing** so our team can confirm the best match after assessment.`,
      suggestedVisitType: 'Home Visit — Advanced Plan (₹1,299/session)',
      suggestedCondition: 'Fall Prevention & Senior Care',
    };
  }

  if (q.includes('back') || q.includes('neck') || q.includes('knee') || q.includes('sciatica') || q.includes('slip disc') || q.includes('arthritis') || q.includes('sports') || q.includes('shoulder')) {
    return {
      text: `For general knee, back, neck, or sports stiffness, the **Home Visit — Standard Plan (₹999/session, 40–45 mins)** covers manual therapy, electrotherapy, and guided exercises (travel included). If you prefer a senior physiotherapist (5+ years' exp.) with priority scheduling and a long-term plan, consider the **Premium Plan (₹1,699/session, 50–60 mins)**. Final plan is confirmed after assessment.\n\nWhat is your **city/neighbourhood and preferred timing**?`,
      suggestedVisitType: 'Home Visit — Standard Plan (₹999/session)',
      suggestedCondition: q.includes('knee') ? 'Knee & Joint Pain' : q.includes('sports') ? 'Sports & Fitness Injuries' : 'Back & Neck Pain',
    };
  }

  if (q.includes('month') || q.includes('week') || q.includes('pack') || q.includes('discount')) {
    return {
      text: `There are **no multi-session package discounts**. Monthly examples are simple multiplications (per-session rate × sessions), with travel included:\n• **2 visits/wk (8 sessions):** ₹7,992 (Standard) | ₹10,392 (Advanced) | ₹13,592 (Premium)\n• **3 visits/wk (12 sessions):** ₹11,988 (Standard) | ₹15,588 (Advanced) | ₹20,388 (Premium)\n• **5 visits/wk (20 sessions):** ₹19,980 (Standard) | ₹25,980 (Advanced) | ₹33,980 (Premium)\n\nShare your **city/neighbourhood, main concern, and preferred timing** to request an assessment.`,
      suggestedVisitType: 'Home Visit — Standard Plan (₹999/session)',
    };
  }

  if (q.includes('online') || q.includes('video') || q.includes('meet') || q.includes('499')) {
    return {
      text: `The **Online Physiotherapy Consultation is ₹499 per consultation**, conducted over Google Meet (link sent after confirmation). Duration and payment arrangements are confirmed during booking, and it does **not** include a home visit. If you only want a quick inquiry call first, you can request a **Free Consultation Callback (₹0)**.\n\nPlease share your **city/neighbourhood, main concern, and preferred timing** to request your slot.`,
      suggestedVisitType: 'Online Physiotherapy Consultation (₹499)',
    };
  }

  if (q.includes('clinic')) {
    return {
      text: `In-clinic appointments in Greater Noida West are open daily from **9:00 AM – 8:00 PM**. Clinic fees are confirmed directly by the team upon inquiry. Please submit an **In-Clinic Appointment** request with your **main concern and preferred timing** to confirm availability and fees.`,
      suggestedVisitType: 'In-Clinic Appointment (Confirm Availability & Fees)',
    };
  }

  if (q.includes('area') || q.includes('hour') || q.includes('time') || q.includes('city') || q.includes('noida') || q.includes('delhi') || q.includes('gurgaon')) {
    return {
      text: `Home visits run **approx. 8:00 AM – 10:00 PM, 7 days a week** across listed areas in **Delhi, Gurgaon, Noida, Greater Noida (incl. Greater Noida West), Ghaziabad, and Faridabad**. Same-day visits are generally possible, subject to availability, and rates are identical across all listed locations.\n\nShare your **neighbourhood, main concern, and preferred timing** to request a visit!`,
      suggestedVisitType: 'Home Visit — Standard Plan (₹999/session)',
    };
  }

  return {
    text: `Here are our published ${SITE_CONFIG.brandName} rates (home-visit travel included, no referral needed):\n• **Free Callback:** ₹0 (inquiry only)\n• **Online Consult (Google Meet):** ₹499\n• **Standard Home Visit (40–45 min):** ₹999/session\n• **Advanced Home Visit (Neuro/Post-Op):** ₹1,299/session\n• **Premium Home Visit (50–60 min, 5+ yrs exp.):** ₹1,699/session\n\nTell me your **city/neighbourhood, main concern, and preferred timing**, and I can suggest the best plan!`,
    suggestedVisitType: 'Free Consultation Callback (₹0)',
  };
}

export default function BookingAssistant({ onApplySuggestion }) {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: `Hello! I'm the ${SITE_CONFIG.brandName} Booking Assistant. Ask me about home-visit pricing (₹999 / ₹1,299 / ₹1,699), online consultations (₹499), services covered, or share your concern, city/neighbourhood, and preferred timing.`,
    },
  ]);

  const sendMessage = (text) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const reply = buildAssistantReply(trimmed);
    setMessages((prev) => [
      ...prev,
      { role: 'user', text: trimmed },
      {
        role: 'assistant',
        text: reply.text,
        suggestedVisitType: reply.suggestedVisitType,
        suggestedCondition: reply.suggestedCondition,
      },
    ]);
    setInput('');
  };

  return (
    <>
      {isOpen && (
        <div className="assistant-drawer" role="dialog" aria-label="Physioyoghealth Booking Assistant">
          <div className="assistant-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div className="assistant-avatar">
                <Bot size={18} />
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>
                  {SITE_CONFIG.brandName} Assistant
                </div>
                <div style={{ fontSize: '0.75rem', color: '#DCE3D9' }}>
                  Pricing, Services &amp; Booking Guidance
                </div>
              </div>
            </div>
            <button
              type="button"
              className="assistant-close"
              aria-label="Close booking assistant"
              onClick={() => setIsOpen(false)}
            >
              <X size={18} />
            </button>
          </div>

          <div className="assistant-messages">
            {messages.map((msg, i) => (
              <div key={i} className={`assistant-msg ${msg.role}`}>
                <div className="assistant-bubble">
                  {msg.text.split('\n').map((line, idx) => (
                    <p key={idx} style={{ marginBottom: idx === msg.text.split('\n').length - 1 ? 0 : 6 }}>
                      {line.split(/(\*\*[^*]+\*\*)/g).map((part, pIdx) =>
                        part.startsWith('**') && part.endsWith('**') ? (
                          <strong key={pIdx}>{part.slice(2, -2)}</strong>
                        ) : (
                          part
                        )
                      )}
                    </p>
                  ))}
                  {msg.role === 'assistant' && msg.suggestedVisitType && (
                    <button
                      type="button"
                      className="assistant-action-btn"
                      onClick={() => {
                        setIsOpen(false);
                        onApplySuggestion({
                          visitType: msg.suggestedVisitType,
                          condition: msg.suggestedCondition,
                        });
                      }}
                    >
                      Pre-fill Booking Form
                      <ArrowRight size={14} />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="assistant-quick-list">
            {QUICK_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                className="assistant-quick-chip"
                onClick={() => sendMessage(prompt)}
              >
                {prompt}
              </button>
            ))}
          </div>

          <form
            className="assistant-input-row"
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
          >
            <input
              type="text"
              placeholder="Ask about knee pain, neuro rehab, or monthly cost..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button type="submit" aria-label="Send message">
              <Send size={16} />
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        className="floating-assistant-btn"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label="Open Booking Assistant"
      >
        <MessageSquare size={19} />
        <span>{isOpen ? 'Close Assistant' : 'Booking Assistant'}</span>
      </button>
    </>
  );
}
