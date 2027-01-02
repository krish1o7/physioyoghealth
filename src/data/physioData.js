export const SITE_CONFIG = {
  brandName: 'Physioyoghealth',
  brandPrefix: 'Physio',
  brandAccent: 'yoghealth',
  brandTagline: 'Home & Clinic Physiotherapy',
  hours: '8:00 AM – 10:00 PM (7 Days)',
  clinicHours: '9:00 AM – 8:00 PM (Daily)',
  coverageSummary: 'Delhi, Gurgaon, Noida, Greater Noida, Ghaziabad & Faridabad',
};

export const QUICK_CONDITIONS = [
  'Knee & Joint Pain',
  'Back & Neck Pain',
  'Neurological Rehabilitation',
  'Post-Surgery Recovery',
  'Fall Prevention & Senior Care',
  'Sports & Fitness Injuries',
  "Children's Therapy",
];

export const SERVICES = [
  {
    id: 'knee-joint',
    title: 'Knee & Joint Pain',
    shortDesc:
      'Targeted physiotherapy for arthritis, ligament/ACL injuries, joint stiffness, and post-surgery knee recovery.',
    tag: 'Orthopedic Care',
    iconName: 'Bone',
    recommendedPlan: 'Standard Plan (₹999) or Advanced Plan (₹1,299) if post-surgery',
    highlights: [
      'Arthritis pain relief & joint mobility restoration',
      'Ligament & ACL injury progressive strengthening',
      'Stiffness reduction & manual mobilization',
      'Post-surgery knee rehabilitation & home exercise guidance',
    ],
    idealFor: 'Arthritis, ligament/ACL injuries, stiffness, and post-surgery joint recovery.',
  },
  {
    id: 'back-neck',
    title: 'Back & Neck Pain',
    shortDesc:
      'Evidence-based relief for lower back pain, neck stiffness, sciatica, and herniated disc concerns at home.',
    tag: 'Spine & Posture',
    iconName: 'Activity',
    recommendedPlan: 'Standard Plan (₹999) or Premium Plan (₹1,699) for long-term recovery',
    highlights: [
      'Lower back pain & neck stiffness management',
      'Sciatica & herniated disc mobility protocols',
      'Manual therapy & electrotherapy (IFT / ultrasound)',
      'Postural & daily home exercise recommendations',
    ],
    idealFor: 'Lower back pain, neck stiffness, sciatica, and herniated disc.',
  },
  {
    id: 'neuro-rehab',
    title: 'Neurological Rehabilitation',
    shortDesc:
      'Specialized one-on-one rehabilitation for stroke, Parkinson’s, paralysis, spinal cord injury, and multiple sclerosis (MS).',
    tag: 'Advanced Rehab',
    iconName: 'Brain',
    recommendedPlan: 'Home Visit — Advanced Plan (₹1,299/session)',
    highlights: [
      'Personalized neuro-rehabilitation program',
      'Balance, coordination & gait training',
      'Progress tracking & ongoing plan adjustments',
      'Caregiver guidance included when required',
    ],
    idealFor: "Stroke, Parkinson's disease, paralysis, spinal cord injury, and MS.",
  },
  {
    id: 'post-surgery',
    title: 'Post-Surgery Recovery',
    shortDesc:
      'Structured recovery after joint replacement, spine surgery, or fracture fixation in the safety of your home.',
    tag: '',
    iconName: 'ShieldCheck',
    recommendedPlan: 'Home Visit — Advanced Plan (₹1,299/session)',
    highlights: [
      'Joint replacement (knee/hip) mobility progression',
      'Spine surgery & fracture rehabilitation protocols',
      'Balance, safe transfer & gait retraining',
      'Caregiver support & regular progress tracking',
    ],
    idealFor: 'Joint replacement, spine surgery, and fracture rehabilitation.',
  },
  {
    id: 'senior-care',
    title: 'Fall Prevention & Senior Care',
    shortDesc:
      'Dedicated balance training, strength recovery, and home safety guidance for seniors experiencing weakness or fear of falling.',
    tag: 'Geriatric Care',
    iconName: 'Users',
    recommendedPlan: 'Standard Plan (₹999) or Advanced Plan (₹1,299)',
    highlights: [
      'Balance & gait stability exercises',
      'Muscle weakness & endurance rebuilding',
      'Overcoming fear of falling with safe progression',
      'Practical home-safety & mobility recommendations',
    ],
    idealFor: 'Balance issues, muscle weakness, fear of falling, and home safety.',
  },
  {
    id: 'sports-injuries',
    title: 'Sports & Fitness Injuries',
    shortDesc:
      'Recovery and functional conditioning for sprains, strains, muscle tears, tennis elbow, and runner’s knee.',
    tag: 'Active Recovery',
    iconName: 'Zap',
    recommendedPlan: 'Standard Plan (₹999) or Premium Plan (₹1,699)',
    highlights: [
      'Sprains, strains & muscle tear recovery',
      'Tennis elbow & runner’s knee management',
      'Cupping, kinesio taping, dry needling & IASTM',
      'Gradual return-to-activity exercise planning',
    ],
    idealFor: "Sprains, strains, muscle tears, tennis elbow, and runner's knee.",
  },
  {
    id: 'childrens-therapy',
    title: "Children's Therapy",
    shortDesc:
      'Supportive pediatric physiotherapy for developmental delays, coordination, muscle weakness, and posture (Noida & Greater Noida West).',
    tag: 'Noida & Gr. Noida West',
    iconName: 'Smile',
    recommendedPlan: 'Advanced Plan (₹1,299) — confirm area availability',
    highlights: [
      'Developmental milestone & motor coordination therapy',
      'Gentle muscle strengthening & posture support',
      'Home-routine exercises for parent guidance',
      'Available across Noida & Greater Noida West',
    ],
    idealFor: 'Developmental delays, coordination, muscle weakness, and posture.',
  },
  {
    id: 'specialist-modalities',
    title: 'Specialist Modalities & Manual Therapy',
    shortDesc:
      'Targeted pain relief and tissue recovery using IFT, ultrasound, cupping, kinesio taping, dry needling, IASTM, and Mulligan techniques.',
    tag: 'Advanced Techniques',
    iconName: 'HeartPulse',
    recommendedPlan: 'Standard (₹999) to Premium (₹1,699) depending on technique',
    highlights: [
      'IFT & therapeutic ultrasound electrotherapy',
      'Cupping therapy & kinesio taping',
      'Dry needling & IASTM (instrument-assisted soft tissue)',
      'Mulligan joint mobilization techniques',
    ],
    idealFor: 'Stubborn myofascial tightness, joint restriction, and localized inflammation.',
  },
];

