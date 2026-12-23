export type RoutePath = '/' | '/services' | '/contact';

export const STUDIO_MEDIA = {
  heroShowcase: '/src/assets/images/hero_product_showcase_1798032569838.jpg',
  heroStudio: '/src/assets/images/hero_fluxurious_studio_1798031758011.jpg',
  workFintech: '/src/assets/images/work_fintech_platform_1798031759217.jpg',
  workWebEng: '/src/assets/images/service_web_engineering_1798032571602.jpg',
  workMobile: '/src/assets/images/work_mobile_commerce_1798031758172.jpg',
  workDesignSystem: '/src/assets/images/work_design_system_1798031761407.jpg',
  workGrowth: '/src/assets/images/service_growth_collateral_1798032569312.jpg',
  sprintCollab: '/src/assets/images/studio_sprint_collab_1798031760948.jpg',
  contactStudio: '/src/assets/images/contact_mumbai_studio_1798032572055.jpg',
} as const;

export const STUDIO_INFO = {
  name: 'Fluxurious Tech',
  domain: 'fluxurioustech.com',
  email: 'fluxurioustech@gmail.com',
  phoneDisplay: '+91 85919 03004',
  phoneHref: 'tel:+918591903004',
  whatsappHref:
    'https://wa.me/918591903004?text=Hi%20Fluxurious%20Tech%2C%20I%27d%20like%20to%20discuss%20a%20new%20project.',
  location: 'Thane, Mumbai Metro, India',
  timezone: 'IST (UTC+5:30)',
  responseNote: 'Direct founder & lead engineer reply within 24 hours.',
} as const;

export const TECH_STACK = [
  'React',
  'Next.js',
  'TypeScript',
  'Tailwind CSS',
  'Framer Motion',
  'Node.js',
  'Express',
  'Python',
  'PostgreSQL',
  'MongoDB',
  'Redis',
  'Flutter',
] as const;

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  duration: string;
  category: string;
  image: string;
  imageAlt: string;
  deliverables: string[];
  bestFor: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'mvp-studio',
    index: '01',
    title: 'MVP Studio',
    shortDesc:
      'Turn an early product concept into a launch-ready web or mobile release through structured sprints.',
    fullDesc:
      'For focused deliverables like an MVP prototype or landing page, turnaround is 3 to 7 days. Full custom web and mobile releases ship cleanly in structured 4-week sprints with zero shortcuts.',
    duration: '1–4 Weeks',
    category: 'MVP & Product',
    image: STUDIO_MEDIA.heroShowcase,
    imageAlt: 'Floating laptop and smartphone displaying deep cobalt software wireframes on travertine plinth',
    deliverables: [
      'Strategy sprint, user journeys & locked milestone scope',
      'High-fidelity UI in Figma & production React / Next.js',
      'Backend API, auth & PostgreSQL / MongoDB setup',
      'Lighthouse optimization, deployment & full handover',
    ],
    bestFor: 'Founders validating a new product before hiring a full internal team.',
  },
  {
    id: 'web-development',
    index: '02',
    title: 'Web Development',
    shortDesc:
      'Custom websites, SaaS portals, and e-commerce platforms engineered for speed, clarity, and 95+ PageSpeed.',
    fullDesc:
      'We build with React, Next.js, TypeScript, Tailwind CSS, and Node.js—tuned for sub-second loads, responsive precision, and clean codebases built to scale.',
    duration: '2–4 Weeks',
    category: 'Web',
    image: STUDIO_MEDIA.workWebEng,
    imageAlt: 'Ultrawide studio monitor showing geometric dark-mode web layout grids and cobalt accent blocks',
    deliverables: [
      'Custom responsive frontend with smooth motion design',
      'SEO base meta tags, OpenGraph & JSON-LD structured data',
      'Payment gateways (Stripe / Razorpay) & CRM sync',
      'Production deployment with SSL, DNS & CI previews',
    ],
    bestFor: 'Startups and brands launching high-converting websites or SaaS tools.',
  },
  {
    id: 'mobile-apps',
    index: '03',
    title: 'Mobile Applications',
    shortDesc:
      'Cross-platform iOS and Android apps built in Flutter with calm navigation and fast everyday interactions.',
    fullDesc:
      'From interactive prototypes to app-store launch kits, we engineer mobile products tuned for touch ergonomics, instant feedback, and dependable offline handling.',
    duration: '4 Weeks',
    category: 'Mobile',
    image: STUDIO_MEDIA.workMobile,
    imageAlt: 'Minimalist black smartphone leaning against fluted concrete wall showing cobalt mobile interface',
    deliverables: [
      'Cross-platform iOS & Android application in Flutter',
      'Interactive Figma click-through prototype',
      'Push notifications, auth & REST / GraphQL APIs',
      'TestFlight & Google Play Console release preparation',
    ],
    bestFor: 'Teams bringing consumer, booking, or field-operations workflows to mobile.',
  },
  {
    id: 'design-systems',
    index: '04',
    title: 'UI/UX & Design Systems',
    shortDesc:
      'Cohesive Figma libraries, typographic scales, and reusable component tokens that accelerate every release.',
    fullDesc:
      'We unify web, dashboard, and mobile screens under one disciplined design language so your team ships consistent, accessible interfaces in hours instead of days.',
    duration: '1–3 Weeks',
    category: 'Design',
    image: STUDIO_MEDIA.workDesignSystem,
    imageAlt: 'Overhead studio flat-lay of white grid cards, cobalt swatch, charcoal block, ruler, and stylus',
    deliverables: [
      'Typography hierarchy, spacing & color token architecture',
      'Modular Figma component library with interactive states',
      'Reusable React / Tailwind component primitives',
      'Developer handoff documentation & adoption walkthrough',
    ],
    bestFor: 'Growing product teams aligning brand identity across web and mobile.',
  },
  {
    id: 'growth-support',
    index: '05',
    title: 'Backend, AI & Launch Collateral',
    shortDesc:
      'Scalable APIs, LLM integrations, and sharp launch visuals built directly beside your product sprint.',
    fullDesc:
      'Whether integrating OpenAI/LLM models, webhooks, and custom dashboards—or producing product demo visuals and pitch assets—we cover the full path from build to launch.',
    duration: 'Sprint Add-on',
    category: 'Systems & Growth',
    image: STUDIO_MEDIA.workGrowth,
    imageAlt: 'Editorial flat-lay of digital storyboards, camera lens, laptop edge, and cobalt accent card',
    deliverables: [
      'Custom REST / GraphQL APIs, Node.js, Python & Redis',
      'OpenAI/LLM workflows & third-party webhook sync',
      'Product launch visuals, demo edits & social templates',
      '30-day post-launch warranty covering bugs & tuning',
    ],
    bestFor: 'High-growth teams connecting existing infrastructure and preparing launch.',
  },
];

