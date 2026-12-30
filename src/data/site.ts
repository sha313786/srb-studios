export interface Project {
  slug: string;
  number: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  location: string;
  client: string;
  role: string;
  image: string;
  logo?: string;
  liveUrl?: string;
  summary: string;
  challenge: string;
  approach: string;
  outcome: string;
  deliverables: string[];
  stack: string[];
  metrics: { label: string; value: string }[];
  featured: boolean;
}

export const projects: Project[] = [
  {
    slug: 'al-hashimi-llc',
    number: '01',
    title: 'Al Hashimi LLC',
    subtitle: 'Corporate engineering portal for Dubai’s DEWA Golden Category contractor',
    category: 'Engineering Portal',
    year: '2026',
    location: 'Dubai, UAE',
    client: 'Al Hashimi Electromechanical Contracting LLC',
    role: 'Architecture, UI/UX, Engineering',
    image: '/assets/images/alhashimi-poster.png',
    logo: '/assets/images/alhashimi-logo.png',
    liveUrl: 'https://alhashimillc.com/',
    summary:
      'Interactive DEWA connected load & substation estimator, searchable directory of 80+ approved consultants, and direct RFQ tender routing.',
    challenge:
      'Al Hashimi LLC needed a web platform worthy of its standing as a DEWA Golden Category 1st Place contractor (est. 1988). Their previous brochure site had no engineering utilities and slowed down partner verification.',
    approach:
      'We designed around real contractor workflows: a connected load and substation calculator compliant with DEWA Circular 16/2017, paired with a fast, filterable index of 80+ consultants and a structured tender intake.',
    outcome:
      'Developers and consultants run preliminary load checks, verify approved firms in seconds, and submit RFQs from phone or desktop with near-instant edge delivery across the GCC.',
    deliverables: [
      'Information Architecture',
      'DEWA Connected Load Estimator',
      '80+ Consultant Directory',
      'RFQ Tender Pipeline',
    ],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Static Edge'],
    metrics: [
      { label: 'DEWA Standing', value: '1st Place' },
      { label: 'Directory Index', value: '80+ Firms' },
      { label: 'Established', value: '1988' },
    ],
    featured: true,
  },
  {
    slug: 'kachoras',
    number: '02',
    title: 'kachoras.com',
    subtitle: 'Digital flagship for a multi-decade civil & MEP contracting firm',
    category: 'Corporate Website',
    year: '2026',
    location: 'India & GCC',
    client: 'Kachoras Contracting',
    role: 'Design Direction, Frontend Build',
    image: '/assets/images/kachoras-poster.jpg',
    liveUrl: 'https://kachoras.com/',
    summary:
      'High-clarity corporate presence showcasing large-scale infrastructure capability, safety credentials, and direct project inquiry routing.',
    challenge:
      'The firm had extensive field credibility but an outdated online footprint that didn’t communicate scale or make procurement inquiries straightforward.',
    approach:
      'We focused on disciplined editorial pacing, bold typographic hierarchy, crisp project documentation, and fast mobile-first loading for stakeholders reviewing bids on site.',
    outcome:
      'A credible, fast-loading digital flagship that supports bid submissions and positions the firm clearly for enterprise contracting partners.',
    deliverables: [
      'Brand Presentation System',
      'Responsive Corporate Site',
      'Project Capabilities Archive',
      'Direct Inquiry Routing',
    ],
    stack: ['React', 'Tailwind CSS', 'Edge CDN'],
    metrics: [
      { label: 'Sector', value: 'Civil & MEP' },
      { label: 'Delivery', value: 'Static Edge' },
      { label: 'Focus', value: 'B2B Bids' },
    ],
    featured: true,
  },
  {
    slug: 'denbooks',
    number: '03',
    title: 'DenBooks',
    subtitle: 'Cloud operating suite & POS engineered for Citizen Service Centers',
    category: 'SaaS Platform',
    year: '2026',
    location: 'Kerala, India',
    client: 'SRB Studios Product',
    role: 'Product Design, Full-Stack Build',
    image: '/assets/images/denbooks-poster.png',
    logo: '/assets/images/denbooks-logo.png',
    summary:
      'Multi-wallet ledger, thermal ESC/POS receipt printing, daily cash drawer reconciliation, and WhatsApp khata billing reminders in one web app.',
    challenge:
      'Service centers juggled notebooks, spreadsheets, and separate billing apps—leading to daily reconciliation gaps and missed follow-ups.',
    approach:
      'Built a keyboard-first operational ledger combining multi-wallet tracking, instant thermal receipt output, and automated WhatsApp reminders tailored to high-volume counters.',
    outcome:
      'Faster checkout workflows, cleaner end-of-day cash matching, and fewer forgotten pending balances across daily counter operations.',
    deliverables: [
      'Multi-Wallet Ledger Engine',
      'ESC/POS Thermal Printing',
      'Cash Drawer Reconciliation',
      'WhatsApp Billing Reminders',
    ],
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma'],
    metrics: [
      { label: 'Type', value: 'Our Product' },
      { label: 'Printing', value: 'ESC/POS' },
      { label: 'Reminders', value: 'WhatsApp' },
    ],
    featured: true,
  },
  {
    slug: 'srb-nexus',
    number: '04',
    title: 'SRB NEXUS',
    subtitle: 'Community operations, moderation & automation platform',
    category: 'Automation & Bots',
    year: '2026',
    location: 'Global',
    client: 'SRB Studios Product',
    role: 'System Architecture, UI',
    image: '/assets/images/nexus-poster.png',
    logo: '/assets/images/nexus-logo.png',
    summary:
      'Unified automation layer and web dashboard built to streamline high-activity community workflows, alerts, and operational commands.',
    challenge:
      'Managing growing communities manually meant fragmented moderation tools, delayed responses, and repetitive admin tasks.',
    approach:
      'Engineered an event-driven automation suite with a clean web control surface so teams can monitor status, rules, and workflows from one place.',
    outcome:
      'Reliable, low-latency operations with clear audit trails and dramatically less manual moderator overhead.',
    deliverables: [
      'Automation Engine',
      'Control Dashboard UI',
      'Workflow & Alert Pipelines',
      'Role-Based Commands',
    ],
    stack: ['TypeScript', 'Node.js', 'Discord API'],
    metrics: [
      { label: 'Type', value: 'Our Product' },
      { label: 'Category', value: 'Automation' },
      { label: 'Mode', value: '24/7 Live' },
    ],
    featured: false,
  },
  {
    slug: 'digital-den',
    number: '05',
    title: 'Digital Den',
    subtitle: 'Service counter & digital operations hub',
    category: 'Web Application',
    year: '2026',
    location: 'India',
    client: 'Digital Den',
    role: 'Identity & Web Build',
    image: '/assets/images/digital-den-poster.png',
    logo: '/assets/images/digital-den-logo-clean.jpg',
    summary:
      'A focused digital storefront and operational interface designed to make local online services simple, fast, and dependable.',
    challenge:
      'Customers needed a clear way to discover available digital services without confusing navigation or cluttered agency layouts.',
    approach:
      'Stripped back unnecessary decoration in favor of direct service pathways, mobile speed, and unambiguous actions.',
    outcome:
      'A clean, maintainable web hub that puts essential services front and center on both mobile and desktop.',
    deliverables: [
      'Interface Design',
      'Service Discovery Flow',
      'Mobile-First Web Build',
    ],
    stack: ['React', 'Tailwind CSS', 'Vercel Edge'],
    metrics: [
      { label: 'Focus', value: 'Digital Ops' },
      { label: 'Experience', value: 'Mobile-First' },
      { label: 'Status', value: 'Shipped' },
    ],
    featured: false,
  },
];