export const HOW_IT_WORKS = [
  {
    step: '1',
    title: 'Book',
    iconName: 'Calendar',
    featured: false,
    desc: 'Share your concern, location, and preferred timing online',
  },
  {
    step: '2',
    title: 'Assess',
    iconName: 'ClipboardCheck',
    featured: false,
    desc: 'Complete evaluation of your condition, mobility, and goals',
  },
  {
    step: '3',
    title: 'Plan',
    iconName: 'FileText',
    featured: true,
    desc: 'A treatment plan matched to your condition, goals, and schedule',
  },
  {
    step: '4',
    title: 'Heal',
    iconName: 'Activity',
    featured: false,
    desc: 'Hands-on therapy, guided exercise, and progress tracking',
  },
  {
    step: '5',
    title: 'Thrive',
    iconName: 'Trophy',
    featured: false,
    desc: 'Return to daily activities with long-term self-care guidance',
  },
];

export const PRICING_PLANS = [
  {
    id: 'standard',
    name: 'Home Visit — Standard Plan',
    price: 999,
    duration: '40–45 minutes per session',
    badge: 'General Pain & Stiffness',
    popular: false,
    description: 'Best for general pain, joint stiffness, and everyday orthopedic mobility care.',
    features: [
      'Per-session rate (therapist travel included)',
      'Certified physiotherapist',
      'Pain-relief & mobility exercises',
      'Manual therapy & electrotherapy',
      'Home exercise recommendations',
    ],
  },
  {
    id: 'advanced',
    name: 'Home Visit — Advanced Plan',
    price: 1299,
    duration: 'Duration confirmed by team',
    badge: 'Neuro & Post-Op Rehab',
    popular: true,
    description: 'Recommended for neurological rehabilitation, post-surgery recovery, and balance training.',
    features: [
      'Per-session rate (therapist travel included)',
      'Specialized physiotherapist',
      'Personalized rehab program',
      'Neuro & post-surgical rehabilitation',
      'Balance & gait training + progress tracking',
      'Caregiver guidance if required',
    ],
  },
  {
    id: 'premium',
    name: 'Home Visit — Premium Plan',
    price: 1699,
    duration: '50–60 minutes per session',
    badge: 'Senior Physio (5+ Yrs)',
    popular: false,
    description: 'Extended session with a senior clinician for complex or long-term recovery programs.',
    features: [
      'Per-session rate (therapist travel included)',
      "Senior physiotherapist (5+ years' experience)",
      'Advanced manual therapy techniques',
      'Customized long-term recovery plan',
      'Priority scheduling & more',
    ],
  },
];

