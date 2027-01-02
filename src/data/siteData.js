// Paste your deployed Google Apps Script Web App URL below to save reservations to Google Sheets:
export const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwWbQgJdnZOvDE2Dx2l5c2nWW3_X7EM8aPmfH6L5PnomuoIYO_EYLAlM4tDKLyPo99knQ/exec';

export const THEMES = [
  { id: 'sage', label: 'Pastel Sage', color: '#4A826B' },
  { id: 'ocean', label: 'Pastel Sky', color: '#3B6CA8' },
  { id: 'terracotta', label: 'Pastel Peach', color: '#B56E5C' },
  { id: 'lavender', label: 'Pastel Lavender', color: '#715D9E' },
];

export const APPROACH_STEPS = [
  {
    num: 1,
    title: 'We Listen First',
    desc: 'Your story, daily habits, and nervous system guide every session.',
  },
  {
    num: 2,
    title: 'Whole-Body View',
    desc: 'We look beyond the ache to how your ribs, hips, and feet work together.',
  },
  {
    num: 3,
    title: 'Unhurried Hands',
    desc: 'Full 60-minute one-on-one care with slow release and gentle breath.',
  },
  {
    num: 4,
    title: 'Move With Ease',
    desc: 'Soft, guided mobility that rebuilds quiet confidence in your joints.',
  },
  {
    num: 5,
    title: 'Lasting Calm',
    desc: 'Simple daily resets you can carry home long after your session ends.',
  },
];

export const SESSIONS = [
  {
    id: 'knee-joint',
    title: 'Knee & Joint Pain',
    desc: 'Targeted physiotherapy for arthritis, ligament/ACL injuries, joint stiffness, and post-surgery knee recovery.',
    placeholder: 'Add photo · Knee & Joint Pain',
    image: '/images/knee-joint.jpg',
  },
  {
    id: 'back-neck',
    title: 'Back & Neck Pain',
    desc: 'Evidence-based relief for lower back pain, neck stiffness, sciatica, and herniated disc concerns at home.',
    placeholder: 'Add photo · Back & Neck Pain',
    image: '/images/back-neck.jpg',
  },
  {
    id: 'neuro-rehab',
    title: 'Neurological Rehabilitation',
    desc: 'Specialized one-on-one rehabilitation for stroke, Parkinson’s, paralysis, spinal cord injury, and multiple sclerosis (MS).',
    placeholder: 'Add photo · Neurological Rehab',
    image: '/images/neuro-rehab.jpg',
  },
  {
    id: 'post-surgery',
    title: 'Post-Surgery Recovery',
    desc: 'Structured recovery after joint replacement, spine surgery, or fracture fixation in the safety of your home.',
    placeholder: 'Add photo · Post-Surgery Recovery',
    image: '/images/post-surgery.jpg',
  },
  {
    id: 'senior-care',
    title: 'Fall Prevention & Senior Care',
    desc: 'Dedicated balance training, strength recovery, and home safety guidance for seniors experiencing weakness or fear of falling.',
    placeholder: 'Add photo · Fall Prevention & Senior Care',
    image: '/images/senior-care.jpg',
  },
  {
    id: 'sports-injuries',
    title: 'Sports & Fitness Injuries',
    desc: 'Recovery and functional conditioning for sprains, strains, muscle tears, tennis elbow, and runner’s knee.',
    placeholder: 'Add photo · Sports & Fitness Injuries',
    image: '/images/sports-injuries.jpg',
  },
  {
    id: 'childrens-therapy',
    title: 'Children’s Therapy',
    desc: 'Supportive pediatric physiotherapy for developmental delays, coordination, muscle weakness, and posture (Noida & Greater Noida West).',
    placeholder: 'Add photo · Children’s Therapy',
    image: '/images/childrens-therapy.jpg',
  },
  {
    id: 'manual-therapy',
    title: 'Specialist Modalities & Manual Therapy',
    desc: 'Targeted pain relief and tissue recovery using IFT, ultrasound, cupping, kinesio taping, dry needling, IASTM, and manual therapy techniques.',
    placeholder: 'Add photo · Specialist Modalities',
    image: '/images/manual-therapy.jpg',
  },
];

