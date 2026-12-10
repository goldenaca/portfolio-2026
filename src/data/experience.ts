export type Experience = {
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  bullets: string[];
  results: string[];
  stack: string[];
};

export const experience: Experience[] = [
  {
    company: "Online Procesamientos",
    role: "AI / Full Stack Engineer",
    period: "Apr 2026 — Present",
    location: "Remote",
    summary:
      "Argentine company providing payroll processing and management software to condominium administrators.",
    bullets: [
      "Sole architect and developer of the company's software, owning frontend, backend, data model, testing and deployment.",
      "Built a React and TypeScript web app for administrators, backed by Node.js and Firebase, with a built-in AI assistant.",
      "Generated PDF statements and automated email and WhatsApp notifications.",
      "Implemented role-based access control for internal staff and clients, driving user engagement across the platform.",
    ],
    results: [
      "−40% operational load time via automated expense and salary statements.",
      "Fewer reporting errors through automated statement generation.",
    ],
    stack: [
      "TypeScript",
      "React",
      "Node.js",
      "Express",
      "Python",
      "FastAPI",
      "OpenAI API",
      "Firebase",
      "Railway",
      "Vitest",
      "React Testing Library",
      "Tailwind CSS",
      "shadcn/ui",
    ],
  },
  {
    company: "Aerolab",
    role: "AI / Full Stack Engineer",
    period: "Jan 2025 — Apr 2026",
    location: "Remote",
    summary:
      "Digital product agency with offices in Buenos Aires and New York, building apps and websites for startups and large companies.",
    bullets: [
      "Shipped features end to end with Next.js, React and TypeScript for a New York–based product in a multicultural team.",
      "Led LLM integrations for search and profile enrichment over a 50,000+ user database.",
      "Built internal AI tools that streamlined cross-team workflows and powered client upselling features.",
      "Wrote unit and integration tests with Vitest and React Testing Library.",
    ],
    results: [
      "+30% performance on critical components.",
      "More accurate search results and significantly faster queries.",
      "Unified UI with a reusable shadcn/ui component system.",
    ],
    stack: [
      "TypeScript",
      "Python",
      "FastAPI",
      "Next.js",
      "React",
      "Node.js",
      "Zustand",
      "Tailwind CSS",
      "Supabase",
      "Perplexity API",
      "Salesforce",
    ],
  },
  {
    company: "GM2",
    role: "Full Stack Developer",
    period: "Aug 2022 — Dec 2024",
    location: "Remote",
    summary:
      "Digital product company with teams in the US, Mexico and Argentina serving startups and corporations.",
    bullets: [
      "Built web and mobile apps for healthcare, e-commerce and aeronautics clients with React, Next.js and React Native.",
      "Wrote unit and integration tests with Vitest and React Testing Library.",
      "Ran code reviews and helped define internal dev standards.",
    ],
    results: [
      "DroneUp — real-time operations dashboard used by US airspace authorities to manage drone flights.",
      "ReKeepit — Shopify widget turning refund requests into personalized discounts, increasing retention.",
    ],
    stack: [
      "TypeScript",
      "React",
      "Python",
      "FastAPI",
      "Next.js",
      "React Native",
      "Vue.js",
      "Redux",
      "Shopify Polaris",
      "Material UI",
      "Chakra UI",
      "Contentful",
    ],
  },
  {
    company: "Bowery Creative",
    role: "Full Stack Developer",
    period: "May 2021 — Aug 2022",
    location: "Buenos Aires",
    summary:
      "Product studio providing on-demand engineering teams embedded in client product teams.",
    bullets: [
      "Led the KeepSmiling redesign, a dental platform used by 60,000+ people across LATAM.",
      "Built MyElixa, a React Native app tracking seniors' water intake via a bottle-mounted band.",
      "Rebuilt legacy systems with modern component architectures alongside UX/UI designers and backend developers.",
    ],
    results: [
      "KeepSmiling — 10× faster search for 60K+ LATAM users.",
      "MyElixa — showcased at CES 2021.",
    ],
    stack: [
      "TypeScript",
      "React",
      "Python",
      "FastAPI",
      "React Native",
      "Redux",
      "REST APIs",
      "Bootstrap",
    ],
  },
];