export const ADDITIONAL_OPTIONS = [
  {
    id: 'callback',
    title: 'Free Consultation Callback',
    priceLabel: '₹0',
    subtitle: 'Inquiry & Next-Step Guidance',
    description:
      'Discuss your pain or concern, neighbourhood, and recommended next step before booking. Note: this is a booking inquiry call, not a clinical consultation.',
    cta: 'Request Free Callback',
    visitType: 'Free Consultation Callback (₹0)',
  },
  {
    id: 'online',
    title: 'Online Physiotherapy Consultation',
    priceLabel: '₹499 / consult',
    subtitle: 'Google Meet Video Session',
    description:
      'Conducted over Google Meet (link sent after confirmation). Duration and payment arrangements are confirmed by the team during booking. Does not include a home visit.',
    cta: 'Request Online Consult',
    visitType: 'Online Physiotherapy Consultation (₹499)',
  },
  {
    id: 'clinic',
    title: 'In-Clinic Appointment',
    priceLabel: 'Fee Confirmed on Request',
    subtitle: 'Greater Noida West (9:00 AM – 8:00 PM Daily)',
    description:
      'In-clinic sessions are available daily in Greater Noida West. Inquire through our booking form to confirm clinic appointment availability and applicable session fees.',
    cta: 'Inquire for Clinic Visit',
    visitType: 'In-Clinic Appointment (Confirm Availability & Fees)',
  },
];

export const MONTHLY_EXAMPLES = [
  {
    frequency: '2 visits / week',
    sessions: 8,
    standard: 7992,
    advanced: 10392,
    premium: 13592,
  },
  {
    frequency: '3 visits / week',
    sessions: 12,
    standard: 11988,
    advanced: 15588,
    premium: 20388,
  },
  {
    frequency: '5 visits / week',
    sessions: 20,
    standard: 19980,
    advanced: 25980,
    premium: 33980,
  },
];