export const PRICING_PLANS = [
  {
    id: 'standard',
    name: 'Standard Plan',
    price: '₹999',
    duration: '40–45 minutes',
    featured: false,
    cta: 'Book Standard →',
    btnClass: 'btn-sage',
    features: [
      'Certified physiotherapist',
      'Pain-relief & mobility exercises',
      'Manual therapy & electrotherapy',
      'Home exercise recommendations',
      'Best for general pain & stiffness',
    ],
  },
  {
    id: 'advanced',
    name: 'Advanced Plan',
    price: '₹1,299',
    duration: 'Duration confirmed by team',
    featured: true,
    badge: 'Most Chosen',
    cta: 'Book Advanced →',
    btnClass: 'btn-primary',
    features: [
      'Specialized physiotherapist',
      'Personalized rehab program',
      'Neuro & post-surgical rehabilitation',
      'Balance & gait training',
      'Progress tracking & adjustments',
      'Caregiver guidance if required',
    ],
  },
  {
    id: 'premium',
    name: 'Premium Plan',
    price: '₹1,699',
    duration: '50–60 minutes',
    featured: false,
    cta: 'Book Premium →',
    btnClass: 'btn-sage',
    features: [
      'Senior physiotherapist (5+ years’ experience)',
      'Advanced manual therapy techniques',
      'Customized long-term recovery plan',
      'Priority scheduling & more',
    ],
  },
];

export const FOUR_WEEK_ESTIMATES = [
  {
    freq: '2 visits / week',
    sessions: '8 sessions total',
    standard: '₹7,992',
    advanced: '₹10,392',
    premium: '₹13,592',
  },
  {
    freq: '3 visits / week',
    sessions: '12 sessions total',
    standard: '₹11,988',
    advanced: '₹15,588',
    premium: '₹20,388',
  },
  {
    freq: '5 visits / week',
    sessions: '20 sessions total',
    standard: '₹19,980',
    advanced: '₹25,980',
    premium: '₹33,980',
  },
];

export const PRACTITIONERS = [
  {
    name: 'Dr. Maya Kapoor',
    role: 'Lead Physiotherapist & Structural Integrator',
    bio: 'Specializes in chronic neck/back tension, posture reorganization, and calm nervous-system-informed recovery. Over 10 years of clinical experience.',
    tags: ['Structural Alignment', 'Chronic Pain', 'Breathwork'],
    label: 'Book with Dr. Maya →',
  },
  {
    name: 'Dr. Arjun Mehta',
    role: 'Orthopedic & Movement Physiotherapist',
    bio: 'Helps active adults, runners, and desk professionals recover from joint pain, hip tightness, and recurring strains through patient, intelligent movement.',
    tags: ['Joint Rehab', 'Mobility', 'Post-Injury'],
    label: 'Book with Dr. Arjun →',
  },
];

export const FAQS = [
  {
    q: 'Will physiotherapy or structural work hurt?',
    a: 'Never sharply. You may feel a slow, reassuring sense of release or gentle stretch, and we check in with you continuously. Calm, safe pressure helps your nervous system actually let go.',
  },
  {
    q: 'What should I wear to my session?',
    a: 'Soft, comfortable clothing you can breathe and move easily in — like cotton trousers, leggings, or a relaxed tee. We also provide fresh linen draping for warmth and modesty.',
  },
  {
    q: 'How many sessions will I need?',
    a: 'Recent tightness often softens noticeably in 1–2 visits. Deeper postural patterns typically respond best to a gentle series of 4–6 sessions spaced calmly over a few weeks. There is never pressure to commit upfront.',
  },
  {
    q: 'Do I need a doctor’s referral?',
    a: 'No referral is required. If you have recent scans or reports, feel free to bring them along — otherwise we start fresh with a thorough, unhurried movement conversation.',
  },
  {
    q: 'What if I need to reschedule?',
    a: 'Life happens. You can reschedule or cancel free of charge up to 12 hours before your appointment via your confirmation link or a quick message.',
  },
];

export const STUDY_VIEWS = {
  local: {
    kicker: '01 / A gentle place to begin',
    title: 'Where you feel it.',
    copy: 'A local view helps us acknowledge your discomfort clearly — a stiff neck, tight jaw, or tired shoulder. It is where we start listening, never where we stop looking.',
  },
  global: {
    kicker: '02 / Connected relationships',
    title: 'Everything whispers to everything else.',
    copy: 'When the head drifts slightly forward or aside, the rib cage, spine, and pelvis softly counter-balance. Easing one area becomes gentler when the whole chain is invited to soften.',
  },
  gravity: {
    kicker: '03 / Effortless support',
    title: 'Let gravity carry you.',
    copy: 'When segments rest closer to your vertical axis, muscles no longer have to brace all day just to keep you upright. Calm alignment frees breath, balance, and quiet energy.',
  },
};

