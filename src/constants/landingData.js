export const REGISTER_URL = 'https://bilingual-job.com/?d=register&t=applicant';

export const NAV_LINKS = [
  { label: 'Why Join', jp: '選ばれる理由', href: '#why-join' },
  { label: 'JLPT Career Tiers', jp: '日本語レベル別', href: '#jlpt-tiers' },
  { label: 'Featured Jobs', jp: '注目求人', href: '#featured-jobs' },
  { label: 'How It Works', jp: '登録の流れ', href: '#how-it-works' },
  { label: 'Stories', jp: '内定者の声', href: '#testimonials' },
];

export const HERO_METRICS = [
  { value: '₱0', label: 'Placement & Processing Fees', sub: '完全無料サポート' },
  { value: '700+', label: 'Multinational Partner Firms', sub: '大手外資・日系企業' },
  { value: '48 hrs', label: 'Average Recruiter Match', sub: 'スピード面談案内' },
];

export const SALARY_SIMULATOR = {
  N5: { baseMin: 35000, baseMax: 52000, track: 'Junior Bilingual Support & Back-Office' },
  N4: { baseMin: 50000, baseMax: 72000, track: 'Customer Success & Operations Coordinator' },
  N3: { baseMin: 72000, baseMax: 102000, track: 'IT Service Desk, Finance & Technical Ops' },
  N2: { baseMin: 95000, baseMax: 135000, track: 'Bridge System Engineer (BrSE) & Team Lead' },
  N1: { baseMin: 120000, baseMax: 165000, track: 'Executive Interpreter & Country Operations' },
};

export const WHY_JOIN_ITEMS = [
  {
    id: 'zero-fee',
    jpTag: '完全無料',
    badge: '100% Free for Applicants',
    title: 'Zero-Fee Placement Support',
    description:
      'Never pay processing, training, or placement fees. Our end-to-end recruitment service is completely free from registration to job offer.',
    highlight: 'Guaranteed ₱0 candidate cost',
  },
  {
    id: 'coaching',
    jpTag: '個別キャリア相談',
    badge: '1-on-1 Bilingual Coaching',
    title: 'Free Career & Interview Consultation',
    description:
      'Get tailored resume polishing, JLPT proficiency calibration, and mock interviews designed around Japanese and multinational hiring standards.',
    highlight: 'Personalized mock interviews',
  },
  {
    id: 'partners',
    jpTag: '厳選企業700社以上',
    badge: 'Direct Employer Access',
    title: '700+ Multinational Employers',
    description:
      'Unlock exclusive roles across BGC, Makati, Ortigas, Cebu, and hybrid/WFH setups that are never posted on public job boards.',
    highlight: 'Direct hiring-manager endorsements',
  },
  {
    id: 'speed',
    jpTag: '専任コンサルタント',
    badge: 'Dedicated Consultants',
    title: 'Precision Language & Role Matching',
    description:
      'Our bilingual consultants match your exact JLPT level, domain skills, and preferred shift schedule so you only interview for roles that fit.',
    highlight: 'Dayshift & hybrid options available',
  },
];

