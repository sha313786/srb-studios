export interface FAQItem {
  question: string;
  answer: string;
}

export const faqs: FAQItem[] = [
  {
    question: "How long does a typical project take from start to launch?",
    answer:
      "A tailored landing page typically launches within 7–10 days. A multi-page corporate marketing website requires 2–3 weeks, while full-stack web applications and SaaS platforms usually take 3–4 weeks depending on the required database complexity and API integrations.",
  },
  {
    question: "Do I own 100% of the code and design once completed?",
    answer:
      "Yes, completely. Upon final project sign-off and delivery, all source code, assets, and design configurations are 100% yours. We push directly to your private GitHub repository and hand over all credentials without proprietary lock-in.",
  },
  {
    question: "What makes SRB Studio websites faster than typical agency builds?",
    answer:
      "We avoid heavy WordPress themes, bloated page-builders, and hundreds of unnecessary plugins. We build directly with modern clean architectures like Next.js, React, and Tailwind CSS, statically prerendered and served via global Edge CDNs for sub-0.4 second load times.",
  },
  {
    question: "How does payment work?",
    answer:
      "We operate on milestone-based transparent billing: 50% upfront deposit to initiate discovery, architecture, and design sprints, and the remaining 50% upon final staging approval and production deployment. We accept UPI / Bank Transfer in INR and Stripe / Wire in USD.",
  },
  {
    question: "Can you help maintain and update the website after it goes live?",
    answer:
      "All our packages come with complimentary 14 to 30 days of post-launch warranty and bug fixes. For ongoing feature development, monthly updates, and server maintenance, we offer tailored monthly retainer packages starting at ₹7,999 / $99 per month.",
  },
];