export const QUIZ_RECOMMENDATIONS = {
  neck: {
    title: 'Soften the upper chain.',
    service: 'Back & Neck Pain',
    specialist: 'Dr. Maya Kapoor',
    copy: 'Desk posture and subtle breath-holding quietly keep the neck working overtime. Gentle release of the jaw, collarbones, and upper ribs often brings surprising calm.',
    routine: [
      {
        name: 'Slow Chin Float',
        time: '60 sec',
        desc: 'Sit tall and glide the back of your head gently backward as if resting on a warm cushion. Release slowly on each exhale.',
      },
      {
        name: 'Collarbone Sigh',
        time: '90 sec',
        desc: 'Let your shoulders drop away from your ears. Inhale softly into the side ribs for 4 counts, sigh out softly for 6.',
      },
      {
        name: 'Supported Neck Unwind',
        time: '2 min',
        desc: 'Tilt your right ear gently toward your shoulder while relaxing your jaw. Breathe steadily, then switch sides.',
      },
    ],
  },
  back: {
    title: 'Give your lower spine breathing room.',
    service: 'Back & Neck Pain',
    specialist: 'Dr. Maya Kapoor',
    copy: 'Lower back discomfort is often a story about tired hips and a braced rib cage. Restoring gentle pelvic ease lets your spine lengthen without effort.',
    routine: [
      {
        name: 'Constructive Rest',
        time: '2 min',
        desc: 'Lie on your back with knees bent and feet flat. Rest both hands on your lower belly and let your lower back melt into the floor.',
      },
      {
        name: 'Slow Knee Sway',
        time: '90 sec',
        desc: 'Let both knees drift gently side to side within a completely comfortable range, following each motion with a slow exhale.',
      },
      {
        name: 'Pelvic Soft Tilt',
        time: '60 sec',
        desc: 'Gently rock your pelvis toward your heels and back, moving with just 20% effort.',
      },
    ],
  },
  joints: {
    title: 'Rebuild quiet confidence in movement.',
    service: 'Knee & Joint Pain',
    specialist: 'Dr. Arjun Mehta',
    copy: 'Joints calm down best when they feel supported and unhurried. Smooth, pain-free arcs paired with steady breath help restore natural glide.',
    routine: [
      {
        name: 'Supported Hip Circles',
        time: '90 sec',
        desc: 'Standing lightly beside a wall, trace slow small circles with one knee, keeping the standing leg soft and steady.',
      },
      {
        name: 'Seated Ankle Waves',
        time: '60 sec',
        desc: 'Flex and point each foot smoothly through the full comfortable range to wake up lower-body circulation.',
      },
      {
        name: 'Gentle Cat-Cow Flow',
        time: '2 min',
        desc: 'Move slowly between a soft arch and gentle round on all fours, letting your breath lead each transition.',
      },
    ],
  },
  stress: {
    title: 'Settle the nervous system first.',
    service: 'Specialist Modalities & Manual Therapy',
    specialist: 'Dr. Maya Kapoor',
    copy: 'When life runs fast, the body quietly guards itself through tight shoulders, jaw, and shallow ribs. Slow exhalations signal safety so muscles can finally soften.',
    routine: [
      {
        name: '4–4–6 Grounding Breath',
        time: '2 min',
        desc: 'Inhale gently through your nose for 4 counts, pause softly for 4, and exhale slowly for 6.',
      },
      {
        name: 'Progressive Jaw Release',
        time: '90 sec',
        desc: 'Unclench your back teeth and let your tongue rest softly on the floor of your mouth while scanning down to your hands.',
      },
      {
        name: 'Rib-Cage Expansion',
        time: '90 sec',
        desc: 'Wrap both hands gently around your lower ribs and breathe wide into your palms without lifting your shoulders.',
      },
    ],
  },
};

export const TIME_SLOTS = ['09:30', '11:00', '14:00', '16:30', '18:00'];