export const JLPT_TIERS = [
  {
    level: 'N5',
    progress: 20,
    japaneseTitle: '基礎レベル • Foundation',
    roleFocus: 'Entry-Level Bilingual Support & Back-Office',
    salaryRange: '₱35,000 – ₱52,000 / mo',
    summary:
      'Ideal for foundational Japanese speakers or fresh graduates entering structured English-Japanese hybrid workflows.',
    sampleRoles: [
      'Junior Bilingual Data & Back-Office Associate',
      'Japanese-English Order Processing Coordinator',
      'Entry-Level Travel & Hospitality Support',
    ],
    idealFor: 'Basic conversational Japanese, Hiragana/Katakana fluency, strong English communication.',
  },
  {
    level: 'N4',
    progress: 40,
    japaneseTitle: '初級レベル • Elementary',
    roleFocus: 'Customer Experience & Operations Coordination',
    salaryRange: '₱50,000 – ₱72,000 / mo',
    summary:
      'Step into client-facing customer support, service desk coordination, and administrative operations for Japanese accounts.',
    sampleRoles: [
      'Japanese Bilingual Customer Service Representative',
      'Accounts Payable / Receivable Bilingual Specialist',
      'HR & Recruitment Coordination Associate',
    ],
    idealFor: 'Everyday workplace comprehension, polite keigo basics, email & chat handling.',
  },
  {
    level: 'N3',
    progress: 65,
    japaneseTitle: '中級レベル • Intermediate (Top Demand)',
    roleFocus: 'IT Service Desk, Finance & Technical Operations',
    salaryRange: '₱72,000 – ₱102,000 / mo',
    summary:
      'Our highest-volume hiring tier. Bridge technical teams and Japanese clients across IT helpdesk, accounting, and business operations.',
    sampleRoles: [
      'Japanese Bilingual IT Service Desk Analyst (Tier 1 & 2)',
      'General Ledger & Financial Reporting Specialist',
      'Bilingual Quality Assurance & Content Moderator',
    ],
    idealFor: 'Confident business conversation, incident troubleshooting, and written documentation.',
  },
  {
    level: 'N2',
    progress: 85,
    japaneseTitle: '上級レベル • Business Proficient',
    roleFocus: 'Bridge Engineering, Consulting & Team Leadership',
    salaryRange: '₱95,000 – ₱135,000 / mo',
    summary:
      'Command premium language allowances in Bridge System Engineer (BrSE), corporate translation, and team leadership positions.',
    sampleRoles: [
      'Bridge System Engineer (BrSE) / Technical Liaison',
      'Senior Bilingual Corporate Interpreter & Translator',
      'Japanese Operations Team Lead / Escalation Specialist',
    ],
    idealFor: 'Fluent business negotiations, technical specifications review, and stakeholder meetings.',
  },
  {
    level: 'N1',
    progress: 100,
    japaneseTitle: '最上級レベル • Native-Level Mastery',
    roleFocus: 'Executive Advisory, Legal/Financial & Management',
    salaryRange: '₱120,000 – ₱165,000+ / mo',
    summary:
      'Lead cross-border strategy, executive interpretation, compliance, and senior operations for flagship multinational headquarters.',
    sampleRoles: [
      'Executive Simultaneous / Consecutive Interpreter',
      'Bilingual Country Operations / Account Manager',
      'Senior Legal, Risk & Compliance Bilingual Consultant',
    ],
    idealFor: 'Near-native nuance, executive reporting, complex legal/technical translation.',
  },
];

export const FEATURED_JOBS = [
  {
    id: 'job-1',
    title: 'Japanese Bilingual IT Service Desk Analyst',
    category: 'IT & Tech Support',
    jlpt: 'JLPT N3 / N2',
    workSetup: 'Hybrid (2x Onsite)',
    location: 'BGC, Taguig',
    salary: '₱80,000 – ₱105,000 / mo',
    shift: 'Dayshift • Weekends Off',
    perks: ['HMO + 2 Dependents', '₱35K Language Allowance', 'WFH Kit Provided'],
    highlights: [
      'Provide Tier 1/2 technical troubleshooting for Japanese enterprise users via phone, chat, and ticketing tools.',
      'Translate incident notes between Japanese end-users and global engineering teams.',
      'Paid ITIL certification and continuous Japanese business communication training.',
    ],
  },
  {
    id: 'job-2',
    title: 'Japanese Customer Success & Account Specialist',
    category: 'Customer Support',
    jlpt: 'JLPT N4 / N3',
    workSetup: 'Hybrid / Onsite',
    location: 'Makati City',
    salary: '₱65,000 – ₱85,000 / mo',
    shift: 'Dayshift • Fixed Weekends Off',
    perks: ['₱30K Signing Bonus', '13th & 14th Month Pay', 'JLPT Exam Sponsorship'],
    highlights: [
      'Manage B2B client inquiries and onboarding workflows for a leading Tokyo-based SaaS platform.',
      'Collaborate with product specialists to resolve account requests with high customer satisfaction.',
      'Clear promotion track into Senior Account Manager within 12 months.',
    ],
  },
  {
    id: 'job-3',
    title: 'Bilingual General Accounting & Finance Analyst',
    category: 'Finance & Accounting',
    jlpt: 'JLPT N3 / N2',
    workSetup: 'Hybrid',
    location: 'Ortigas, Pasig',
    salary: '₱75,000 – ₱98,000 / mo',
    shift: 'Dayshift • Flexible Core Hours',
    perks: ['Performance Bonus', 'CPA / JLPT Incentives', 'HMO Day 1'],
    highlights: [
      'Handle month-end closing, reconciliations, and financial reporting for Japan regional subsidiaries.',
      'Communicate directly with Tokyo finance counterparts regarding invoice and audit queries.',
      'SAP and cloud ERP training provided during onboarding.',
    ],
  },
  {
    id: 'job-4',
    title: 'Bridge System Engineer (Web & Cloud Projects)',
    category: 'IT & Engineering',
    jlpt: 'JLPT N2 / N1',
    workSetup: 'Full Remote / Hybrid',
    location: 'Metro Manila / Remote',
    salary: '₱110,000 – ₱145,000 / mo',
    shift: 'Dayshift • Flextime',
    perks: ['Full Remote Option', 'Annual Japan Business Trip', 'Premium Tech Stipend'],
    highlights: [
      'Act as the technical bridge between Japanese product owners and Philippine full-stack engineering squads.',
      'Review system specifications, lead sprint demos in Japanese, and ensure release quality.',
      'Ideal for bilingual developers or QA engineers transitioning into technical leadership.',
    ],
  },
  {
    id: 'job-5',
    title: 'Japanese Bilingual HR & Admin Coordinator',
    category: 'Admin & HR',
    jlpt: 'JLPT N4 / N3',
    workSetup: 'Hybrid',
    location: 'Cebu IT Park / Makati',
    salary: '₱55,000 – ₱72,000 / mo',
    shift: 'Dayshift • Fixed Weekends Off',
    perks: ['HMO Day 1', 'Rice & Clothing Allowance', 'Career Growth Path'],
    highlights: [
      'Coordinate expatriate onboarding, visa documentation, and bilingual internal communications.',
      'Maintain employee records and support regional HR policy rollouts.',
      'Supportive multinational team culture with structured mentorship.',
    ],
  },
  {
    id: 'job-6',
    title: 'Bilingual Back-Office Data & Order Specialist',
    category: 'Admin & Operations',
    jlpt: 'JLPT N5 / N4',
    workSetup: 'Hybrid',
    location: 'Quezon City',
    salary: '₱45,000 – ₱60,000 / mo',
    shift: 'Dayshift • Weekends Off',
    perks: ['Entry-Level Friendly', 'Paid Language Upskilling', 'HMO + Life Insurance'],
    highlights: [
      'Verify Japanese purchase orders, product catalogs, and logistics records with high accuracy.',
      'Minimal phone work—focused on written Japanese reading, data validation, and email coordination.',
      'Great launchpad for JLPT N5/N4 passers building corporate bilingual experience.',
    ],
  },
];