export interface SprintWeek {
  week: string;
  label: string;
  title: string;
  summary: string;
  outputs: string[];
  checkpoint: string;
}

export const SPRINT_WEEKS: SprintWeek[] = [
  {
    week: '01',
    label: 'Week 01',
    title: 'Strategy & UX Architecture',
    summary:
      'We align directly with founders on business objectives, map core user journeys, and lock the exact milestone scope with zero surprise invoices.',
    outputs: [
      'Locked MVP feature boundary & flat-fee milestone map',
      'Low-fidelity screen flows & information architecture',
      'System specs, database schema & API contract',
      'Kickoff within 48 hours on GitHub & WhatsApp/Slack',
    ],
    checkpoint: 'End-of-week architecture review & scope sign-off',
  },
  {
    week: '02',
    label: 'Week 02',
    title: 'High-Fidelity UI & Core Backend',
    summary:
      'Wireframes become high-contrast responsive interfaces while core backend models, authentication, and endpoints take shape in parallel.',
    outputs: [
      'High-fidelity desktop & mobile Figma UI screens',
      'Reusable design tokens & interactive prototype',
      'Core backend services, auth & database migrations',
      'Live staging link updated directly from Git',
    ],
    checkpoint: 'Interactive prototype & staging walkthrough',
  },
  {
    week: '03',
    label: 'Week 03',
    title: 'Full Integration & APIs',
    summary:
      'Frontend, APIs, payment gateways (Stripe/Razorpay), CRMs, and real-time workflows connect together with smooth motion choreography.',
    outputs: [
      'All primary workflows wired to live endpoints',
      'Payments, CRM sync, webhooks or LLM hooks',
      'Responsive polish & Framer Motion transitions',
      'Error handling, form validation & empty states',
    ],
    checkpoint: 'Feature-complete staging demo & feedback sweep',
  },
  {
    week: '04',
    label: 'Week 04',
    title: 'QA, Lighthouse & Production Launch',
    summary:
      'We tune for sub-second speed and 95+ PageSpeed scores, complete cross-device QA, deploy live, and transfer 100% IP ownership.',
    outputs: [
      'Cross-browser QA & Core Web Vitals optimization',
      'Live production launch with SSL, DNS & SEO schema',
      'Full GitHub repository & Figma token handover',
      '30-day post-launch warranty & support active',
    ],
    checkpoint: 'Production launch & full IP handover session',
  },
];