export const serviceTiers = [
  {
    index: '01',
    name: 'Growth Landing Page',
    priceINR: '₹14,999',
    priceUSD: '$179',
    timeline: '5–7 business days',
    summary: 'A sharp, fast single-page website built to convert visitors into qualified inquiries.',
    deliverables: [
      'Custom editorial layout & responsive build',
      'Conversion-focused copy structure',
      'WhatsApp & email inquiry routing',
      'On-page SEO, OpenGraph & analytics setup',
      '14 days post-launch support & repo handover',
    ],
  },
  {
    index: '02',
    name: 'Corporate & Brand Platform',
    priceINR: '₹29,999',
    priceUSD: '$349',
    timeline: '2 weeks',
    summary: 'Multi-page authority site (up to 6 pages) with structured case studies and custom design system.',
    deliverables: [
      'Bespoke design system & typographic identity',
      'Multi-page Astro / Next.js architecture',
      'Case study archive & dynamic filtering',
      'Sitemap, RSS, Schema.org & speed tuning',
      '30 days warranty & private GitHub handover',
    ],
    recommended: true,
  },
  {
    index: '03',
    name: 'Web App, Portal & SaaS MVP',
    priceINR: '₹54,000',
    priceUSD: '$649',
    timeline: '3–4 weeks',
    summary: 'Custom database-backed platform, interactive estimator, or client operations portal.',
    deliverables: [
      'Full-stack architecture & API integration',
      'Interactive calculators, dashboards & auth',
      'Payment gateway or WhatsApp API wiring',
      'CI/CD deployment on Vercel / Cloudflare',
      '60 days warranty, docs & handover call',
    ],
  },
];