export const CLINICIAN_TIERS = [
  {
    id: 'tier-standard',
    title: 'Certified Physiotherapist',
    tierLabel: 'Standard Plan • ₹999 / session',
    duration: '40–45 minutes',
    focus: 'General Pain, Mobility & Stiffness',
    desc: 'Handles knee and joint pain, everyday back/neck stiffness, electrotherapy, manual therapy, and structured home exercises.',
    accent: 'teal',
  },
  {
    id: 'tier-advanced',
    title: 'Specialized Rehab Clinician',
    tierLabel: 'Advanced Plan • ₹1,299 / session',
    duration: 'Duration confirmed by team',
    focus: 'Neuro Rehab, Post-Surgery & Gait Training',
    desc: 'Matched for stroke, Parkinson’s, joint replacement, spine recovery, balance progression, and caregiver coaching.',
    accent: 'blue',
  },
  {
    id: 'tier-premium',
    title: 'Senior Physiotherapist',
    tierLabel: 'Premium Plan • ₹1,699 / session',
    duration: '50–60 minutes',
    focus: "5+ Years' Experience & Priority Scheduling",
    desc: 'Provides extended sessions, advanced manual therapy techniques, and customized long-term recovery programs.',
    accent: 'emerald',
  },
  {
    id: 'tier-pediatric',
    title: 'Pediatric & Posture Specialist',
    tierLabel: 'Noida & Greater Noida West',
    duration: 'Route & plan confirmed on inquiry',
    focus: 'Developmental Milestones & Coordination',
    desc: 'Dedicated support for children’s developmental delays, coordination, muscle weakness, and posture guidance.',
    accent: 'indigo',
  },
];

export const SERVICE_AREAS = {
  Delhi: [
    'Greater Kailash',
    'Defence Colony',
    'Vasant Vihar',
    'Hauz Khas',
    'Saket',
    'Malviya Nagar',
    'Lajpat Nagar',
    'South Extension',
    'Dwarka',
    'Janakpuri',
    'Rohini',
    'Pitampura',
    'Punjabi Bagh',
    'Rajouri Garden',
    'Mayur Vihar',
  ],
  Noida: [
    'Sector 18',
    'Sector 50',
    'Sector 62',
    'Sector 70',
    'Sector 75',
    'Sector 76',
    'Sector 78',
    'Sector 93A',
    'Sector 120',
    'Sector 137',
    'Sector 150',
  ],
  'Greater Noida': [
    'Greater Noida West',
    'Gaur City 1 & 2',
    'Techzone 4',
    'Sector 16 West',
    'Jaypee Greens',
    'Alpha & Beta Sectors',
    'Pari Chowk',
  ],
  Gurgaon: [
    'DLF Phases 1–3',
    'Golf Course Road',
    'Golf Course Ext. Road',
    'Sohna Road',
    'Sectors 46, 49 & 50',
  ],
  Ghaziabad: [
    'Indirapuram',
    'Vaishali',
    'Vasundhara',
    'Crossings Republik',
    'Raj Nagar Extension',
  ],
  Faridabad: [
    'Sector 15',
    'Sector 16',
    'Sector 21',
    'Greater Faridabad',
  ],
};

export const CARE_STANDARDS = [
  {
    title: 'Identical Rates Across Every Listed Area',
    badge: 'Zero Travel Surcharge',
    desc: 'Whether you book in Delhi, Gurgaon, Noida, Greater Noida West, Ghaziabad, or Faridabad, home-visit rates stay ₹999, ₹1,299, or ₹1,699 per session with travel included.',
  },
  {
    title: 'No Advance Payment to Request a Slot',
    badge: 'Transparent Booking',
    desc: 'Submitting the form or asking for a free callback (₹0) starts your inquiry without collecting payment. Our team confirms exact address, timing, therapist match, and route first.',
  },
  {
    title: 'No Multi-Session Package Lock-In',
    badge: 'Pay Per Session',
    desc: 'We do not force discounted multi-session contracts. Your physiotherapist evaluates your response and recommends only the sessions needed for steady recovery.',
  },
  {
    title: '7-Day Flexible Home-Visit Window',
    badge: '8:00 AM – 10:00 PM',
    desc: 'Home visits run seven days a week from approximately 8:00 AM to 10:00 PM, with same-day availability subject to therapist route coverage in your area.',
  },
];