export type WorkFilter = 'All' | 'Web Development' | 'Web Design' | 'Mobile Apps';

export interface ShowcaseItem {
  id: string;
  title: string;
  subheader: string;
  category: Exclude<WorkFilter, 'All'>;
  timeline: string;
  image: string;
  imageAlt: string;
  summary: string;
  challenge: string;
  solution: string;
  deliverables: string[];
  serviceId: string;
  tags: string[];
}

export const SHOWCASE_ITEMS: ShowcaseItem[] = [
  {
    id: 'netwealth-india',
    title: 'NetWealth India',
    subheader: 'Premium Website for a Modern Fintech Brand',
    category: 'Web Development',
    timeline: '4 Weeks',
    image: STUDIO_MEDIA.workFintech,
    imageAlt: 'Space-black laptop on travertine table displaying modern fintech web interface grids',
    summary:
      'Built a sleek, responsive platform for a finance company offering credit, loans, insurance, and investment tools.',
    challenge:
      'Financial offerings across credit, insurance, and investments often feel fragmented and dense on mobile screens, lowering visitor trust and inquiries.',
    solution:
      'Structured clear product pathways, fast comparison views, and disciplined typography so prospective clients grasp services and submit inquiries in seconds.',
    deliverables: [
      'Custom responsive fintech web architecture',
      'Service pathways for credit, loans & insurance',
      'SEO meta setup & performance optimization',
      'Lead capture flows & mobile polish',
    ],
    serviceId: 'web-development',
    tags: ['Fintech', 'React', 'Responsive Web'],
  },
  {
    id: 'emergentos',
    title: 'EmergentOS',
    subheader: 'Advisory Operations Platform for Financial Brokers',
    category: 'Web Development',
    timeline: '4 Weeks',
    image: STUDIO_MEDIA.workWebEng,
    imageAlt: 'Ultrawide monitor at minimalist oak desk showing advisory SaaS workspace layout',
    summary:
      'Built a comprehensive SaaS platform for financial advisors featuring client onboarding automation, CRM, premium tracking, and compliance-ready workflows.',
    challenge:
      'Brokers were balancing manual spreadsheets, scattered client documents, and renewal reminders across multiple disconnected tools.',
    solution:
      'Engineered one fast, secure workspace combining onboarding automation, structured CRM pipelines, and live premium tracking under a crisp interface.',
    deliverables: [
      'End-to-end SaaS dashboard & workspace UI',
      'Automated onboarding & compliance workflows',
      'CRM & premium renewal tracking tables',
      'Role-based access & API architecture',
    ],
    serviceId: 'mvp-studio',
    tags: ['SaaS MVP', 'TypeScript', 'Workflow CRM'],
  },
  {
    id: 'bayside-sports',
    title: 'Bayside Sports Redesign',
    subheader: 'Scalable Online Store',
    category: 'Mobile Apps',
    timeline: '4 Weeks',
    image: STUDIO_MEDIA.workMobile,
    imageAlt: 'Minimalist smartphone against fluted concrete wall showing mobile storefront cards',
    summary:
      'Revamped the site for speed, clarity, and energy so fans and players connect with the action in seconds.',
    challenge:
      'Slow catalog rendering and cluttered mobile navigation caused high drop-offs for returning buyers browsing on smartphones.',
    solution:
      'Rebuilt the storefront experience around crisp mobile hierarchy, fast product discovery, and streamlined checkout tuned for speed.',
    deliverables: [
      'Mobile-first e-commerce redesign & build',
      'Fast category filtering & product views',
      'Streamlined cart & checkout ergonomics',
      'Core Web Vitals tuning for 95+ speed',
    ],
    serviceId: 'mobile-apps',
    tags: ['E-Commerce', 'Mobile-First', 'Speed Tuning'],
  },
  {
    id: 'aarohan',
    title: 'Aarohan',
    subheader: 'Education for every dream',
    category: 'Web Design',
    timeline: '3 Weeks',
    image: STUDIO_MEDIA.workDesignSystem,
    imageAlt: 'Minimalist design system flat-lay with grid cards, cobalt swatch, and drafting ruler',
    summary:
      'Designed a platform to uplift underserved students: accessible, inspiring, and built to break barriers.',
    challenge:
      'Educational initiatives need warm, accessible navigation that works smoothly across low-bandwidth connections and smaller devices.',
    solution:
      'Crafted an inclusive design system, calm reading hierarchy, and crystal-clear student pathways with high contrast legibility.',
    deliverables: [
      'Accessible typography & color token system',
      'Program discovery & student resource flows',
      'Responsive Figma component library',
      'Developer handoff kit & guidelines',
    ],
    serviceId: 'design-systems',
    tags: ['EdTech', 'UI/UX', 'Design System'],
  },
  {
    id: 'blingxbeyond',
    title: 'BlingxBeyond',
    subheader: 'Timeless Fashion & Jewelry',
    category: 'Web Design',
    timeline: '3 Weeks',
    image: STUDIO_MEDIA.workGrowth,
    imageAlt: 'Editorial flat-lay of digital storyboards, camera lens, and architectural prints on limestone',
    summary:
      'Designed an e-commerce platform for premium jewelry and fashion accessories, where elegant design meets seamless shopping experience.',
    challenge:
      'Premium accessories demand generous breathing room and editorial photography rather than crowded discount-store templates.',
    solution:
      'Paired refined visual storytelling, tactile grid pacing, and frictionless product detail pages for confident browsing and purchasing.',
    deliverables: [
      'Editorial storefront art direction & UI',
      'Product showcase & collection templates',
      'Mobile shopping & quick-view flows',
      'Visual launch asset kit',
    ],
    serviceId: 'growth-support',
    tags: ['Fashion', 'E-Commerce', 'Brand UI'],
  },
  {
    id: 'gamers-tech-republic',
    title: 'Gamers Tech Republic',
    subheader: 'Premium Esports Gaming Cafe Website',
    category: 'Web Development',
    timeline: '3 Weeks',
    image: STUDIO_MEDIA.heroStudio,
    imageAlt: 'Architectural daylight studio workspace representing custom web build engineering',
    summary:
      'Designed a high-energy esports cafe website featuring dual-zone booking, custom PC build configurator, and competitive leaderboards for Thane’s premier gaming arena.',
    challenge:
      'Players needed an instant way to reserve dual-zone stations, explore PC hardware builds, and track local leaderboard rankings online.',
    solution:
      'Delivered an interactive web platform with seamless zone booking, visual build configurators, and responsive leaderboard tables.',
    deliverables: [
      'Dual-zone station booking experience',
      'Interactive PC build configurator flow',
      'Competitive leaderboard views',
      'Fast local SEO launch for Thane arena',
    ],
    serviceId: 'web-development',
    tags: ['Interactive Web', 'Booking', 'Thane'],
  },
];

