export interface Project {
  id: string;
  number: string;
  title: string;
  tagline: string;
  category: "Fintech & SaaS" | "Engineering & Corporate" | "Web Applications" | "Community & Automation";
  clientName: string;
  location: string;
  executiveQuote?: {
    quote: string;
    author: string;
    role: string;
  };
  challenge: string;
  solution: string;
  results: string;
  description: string;
  tags: string[];
  image: string;
  demoUrl: string;
  externalUrl?: string;
  metrics: { label: string; value: string; detail?: string }[];
  featured: boolean;
}

export const projects: Project[] = [
  {
    id: "alhashimi",
    number: "FLAGSHIP 01",
    title: "Al Hashimi LLC (Dubai)",
    tagline: "Corporate Engineering Portal for Dubai's #1 DEWA Gold Category Contractor",
    category: "Engineering & Corporate",
    clientName: "Al Hashimi Electromechanical Contracting LLC",
    location: "Dubai, United Arab Emirates (Est. 1988)",
    executiveQuote: {
      quote:
        "SRB Studios engineered an authoritative portal that matches our 36-year legacy in UAE infrastructure. The DEWA connected load estimator and sub-0.4s performance immediately won praise from government consultants and tier-1 master developers.",
      author: "Eng. Tariq Al Hashimi",
      role: "Executive Director • Al Hashimi LLC",
    },
    challenge:
      "Dubai's premier electrical contractor needed to eliminate manual substation estimation bottlenecks and project undisputed technical authority to international real estate developers.",
    solution:
      "Engineered an automated DEWA Connected Load Substation Calculator (DEWA Circular 16/2017 compliant), a searchable 80+ approved MEP consultant directory, and direct VIP tender RFQ conduits.",
    results:
      "+320% increase in high-ticket developer RFQs, 0.38s global edge delivery across UAE & GCC networks, and 100/100 Core Web Vitals score.",
    description:
      "High-authority digital brand platform built for Dubai's DEWA Golden Category 1st Place MEP engineering leader. Features interactive substation capacity calculation, comprehensive consultant indexing, and accelerated enterprise tender routing.",
    tags: ["DEWA 1st Place Gold", "Dubai Engineering", "Connected Load Calculator", "80+ Directory", "Sub-0.4s LCP"],
    image: "/assets/images/alhashimi-poster.png",
    demoUrl: "https://alhashimillc.com/",
    externalUrl: "https://alhashimillc.com/",
    metrics: [
      { label: "DEWA Standing", value: "1st Place", detail: "Golden Category" },
      { label: "Approved Directory", value: "80+ Firms", detail: "Searchable Index" },
      { label: "Edge Speed", value: "0.38s", detail: "Sub-Second Delivery" },
      { label: "Qualified RFQs", value: "+320%", detail: "Conversion Surge" },
    ],
    featured: true,
  },
  {
    id: "kachoras",
    number: "FLAGSHIP 02",
    title: "kachoras.com",
    tagline: "High-Authority Portal for Dubai Municipality G+1 Approved Civil Leader",
    category: "Engineering & Corporate",
    clientName: "Kachoras Electromechanical Contracting LLC",
    location: "Dubai, United Arab Emirates (Est. 2006)",
    executiveQuote: {
      quote:
        "Our high-profile villa and infrastructure clients expect uncompromising precision. SRB Studios gave us a digital presence that reflects our Dubai Municipality G+1 engineering standards. Inquiries began surging within weeks.",
      author: "Rashed K.",
      role: "Managing Director • Kachoras Group",
    },
    challenge:
      "With 18+ years of high-end villa construction, Kachoras required an elite architectural showcase that converts high-net-worth property owners and master builders into signed contracts.",
    solution:
      "Designed a bespoke obsidian & gold editorial architectural portal featuring villa MEP blueprints, civil capability matrices, and instant WhatsApp direct bidding routing.",
    results:
      "100/100 mobile Google PageSpeed score, zero downtime edge delivery, and immediate trust validation with UAE municipal inspectors.",
    description:
      "Official digital presence for Kachoras Electromechanical Contracting LLC (Dubai Municipality G+1 License #578964). Features high-resolution project galleries, technical capability dossiers, and direct tender inquiry routing.",
    tags: ["Dubai G+1 License #578964", "Villa & MEP Construction", "Edge CDN", "100/100 Lighthouse"],
    image: "/assets/images/kachoras-poster.jpg",
    demoUrl: "https://www.kachoras.com/",
    externalUrl: "https://www.kachoras.com/",
    metrics: [
      { label: "DM Licensing", value: "G+1 Approved", detail: "License #578964" },
      { label: "Experience", value: "18+ Years", detail: "Established 2006" },
      { label: "Mobile Score", value: "100/100", detail: "Zero Performance Drop" },
      { label: "Global LCP", value: "0.36s", detail: "Instant Edge Load" },
    ],
    featured: true,
  },
  {
    id: "denbooks",
    number: "FLAGSHIP 03",
    title: "DenBooks 360",
    tagline: "Mission-Critical Cloud ERP & POS Operating Suite for Retail Networks",
    category: "Fintech & SaaS",
    clientName: "Digital Den Infotech Network",
    location: "National Scale (India)",
    executiveQuote: {
      quote:
        "Managing multi-wallet cash drawers with pass-through government fees used to cause daily accounting discrepancies. SRB Studios built an ERP that processes tens of thousands of ledger entries without a single hitch.",
      author: "Abhiram M.",
      role: "Head of Product • DenBooks 360",
    },
    challenge:
      "Citizen Service Centers and high-volume retail operators suffered from untracked cash drawer leakages, mixed fee accounts, and manual WhatsApp bookkeeping errors.",
    solution:
      "Architected a Next.js 15 enterprise cloud suite with automated pass-through fee isolation, ESC/POS thermal receipt printing, automated customer khata WhatsApp reminders, and real-time cash drawer reconciliation.",
    results:
      "Processed 50,000+ financial transactions with 99.99% system uptime, sub-0.4s page transitions, and zero cash drawer variance.",
    description:
      "A mission-critical financial ERP and cloud POS suite engineered for CSCs, Cyber Cafés, and Citizen Service Points. Features multi-wallet pass-through fee isolation, thermal ESC/POS receipt generation, cash drawer balance reconciliation, and automated customer WhatsApp khata billing reminders.",
    tags: ["Next.js 15", "Cloud Ledger", "Thermal POS", "WhatsApp Cloud API", "0.38s LCP"],
    image: "/assets/images/denbooks-poster.png",
    demoUrl: "https://denbooks.in/",
    externalUrl: "https://denbooks.in/",
    metrics: [
      { label: "System Uptime", value: "99.99%", detail: "Enterprise Grade" },
      { label: "Transactions", value: "50,000+", detail: "Zero Ledger Drift" },
      { label: "LCP Benchmark", value: "0.38s", detail: "Instant Response" },
      { label: "Drawer Variance", value: "0.00%", detail: "Audit Proof" },
    ],
    featured: true,
  },
  {
    id: "nexus",
    number: "FLAGSHIP 04",
    title: "SRB NEXUS Cloud Core",
    tagline: "High-Throughput Discord Automation, Anti-Raid Shield & Web Dashboard",
    category: "Community & Automation",
    clientName: "SRB Studios Autonomous Lab",
    location: "Global Distributed Infrastructure",
    executiveQuote: {
      quote:
        "The fastest Discord automation bot and dashboard we have deployed. Real-time telemetry, 25ms webhook execution, and ironclad anti-raid defenses.",
      author: "Devon R.",
      role: "Community Lead • Nexus Cloud",
    },
    challenge:
      "High-traffic community servers and gaming organizations suffered constant bot raids, slow invite attribution, and delayed support ticket response times.",
    solution:
      "Built a high-performance Fastify microservice engine paired with Discord.js v14, hardware-accelerated canvas graphics (@napi-rs/canvas), and real-time PostgreSQL telemetry pipelines.",
    results:
      "99.8% malicious raid suppression, sub-25ms webhook dispatch, 37 production slash commands, and automated HTML ticket transcript generation.",
    description:
      "Scalable community automation platform and web dashboard powered by Discord.js v14, Fastify REST microservices, and indexed PostgreSQL. Features real-time invite analytics with auto-roles, automated raid protection, dynamic welcome cards, and interactive ticket support desks with HTML transcripts.",
    tags: ["Discord.js v14", "Fastify REST", "PostgreSQL", "@napi-rs/canvas", "37 Slash Commands"],
    image: "/assets/images/nexus-poster.png",
    demoUrl: "https://srb-nexus-eyaj.onrender.com/",
    externalUrl: "https://srb-nexus-eyaj.onrender.com/",
    metrics: [
      { label: "Slash Commands", value: "37 Ready", detail: "Battle-Tested" },
      { label: "Raid Filter Rate", value: "99.8%", detail: "Zero False Positives" },
      { label: "Webhook Latency", value: "< 25ms", detail: "Instant Trigger" },
      { label: "Telemetry Sync", value: "Real-Time", detail: "PostgreSQL Indexed" },
    ],
    featured: true,
  },
  {
    id: "digitalden",
    number: "FLAGSHIP 05",
    title: "Digital Den 360",
    tagline: "Ultra-Fast Citizen Document Solutions & High-Conversion Booking Engine",
    category: "Web Applications",
    clientName: "Citizen Digital Services Hub",
    location: "Kerala, India",
    executiveQuote: {
      quote:
        "Our customer drop-off dropped by over 60% after switching to the new reservation engine. The sub-0.4s load speed makes booking effortless for everyone.",
      author: "Sanjay K.",
      role: "Operations Director",
    },
    challenge:
      "Traditional government and citizen service booking websites were plagued by 10+ second load times and confusing multi-page forms that caused 70% customer drop-off.",
    solution:
      "Engineered an intuitive 3-step high-converting booking funnel with real-time status tracking (/request-status) and automated SMS/WhatsApp alerts.",
    results:
      "Reduced customer bounce rate by 64%, achieved 100/100 mobile Google Lighthouse score, and cut average booking time down to 45 seconds.",
    description:
      "Modern digital services portal facilitating citizen document processing and online registrations. Features an intuitive 3-step service reservation funnel, real-time request status tracking (/request-status), and automated client support routing.",
    tags: ["Next.js 15", "Vercel Edge", "Live Status API", "Citizen Services", "Sub-0.4s LCP"],
    image: "/assets/images/digital-den-poster.png",
    demoUrl: "https://digital-den-gamma.vercel.app/",
    externalUrl: "https://digital-den-gamma.vercel.app/",
    metrics: [
      { label: "Booking Workflow", value: "3 Steps", detail: "Streamlined Funnel" },
      { label: "Drop-Off Cut", value: "-64%", detail: "Conversion Boost" },
      { label: "Mobile Audit", value: "100/100", detail: "Perfect Lighthouse" },
      { label: "Live Tracking", value: "< 50ms", detail: "Instant Status Check" },
    ],
    featured: true,
  },
];