export const ONBOARDING_STEPS = [
  {
    step: '01',
    jp: '無料登録',
    title: 'Register Online in 2 Minutes',
    description:
      'Create your free applicant profile on Bilingual Job and indicate your target language, JLPT level, and preferred work setup.',
  },
  {
    step: '02',
    jp: 'キャリア面談',
    title: 'Initial Screening & Career Coaching',
    description:
      'Meet with a dedicated J-K Network consultant for a quick language check, salary benchmarking, and personalized resume tips.',
  },
  {
    step: '03',
    jp: '企業面接',
    title: 'Fast-Track Client Interviews',
    description:
      'Get endorsed directly to hiring managers at top Japanese and global companies—with full interview prep before every round.',
  },
  {
    step: '04',
    jp: '内定・入社',
    title: 'Receive Your Offer & Onboard',
    description:
      'Compare competitive job offers with transparent compensation packages and start your new bilingual career with zero fees.',
  },
];

export const TESTIMONIALS = [
  {
    id: 't1',
    initials: 'KM',
    name: 'Kenji M.',
    role: 'Japanese IT Service Desk Analyst',
    badge: 'JLPT N3',
    location: 'Placed in BGC, Taguig',
    quote:
      'I passed N3 last year and had no IT background. My J-K Network recruiter coached me through the technical interview and helped me land an ₱85,000 hybrid role in under two weeks.',
  },
  {
    id: 't2',
    initials: 'CD',
    name: 'Clarissa D.',
    role: 'Bilingual Finance & AP Specialist',
    badge: 'JLPT N2',
    location: 'Placed in Makati City',
    quote:
      'Everything was completely free and transparent. They matched me with a Japanese manufacturing firm offering dayshift hours, weekends off, and a 45% salary increase.',
  },
  {
    id: 't3',
    initials: 'RS',
    name: 'Rafael S.',
    role: 'Junior Bilingual Operations Associate',
    badge: 'JLPT N4',
    location: 'Placed in Ortigas, Pasig',
    quote:
      'Even with an N4 certificate, J-K Network found a role that valued my conversational skills and supported my N3 progression. Best career decision I made after graduation.',
  },
];