export interface TierOption {
  id: string;
  name: string;
  icon: string;
  description: string;
  baseINR: number;
  baseUSD: number;
  baseDays: number;
}

export interface AddonOption {
  id: string;
  name: string;
  description: string;
  costINR: number;
  costUSD: number;
  extraDays: number;
}

export const estimatorTiers: TierOption[] = [
  {
    id: "landing",
    name: "Custom Landing Page",
    icon: "🚀",
    description: "High-impact single page crafted for conversions, lead gen, and speed.",
    baseINR: 12499,
    baseUSD: 149,
    baseDays: 7,
  },
  {
    id: "marketing",
    name: "Corporate Marketing Site",
    icon: "🏢",
    description: "Multi-page website (up to 5 pages) with brand system and SEO architecture.",
    baseINR: 24999,
    baseUSD: 299,
    baseDays: 14,
  },
  {
    id: "webapp",
    name: "Full-Stack App / SaaS MVP",
    icon: "⚡",
    description: "Custom database-driven web application with authentication and APIs.",
    baseINR: 48000,
    baseUSD: 575,
    baseDays: 24,
  },
];

export const estimatorAddons: AddonOption[] = [
  {
    id: "whatsapp",
    name: "Automated WhatsApp API Notifications",
    description: "Instant order / lead alerts and customer messaging via official WhatsApp API.",
    costINR: 4999,
    costUSD: 60,
    extraDays: 2,
  },
  {
    id: "payment",
    name: "Payment Gateway Integration",
    description: "Razorpay / Stripe / PayPal checkout with webhook payment verification.",
    costINR: 5999,
    costUSD: 75,
    extraDays: 3,
  },
  {
    id: "motion",
    name: "Luxury Framer Motion & Micro-Interactions",
    description: "Custom cursor physics, ambient obsidian lighting, and 3D card tilt effects.",
    costINR: 3999,
    costUSD: 50,
    extraDays: 2,
  },
  {
    id: "portal",
    name: "Client Dashboard & Admin Panel",
    description: "Protected administrative area to manage inquiries, leads, and orders.",
    costINR: 11999,
    costUSD: 145,
    extraDays: 5,
  },
  {
    id: "rush",
    name: "Priority Rush Sprint Delivery",
    description: "Expedited development schedule prioritizing your project first in line.",
    costINR: 7999,
    costUSD: 99,
    extraDays: -3,
  },
];
