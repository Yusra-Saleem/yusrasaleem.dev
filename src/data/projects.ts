export interface TechStackItem {
  name: string;
  iconName: "Zap" | "Sparkles" | "Database" | "Layers" | "Globe" | "Activity" | "Code2" | "Cpu";
  color: string;
}

export interface ProjectMetric {
  label: string;
  value: string;
  sub: string;
}

export interface ProjectItem {
  id: string;
  titlePart1: string;
  titlePart2: string;
  category: string;
  problem: string;
  solution: string;
  techStack: TechStackItem[];
  metrics?: ProjectMetric[];

  // Customizable Screen Image Slots
  screenshot: string;
  secondaryScreenshot?: string;
  mobileScreenshot?: string;
  paperTopScreenshot?: string;
  paperLeftScreenshot?: string;
  paperRightScreenshot?: string;

  mockupStyle: "isometric-3d-tilted-deck" | "laptop-with-mobile-duo" | "laptop-with-floating-papers" | "curved-3d-cyber-hud";

  liveUrl?: string;
  githubUrl?: string;
}

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: "voice-ai-assistant",
    titlePart1: "ENTERPRISE AI",
    titlePart2: "BUSINESS ASSISTANT",
    category: "MULTI-AGENT SYSTEM • WORKFLOW SUITE",
    problem: "Simple chatbots break down when a customer request requires multiple steps, rule checks, and passing tasks between helpers.",
    solution: "Built a 15-module AI assistant framework that checks inputs, hands tasks to specialized agents, and runs business actions reliably.",
    metrics: [
      { label: "IMPLEMENTATIONS", value: "15 Modules", sub: "Triage, Handoffs & Tools" },
      { label: "RUNTIME", value: "Python 3.13", sub: "OpenAI Agents SDK" },
      { label: "VALIDATION", value: "Pydantic", sub: "Structured Guardrails" },
    ],
    techStack: [
      { name: "Python", iconName: "Zap", color: "#58B69B" },
      { name: "OpenAI Agents SDK", iconName: "Cpu", color: "#52D3A2" },
      { name: "Multi-Agent Handoffs", iconName: "Activity", color: "#58B69B" },
      { name: "Pydantic", iconName: "Database", color: "#336791" },
      { name: "Next.js", iconName: "Globe", color: "#0070F3" }
    ],
    screenshot: "/projects/resonance-churn.webp",
    secondaryScreenshot: "/projects/resonance-churn.webp",
    mockupStyle: "isometric-3d-tilted-deck",
    liveUrl: "https://github.com/Yusra-Saleem/openai-agent-sdk",
    githubUrl: "https://github.com/Yusra-Saleem/openai-agent-sdk"
  },
  {
    id: "ai-business-automation",
    titlePart1: "BUSINESS AI",
    titlePart2: "AUTOMATION AGENT",
    category: "WORKFLOW AUTOMATION • TASK ROUTING",
    problem: "Growing teams lose hours sorting incoming requests by hand, picking the right person or tool, and tracking follow-ups.",
    solution: "Built an automated task routing web platform that reads incoming work, assigns the right action, and tracks progress in one dashboard.",
    metrics: [
      { label: "CORE STACK", value: "Next.js + TS", sub: "Full-Stack Type Safety" },
      { label: "ROUTING", value: "Automated", sub: "Skill & Task Matching" },
      { label: "STATUS", value: "GitHub Open", sub: "Verified Source Code" },
    ],
    techStack: [
      { name: "OpenAI Agents SDK", iconName: "Sparkles", color: "#E58A7B" },
      { name: "Next.js 15", iconName: "Globe", color: "#0070F3" },
      { name: "TypeScript", iconName: "Code2", color: "#58B69B" },
      { name: "PostgreSQL", iconName: "Database", color: "#3ECF8E" }
    ],
    screenshot: "/projects/agentia-cortex.webp",
    mobileScreenshot: "/projects/agentia-cortex.webp",
    mockupStyle: "laptop-with-mobile-duo",
    liveUrl: "https://github.com/Yusra-Saleem/operator-one",
    githubUrl: "https://github.com/Yusra-Saleem/operator-one"
  },
  {
    id: "car-dealership-saas",
    titlePart1: "DEALERSHIP",
    titlePart2: "MANAGEMENT SAAS",
    category: "FULL-STACK WEB APP • AUTOMOTIVE PORTAL",
    problem: "Car dealerships often rely on static pages and spreadsheets, making it hard for buyers to compare cars and book test drives online.",
    solution: "Created a modern dealership portal where buyers can filter vehicles by specs, calculate payments, and schedule test drives easily.",
    metrics: [
      { label: "DATABASE", value: "Neon Postgres", sub: "Serverless SQL Storage" },
      { label: "FRONTEND", value: "Next.js + TW", sub: "Radix & Shadcn UI" },
      { label: "VALIDATION", value: "Zod + Forms", sub: "Type-Safe Bookings" },
    ],
    techStack: [
      { name: "Next.js", iconName: "Globe", color: "#0070F3" },
      { name: "TypeScript", iconName: "Code2", color: "#58B69B" },
      { name: "Neon Postgres", iconName: "Database", color: "#336791" },
      { name: "Tailwind CSS", iconName: "Layers", color: "#38BDF8" },
      { name: "React Hook Form", iconName: "Cpu", color: "#FF9900" }
    ],
    screenshot: "/projects/quantum-ledger.webp",
    paperTopScreenshot: "/projects/quantum-ledger.webp",
    paperLeftScreenshot: "/projects/quantum-ledger.webp",
    paperRightScreenshot: "/projects/quantum-ledger.webp",
    mockupStyle: "laptop-with-floating-papers",
    liveUrl: "https://github.com/Yusra-Saleem/elite-motors",
    githubUrl: "https://github.com/Yusra-Saleem/elite-motors"
  },
  {
    id: "ai-book-docusaurus-rag",
    titlePart1: "AI BOOK",
    titlePart2: "KNOWLEDGE RAG",
    category: "DOCUMENT SEARCH • AI BOOK PLATFORM",
    problem: "Readers studying long technical books and manuals waste time scrolling page by page to find one topic or example.",
    solution: "Built an interactive online textbook with a built-in AI assistant that searches chapters and gives clear answers grounded in the book.",
    metrics: [
      { label: "VECTOR DB", value: "Qdrant", sub: "FastEmbed Indexing" },
      { label: "BACKEND", value: "FastAPI", sub: "Async Python + asyncpg" },
      { label: "AUTH & DOCS", value: "Docusaurus", sub: "Better Auth Integration" },
    ],
    techStack: [
      { name: "Docusaurus", iconName: "Globe", color: "#3ECC5F" },
      { name: "Qdrant Vector DB", iconName: "Database", color: "#DC2626" },
      { name: "FastAPI", iconName: "Zap", color: "#0070F3" },
      { name: "FastEmbed", iconName: "Cpu", color: "#58B69B" },
      { name: "OpenAI Agents", iconName: "Sparkles", color: "#E58A7B" }
    ],
    screenshot: "/projects/syntax-agent.webp",
    mockupStyle: "curved-3d-cyber-hud",
    liveUrl: "https://github.com/Yusra-Saleem/ai-robotics-book",
    githubUrl: "https://github.com/Yusra-Saleem/ai-robotics-book"
  }
];
