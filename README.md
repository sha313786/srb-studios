# SRB STUDIO — Official Agency Web Platform (v2.0)
> **BUILD • INNOVATE • ELEVATE**  
> *Bespoke web architecture, full-stack applications, and automation tools.*

A modular, high-performance website for **SRB Studio**, re-engineered with **Next.js 16 App Router**, **React 19**, **TypeScript**, and **Tailwind CSS**. Features a signature luxury dark & obsidian aesthetic (`#060608`) with ambient gold accents.

---

## 🌟 Architecture & Key Features

- **Next.js 16 App Router + React 19**: Ultra-fast Turbopack compilation and pre-rendered static content.
- **Tailwind CSS Design System**: Obsidian palette (`#060608`, `#0b0b10`), gold glow highlights, and glassmorphism.
- **Gemini 4 AI Systems Architect & Solution Scoper**:
  - Powered by `@google/genai` (Interactions API with `gemini-4-hydrogen`).
  - Converts project visions and enterprise briefs into structured Next.js 16 Edge architecture blueprints.
  - Automatically benchmarks performance (sub-0.4s LCP, 100/100 Core Web Vitals) and calculates 4-phase sprint timelines and pricing tiers.
  - 1-click WhatsApp dispatch and direct booking integration with pre-filled consultation specs.
  - CLI Terminal command support: type `architect <idea>` directly into the hero terminal!
- **Interactive Multi-Project Showcase Stage**:
  - Live production case studies: DenBooks 360, Al Hashimi LLC, SRB NEXUS, and Digital Den 360.
  - In-page preview drawer with multi-device switcher (Desktop, Tablet, Mobile).
- **Interactive Cost & Timeline Estimator**:
  - Real-time calculation with currency toggle (₹ INR / $ USD).
  - Add-on feature selection (WhatsApp API, Payment Gateway, Framer Motion, Admin Portal, Rush Sprint).
  - Direct 1-click booking spec generation.
- **Service Specifications & Transparent Pricing**:
  - Landing Page (From ₹12,499 / $149)
  - Corporate Marketing Website (From ₹24,999 / $299)
  - Full-Stack Web App / SaaS (From ₹48,000 / $575)
- **Direct Leads & Communication Integration**:
  - Native Consultation Drawer.
  - Direct WhatsApp API pre-filled redirection (`+91 7559084152`).
  - One-click copy email button with toast alerts (`srbstudiosofficial@gmail.com`).
- **Preserved Legacy Architecture**:
  - Original static site safely archived in [`legacy/`](file:///i:/SRB%20STUDIOS/legacy/).
  - Can be run at any time via `npm run legacy`.

---

## 📁 Project Directory Structure

```
i:/SRB STUDIOS/
├── src/
│   ├── app/
│   │   ├── layout.tsx         # Root layout with fonts & global meta
│   │   ├── page.tsx           # Home landing page composing all sections
│   │   └── globals.css        # Luxury dark & gold theme variables
│   ├── components/
│   │   ├── TopBanner.tsx      # Live IST clock & availability ticker
│   │   ├── Navbar.tsx         # Floating island dock navigation
│   │   ├── Hero.tsx           # High-impact editorial headline & proof strip
│   │   ├── ShowcaseStage.tsx  # Production showcase switcher
│   │   ├── Portfolio.tsx      # Filterable work portfolio grid
│   │   ├── Services.tsx       # 3-tier service pricing cards
│   │   ├── Estimator.tsx      # Live cost & turnaround estimator
│   │   ├── PerformanceSpeedometer.tsx # Lighthouse 100/100 benchmark
│   │   ├── Process.tsx        # 4-phase engineering sprint
│   │   ├── FAQ.tsx            # Interactive FAQ accordion
│   │   ├── ContactModal.tsx   # Lead capture & WhatsApp/Email generator
│   │   ├── LivePreviewDrawer.tsx # In-page responsive device tester
│   │   └── Footer.tsx         # Studio footer & links
│   ├── data/
│   │   ├── projects.ts        # Case study portfolio database
│   │   ├── services.ts        # Pricing & deliverables specifications
│   │   ├── estimator.ts       # Tiers & add-ons pricing config
│   │   └── faq.ts             # FAQ database
│   └── lib/
│       └── utils.ts           # Currency formatting & class merge helpers
├── public/
│   └── assets/                # Logos, screenshots, and posters
├── legacy/                    # Preserved original static site
├── package.json               # Scripts & dependencies
├── tailwind.config.ts         # Tailwind custom colors & typography
├── tsconfig.json              # TypeScript configuration
└── README.md
```

---

## 🚀 Running the Project

### Environment Variables (Gemini API)
Create a `.env.local` file (or copy from `.env.example`):
```bash
GEMINI_API_KEY=your_gemini_api_key_here
```
*(If unset, the AI Architect operates in Smart Preview mode so the UI remains fully interactive without errors).*

### Development Server
```bash
npm run dev
```
Open **`http://localhost:3000`** in your browser.

### Production Build & Test
```bash
npm run build
npm start
```

### Run Legacy Static Site
```bash
npm run legacy
```
Open **`http://localhost:5173`**.