export const RECOVERY_GUIDES = [
  {
    id: 'signs-physio',
    title: 'When Should You Book a Physiotherapy Assessment?',
    readTime: '3 min read',
    summary:
      'Learn when recurring stiffness, radiating sciatica, or balance difficulty warrants a clinical assessment and what your first session covers.',
    content: [
      'Persistent joint stiffness, lower back or neck pain, tingling/numbness, or unsteadiness when walking or standing up are clear signs to book an assessment.',
      'No doctor referral is required to start physiotherapy. During your first home visit, the clinician assesses mobility, strength, and pain triggers before recommending an appropriate plan and session frequency.',
    ],
  },
  {
    id: 'home-vs-online',
    title: 'Home Visit vs. Online Consultation vs. Clinic Care',
    readTime: '4 min read',
    summary:
      'Understand when hands-on home therapy (₹999–₹1,699), a Google Meet consultation (₹499), or an in-clinic visit makes the most sense.',
    content: [
      'Home visits are ideal when travel is painful or difficult — such as post-surgery recovery, stroke rehabilitation, senior fall prevention, or acute back spasms — and rates include therapist travel.',
      'An Online Physiotherapy Consultation (₹499 over Google Meet) helps if you want guided self-care advice or exercise evaluation remotely without a home visit.',
      'In-clinic appointments in Greater Noida West (open daily 9:00 AM – 8:00 PM) are available for patients who prefer visiting a clinic; availability and fees are confirmed by our team upon request.',
    ],
  },
  {
    id: 'monthly-planning',
    title: 'Planning Your Monthly Physiotherapy Budget Clearly',
    readTime: '3 min read',
    summary:
      'How to estimate 4-week rehabilitation costs straightforwardly using per-session rates without hidden fees or package lock-ins.',
    content: [
      'All home-visit plans are billed per session (Standard ₹999, Advanced ₹1,299, Premium ₹1,699) with therapist travel included and no hidden area surcharges.',
      'For example, 2 visits per week for 4 weeks (8 sessions) equals ₹7,992 on Standard, ₹10,392 on Advanced, or ₹13,592 on Premium. Your clinician helps confirm the right weekly frequency after your assessment.',
    ],
  },
];

export const FAQS = [
  {
    q: 'Are home-visit rates the same across all Delhi NCR locations?',
    a: 'Yes. Home-visit rates (₹999 Standard, ₹1,299 Advanced, ₹1,699 Premium) are per session, include therapist travel, and are identical across every listed area in Delhi, Gurgaon, Noida, Greater Noida (including Greater Noida West), Ghaziabad, and Faridabad.',
  },
  {
    q: 'Are there multi-session package discounts?',
    a: 'No multi-session package discounts are published. Monthly cost examples (such as 8, 12, or 20 sessions over 4 weeks) are straightforward multiplications of the per-session rate.',
  },
  {
    q: 'Does submitting a booking form confirm my slot or collect payment?',
    a: 'No. Submitting a request does not confirm an appointment slot or collect payment. Our team reviews your concern, confirms your exact address, timing, therapist match, and route, and finalizes the visit with you.',
  },
  {
    q: 'What is the difference between Free Callback (₹0) and Online Consultation (₹499)?',
    a: 'A Free Consultation Callback (₹0) is an inquiry call to discuss your pain concern, location, and recommended next step — not a clinical consultation. An Online Physiotherapy Consultation (₹499) is conducted over Google Meet (does not include a home visit), with duration and payment arrangements confirmed during booking.',
  },
  {
    q: 'Do I need a doctor’s referral before booking?',
    a: 'No doctor referral is needed to book a home visit, online consultation, or clinic inquiry. If you have medical reports or discharge summaries, keep them ready for your assessment.',
  },
  {
    q: 'What are your operating hours for home visits and clinic visits?',
    a: 'Home visits operate approximately 8:00 AM to 10:00 PM, 7 days a week (same-day visits are generally possible, subject to availability). In-clinic care in Greater Noida West operates daily from 9:00 AM to 8:00 PM — submit a clinic inquiry to confirm availability and fees.',
  },
];