export interface TestimonialItem {
  name: string;
  role: string;
  initials: string;
  quote: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    name: 'Ishant Yadav',
    role: 'Founder of TechStartup',
    initials: 'IY',
    quote:
      "Since integrating this solution into our workflow, we've experienced a significant improvement in efficiency and collaboration.",
  },
  {
    name: 'Luziana DMello',
    role: 'CEO of Digital Solutions',
    initials: 'LD',
    quote:
      'The speed and precision with which they executed our project was remarkable. Their innovative approach and technical expertise helped us launch ahead of schedule.',
  },
  {
    name: 'Shardul Bhande',
    role: 'Product Manager at Innovation Co',
    initials: 'SB',
    quote:
      'From concept to launch, Fluxurious demonstrated exceptional professionalism. Their agile methodology and clear communication made the development process smooth and efficient.',
  },
];

export interface EngagementModel {
  id: string;
  name: string;
  price: string;
  cadence: string;
  summary: string;
  includes: string[];
  serviceId: string;
}

export const ENGAGEMENT_MODELS: EngagementModel[] = [
  {
    id: 'starter-sprint',
    name: 'Starter Sprint',
    price: '$2,499',
    cadence: 'Flat-fee · Rapid Web MVP',
    summary:
      'For founders launching a focused web MVP, conversion-ready website, or interactive prototype in record time.',
    includes: [
      '3–7 day prototype or structured sprint build',
      'Custom responsive UI & smooth motion',
      'SEO meta tags, OpenGraph & live launch',
      'Full GitHub repository ownership',
    ],
    serviceId: 'web-development',
  },
  {
    id: 'pro-fullstack',
    name: 'Pro Full-Stack Sprint',
    price: '$4,999',
    cadence: 'Flat-fee · 4-Week Flagship',
    summary:
      'Complete custom web platform or MVP with dedicated backend architecture, APIs, auth, and weekly staging demos.',
    includes: [
      'Locked strategy scope & UX architecture',
      'Custom Figma design system & React frontend',
      'Dedicated backend API, database & integrations',
      'QA, Lighthouse tuning & 30-day warranty',
    ],
    serviceId: 'mvp-studio',
  },
  {
    id: 'custom-mobile',
    name: 'Mobile & Growth Partner',
    price: 'Custom',
    cadence: 'Scoped per roadmap',
    summary:
      'Cross-platform Flutter iOS & Android apps, ongoing feature sprints, AI workflows, and launch collateral.',
    includes: [
      'iOS & Android cross-platform build in Flutter',
      'LLM / OpenAI & CRM / payment integrations',
      'Weekly staging previews & direct WhatsApp line',
      '30-day post-launch warranty & tuning',
    ],
    serviceId: 'mobile-apps',
  },
];

