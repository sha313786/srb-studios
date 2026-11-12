export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  popular?: boolean;
  timeline: string;
  deliverables: string;
  description: string;
  features: string[];
  priceINR: number;
  priceUSD: number;
}

export const services: ServiceItem[] = [
  {
    id: "landing-page",
    index: "01",
    title: "High-Converting Growth Landing Page",
    popular: false,
    timeline: "5–7 Days Sprint",
    deliverables: "1 Bespoke Page • High-Converting Funnel • Sub-0.4s LCP",
    description:
      "Engineered specifically to turn paid ad traffic and social visitors into booked discovery calls and paying clients. Built without bloated WordPress themes or slow page builders.",
    features: [
      "Bespoke obsidian & gold luxury design tailored to your brand",
      "Sub-0.4s Largest Contentful Paint (LCP) guaranteed",
      "Instant WhatsApp lead trigger + email notification pipeline",
      "Compelling value proposition layout & high-conversion CTAs",
      "100% Core Web Vitals audit & OpenGraph social sharing preview",
      "14 days post-launch priority warranty & revisions",
    ],
    priceINR: 14999,
    priceUSD: 179,
  },
  {
    id: "marketing-site",
    index: "02",
    title: "Authoritative Corporate / Brand Platform",
    popular: true,
    timeline: "2 Weeks Sprint",
    deliverables: "Up to 6 Pages • Complete Design System • SEO Dominance",
    description:
      "A premier digital presence designed to position your company as the undisputed authority in your industry. Complete with interactive service directories, case study showcases, and RFQ pipelines.",
    features: [
      "Up to 6 custom-engineered pages (Home, About, Services, Case Studies, Pricing, Contact)",
      "Interactive Project Cost & Timeline Estimator tool",
      "Advanced Google Search Console & Schema.org rich snippet markup",
      "Dynamic interactive showcase cards & smooth Framer animations",
      "Full code ownership & GitHub repository handover",
      "30 days dedicated post-launch support & performance tuning",
    ],
    priceINR: 29999,
    priceUSD: 349,
  },
  {
    id: "fullstack-app",
    index: "03",
    title: "Full-Stack Web App & Cloud Portal",
    popular: false,
    timeline: "3–4 Weeks Sprint",
    deliverables: "Next.js 16 • PostgreSQL • Authentication & Automated APIs",
    description:
      "Custom internal operations suites, client dashboards, automated WhatsApp API bots, financial transaction ledgers, or SaaS MVP applications built to scale with zero downtime.",
    features: [
      "Next.js App Router + TypeScript + PostgreSQL / Supabase architecture",
      "Role-based authentication & encrypted customer session management",
      "Third-party integrations: WhatsApp Cloud API, Razorpay/Stripe, Discord Webhooks",
      "Custom administrative dashboard with telemetry & CSV data export",
      "Automated CI/CD zero-downtime deployment (Vercel / Render / Netlify)",
      "60 days full warranty, documentation, and handover consultation",
    ],
    priceINR: 54000,
    priceUSD: 649,
  },
];