export const estimatorTiers = [
  {
    id: 'landing',
    name: 'Landing Page',
    description: 'Single-page conversion site built for clarity and speed.',
    baseINR: 14999,
    baseUSD: 179,
    baseDays: 7,
  },
  {
    id: 'marketing',
    name: 'Corporate Site',
    description: 'Multi-page website (up to 6 pages) with design system & SEO.',
    baseINR: 29999,
    baseUSD: 349,
    baseDays: 14,
  },
  {
    id: 'webapp',
    name: 'Web App / SaaS MVP',
    description: 'Custom database-driven platform with auth and APIs.',
    baseINR: 54000,
    baseUSD: 649,
    baseDays: 24,
  },
];

export const estimatorAddons = [
  {
    id: 'whatsapp',
    name: 'WhatsApp API Notifications',
    description: 'Automated lead alerts and customer updates via official API.',
    costINR: 4999,
    costUSD: 60,
    extraDays: 2,
  },
  {
    id: 'payment',
    name: 'Payment Gateway Integration',
    description: 'Razorpay / Stripe checkout with webhook verification.',
    costINR: 5999,
    costUSD: 75,
    extraDays: 3,
  },
  {
    id: 'motion',
    name: 'Custom Motion & Transitions',
    description: 'Tasteful editorial page transitions and scroll choreography.',
    costINR: 3999,
    costUSD: 50,
    extraDays: 2,
  },
  {
    id: 'portal',
    name: 'Admin & Client Dashboard',
    description: 'Protected panel to manage inquiries, orders, and records.',
    costINR: 11999,
    costUSD: 145,
    extraDays: 5,
  },
  {
    id: 'rush',
    name: 'Priority Rush Sprint',
    description: 'Front-of-queue build schedule (−3 business days).',
    costINR: 7999,
    costUSD: 99,
    extraDays: -3,
  },
];

export const faqs = [
  {
    question: 'Do you use templates or page builders?',
    answer:
      'No. Every site is designed and coded from scratch using modern frameworks like Astro, Next.js, and TypeScript—giving you fast load times, clean code, and full private repository ownership.',
  },
  {
    question: 'How does payment work?',
    answer:
      '50% deposit to kick off, 50% on launch. Larger web applications can be split into clear milestones. We accept INR (UPI / bank transfer) and USD (Stripe / Wise).',
  },
  {
    question: 'Will I own the source code?',
    answer:
      'Yes. At launch you receive full handover of the private GitHub repository, documentation, and deployment setup—zero vendor lock-in.',
  },
  {
    question: 'Can I update copy or projects later?',
    answer:
      'Yes. Content lives in clean structured data files, or we can wire a headless CMS so non-technical team members can edit pages directly.',
  },
  {
    question: 'Do you sign NDAs?',
    answer:
      'Yes. Mutual NDAs are standard for client work, and all private assets remain strictly confidential.',
  },
];