export interface FaqItem {
  id: number;
  category: 'Process & Speed' | 'Tech & Ownership' | 'Pricing & Support';
  question: string;
  answer: string;
  highlights: string[];
}

export const FAQ_CATEGORIES = [
  'All',
  'Process & Speed',
  'Tech & Ownership',
  'Pricing & Support',
] as const;

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 1,
    category: 'Process & Speed',
    question: 'How fast can you build and launch my project?',
    answer:
      'We specialize in rapid, structured 4-Week Delivery Sprints from kickoff to live production deployment. Week 1 covers Strategy & UX Architecture, Week 2 High-Fidelity UI & Core Backend, Week 3 Full Integration & APIs, and Week 4 QA, Lighthouse Optimization, and Launch. For focused deliverables like an MVP prototype or landing page, turnaround is typically 3 to 7 days.',
    highlights: ['Structured 4-Week Sprints', '3–7 Day Fast-Track MVPs', 'Weekly Staging Demos'],
  },
  {
    id: 2,
    category: 'Process & Speed',
    question: 'What is your communication and sprint management workflow?',
    answer:
      'We eliminate bloated agency bureaucracy. You communicate directly with our technical founders and lead engineers via a dedicated WhatsApp/Slack channel and receive weekly interactive staging preview links. You always know exactly what is built, what is next, and when milestones go live.',
    highlights: ['Direct Lead Engineer Access', 'Weekly Live Staging Previews', 'Zero Middlemen'],
  },
  {
    id: 3,
    category: 'Tech & Ownership',
    question: 'What technologies and frameworks does Fluxurious Tech use?',
    answer:
      'We build with modern, enterprise-grade frameworks tuned for sub-second speeds and 95+ Google PageSpeed scores. Our core stack includes React, Next.js, TypeScript, Tailwind CSS, Framer Motion, Node.js, Express, Python, PostgreSQL, MongoDB, Redis, and Flutter for cross-platform iOS & Android mobile apps.',
    highlights: ['React & Next.js Ecosystem', 'TypeScript Type-Safety', 'Scalable Cloud Architectures'],
  },
  {
    id: 4,
    category: 'Tech & Ownership',
    question: 'Do I retain 100% ownership of the source code and assets?',
    answer:
      'Yes, 100%. Upon project milestone completion, you receive complete intellectual property ownership—including the full GitHub repository, interactive Figma UI design systems, database schemas, and documentation. No vendor lock-in and no hidden IP licensing fees.',
    highlights: ['Full GitHub Repo Handover', 'Complete Figma Design Tokens', 'Zero Vendor Lock-in'],
  },
  {
    id: 5,
    category: 'Tech & Ownership',
    question: 'Can you integrate with our existing software, APIs, and databases?',
    answer:
      'Absolutely. We architect custom solutions that connect seamlessly to your existing infrastructure—whether Stripe/Razorpay payment gateways, HubSpot/Salesforce CRM sync, custom REST/GraphQL APIs, OpenAI/LLM models, or third-party webhooks.',
    highlights: ['Payment Gateways & CRMs', 'Custom REST & GraphQL Endpoints', 'AI & Cloud Service Hooks'],
  },
  {
    id: 6,
    category: 'Pricing & Support',
    question: 'How does your pricing work, and are there hidden costs?',
    answer:
      'We believe in 100% transparent, flat-fee pricing. Our Starter Sprint begins at $2,499 for rapid web MVPs, and our Pro Full-Stack tier is $4,999 for complete custom web platforms with dedicated backend architecture. All scope deliverables are locked prior to kickoff with zero surprise invoices.',
    highlights: ['Flat-Fee Milestone Billing', 'Zero Hidden Retainer Bloat', 'Scope Locked Upfront'],
  },
  {
    id: 7,
    category: 'Pricing & Support',
    question: 'What happens after launch? Do you provide warranty and support?',
    answer:
      'Every project includes a 30-day post-launch warranty covering bug fixes, performance tuning, and handover support so your launch runs smoothly.',
    highlights: ['30-Day Launch Warranty', 'Performance Tuning', 'Ongoing Partner Option'],
  },
];
