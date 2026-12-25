export const mySocials = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/chayan.sehgal?igsh=cjdldWNucTI0NWht",
    icon: "/assets/socials/instagram.svg",
  },
  {
    name: "Linkedin",
    href: "https://www.linkedin.com/in/chayan-sehgal/",
    icon: "/assets/socials/linkedIn.svg",
  },
  {
    name: "Github",
    href: "https://github.com/Chayansehgalll",
    icon: "/assets/socials/github.svg",
  },
];

export const myProjects = [
  {
    id: 1,
    title: "Interactive AI Portfolio & Persona Assistant",
    description:
      "A streaming AI representative grounded in my technical background and built to answer recruiter questions.",
    subDescription: [
      "Deployed real-time recruiter Q&A with token streaming and sub-300ms latency using Groq LPU inference.",
      "Added system-prompt guardrails for factual, first-person answers and out-of-scope requests.",
      "Grounded responses in technical background information without retrieval latency overhead.",
    ],
    links: [
      { label: "Live Assistant", href: "https://ai-engineer-sooty.vercel.app/" },
    ],
    tags: ["React", "Python", "FastAPI", "Groq API", "Prompt Engineering"],
    category: "GenAI assistant",
    accent: "violet",
    visual: ["AI PERSONA", "RECRUITER Q&A", "TOKEN STREAMING"],
  },
  {
    id: 2,
    title: "Multi-Agent Supervisor & Calculation Engine",
    description:
      "A supervisor-based orchestration loop that delegates tasks to search and math agents through structured tool calls.",
    subDescription: [
      "Built the multi-agent loop from raw LLM API calls, using structured JSON tool schemas for delegation.",
      "Integrated Tavily web search and a security-hardened arithmetic engine with regex validation and isolated execution scopes.",
      "Added forced synthesis at delegation limits to prevent infinite loops and unnecessary token use.",
    ],
    links: [
      {
        label: "View GitHub",
        href: "https://github.com/Chayansehgalll/AI-adv/tree/main/Pratyush/multi-agent",
      },
    ],
    tags: ["Python", "Groq API", "Tavily", "JSON Schema", "Tool Calling"],
    category: "Agentic systems",
    accent: "cyan",
    visual: ["SUPERVISOR", "SEARCH AGENT", "MATH AGENT"],
  },
  {
    id: 3,
    title: "Stateful Workflow Order Agent",
    description:
      "A LangGraph workflow that coordinates order validation, inventory, cooking, and delivery.",
    subDescription: [
      "Built a five-node StateGraph with TypedDict state and conditional routing.",
      "Handled out-of-stock items, partial quantities, and execution failures with retry counters.",
      "Combined LLM extraction with a rule-based fallback for API timeouts.",
    ],
    links: [
      {
        label: "View GitHub",
        href: "https://github.com/Chayansehgalll/AI-adv/tree/main/Pratyush/restaurant_agent",
      },
    ],
    tags: ["Python", "LangGraph", "LangChain", "Groq"],
    category: "LangGraph workflow",
    accent: "amber",
    visual: ["VALIDATE ORDER", "CHECK INVENTORY", "COOK & DELIVER"],
  },
  {
    id: 4,
    title: "Rivanto Mattress",
    description:
      "A full-stack shopping experience with server-authoritative pricing and secure Razorpay checkout.",
    subDescription: [
      "Built product, checkout, and payment workflows with Next.js, Node.js, and TypeScript.",
      "Resolved product prices exclusively on the backend to prevent client-side price manipulation.",
      "Verified Razorpay payments with HMAC-SHA256 signatures, timing-safe comparison, and server-side order validation.",
    ],
    links: [
      {
        label: "Visit Rivanto",
        href: "https://rivanto-mattresses.netlify.app/",
      },
    ],
    tags: ["Next.js", "Node.js", "TypeScript", "Razorpay", "Tailwind CSS"],
    category: "Full-stack commerce",
    accent: "emerald",
    visual: ["SERVER-VERIFIED PRICE", "RAZORPAY CHECKOUT", "HMAC SIGNATURE"],
  },
];

export const experiences = [
  {
    title: "Junior Software Engineer",
    job: "Innova Solutions",
    date: "Aug 2025 - Present",
    contents: [
      "Contributed to TalentX, building real-time candidate tracking dashboards, user workflows, and API-integrated features.",
      "Reduced page load time from 3.2s to 2.1s (34%) through React state optimization and route-level code splitting.",
      "Built a TypeScript design system with 25+ reusable components used across 3 product repositories.",
      "Contributed GitHub Actions lint and formatting checks; the team recorded zero rollbacks across 6 sprint cycles.",
    ],
  },
  {
    title: "Software Development Engineer Intern",
    job: "Innova Solutions",
    date: "Oct 2024 - Jul 2025",
    contents: [
      "Delivered 12+ frontend features and resolved 20+ JIRA tickets as part of a 9-member Agile team.",
      "Improved Largest Contentful Paint from 4.8s to 2.1s (56%) through targeted performance optimization.",
      "Debugged and tested application changes in collaboration with developers and QA.",
    ],
  },
];
export const resumeLink =
  "/assets/Chayan_Sehgal_GenAI_Engineer.pdf";
export const resumeViewLink =
  "https://drive.google.com/file/d/1jZsu1WxD2f1r4YQrf1m0_FcfJ0b8JutM/view?usp=sharing";

export const reviews = [
  {
    name: "9.31 / 10 CGPA",
    username: "Chitkara University",
    body: "B.E. in Computer Science; listed in the top 5% of the graduating class.",
  },
  {
    name: "34% faster page loads",
    username: "Innova Solutions",
    body: "Reduced page load time from 3.2 seconds to 2.1 seconds.",
  },
  {
    name: "25+ reusable components",
    username: "Innova Solutions",
    body: "Built a TypeScript design system used across 3 product repositories.",
  },
  {
    name: "Zero rollbacks",
    username: "6 sprint cycles",
    body: "Contributed GitHub Actions lint and formatting checks to the delivery workflow.",
  },
  {
    name: "12+ features delivered",
    username: "Innova Solutions",
    body: "Shipped frontend features while collaborating across a 9-member Agile team.",
  },
  {
    name: "56% faster LCP",
    username: "Innova Solutions",
    body: "Improved Largest Contentful Paint from 4.8 seconds to 2.1 seconds.",
  },
];
