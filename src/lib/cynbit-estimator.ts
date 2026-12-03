export type ServiceGoal =
  | "ai-agents"
  | "fullstack-saas"
  | "cloud-devops"
  | "growth-infra";

export type CompanyScale = "startup" | "growth" | "enterprise";
export type TimelinePreference = "fast-track" | "standard" | "flexible";

export interface EstimateRequest {
  goal: ServiceGoal;
  scale: CompanyScale;
  timeline: TimelinePreference;
  companyName?: string;
  notes?: string;
}

export interface TechStackRecommendation {
  frontend: string[];
  backend: string[];
  aiAndData: string[];
  cloudAndDb: string[];
}

export interface RoadmapPhase {
  phase: string;
  duration: string;
  deliverable: string;
}

export interface EstimateResponse {
  id: string;
  generatedAt: string;
  serviceTitle: string;
  productFit: {
    name: string;
    reason: string;
  };
  estimatedWeeks: number;
  hoursSavedPerMonth: number;
  projectedRoiPercent: number;
  recommendedStack: TechStackRecommendation;
  roadmap: RoadmapPhase[];
  summary: string;
}

const SERVICE_CATALOG: Record<
  ServiceGoal,
  {
    title: string;
    productFit: { name: string; reason: string };
    baseWeeks: number;
    baseHoursSaved: number;
    baseRoi: number;
    stack: TechStackRecommendation;
    roadmap: RoadmapPhase[];
  }
> = {
  "ai-agents": {
    title: "AI Automation & Autonomous Agents",
    productFit: {
      name: "Revio + Custom LLM Agents",
      reason:
        "Combines Cynbit's AI-first response engine patterns with custom autonomous workflows.",
    },
    baseWeeks: 6,
    baseHoursSaved: 180,
    baseRoi: 310,
    stack: {
      frontend: ["Next.js 15", "TypeScript", "Tailwind CSS"],
      backend: ["FastAPI", "Python", "Node.js"],
      aiAndData: ["OpenAI / Gemini", "LangChain", "Pinecone"],
      cloudAndDb: ["AWS", "Docker", "PostgreSQL", "Redis"],
    },
    roadmap: [
      {
        phase: "1. Workflow Audit",
        duration: "Week 1",
        deliverable: "Map manual bottlenecks & agent guardrails",
      },
      {
        phase: "2. Agent & RAG Core",
        duration: "Weeks 2–4",
        deliverable: "LLM orchestration, vector memory & tool integrations",
      },
      {
        phase: "3. Eval & Deployment",
        duration: "Weeks 5–6",
        deliverable: "Automated evals, CI/CD & production monitoring",
      },
    ],
  },
  "fullstack-saas": {
    title: "Full-Stack Software & Custom SaaS",
    productFit: {
      name: "Cynbit Studio / TenantEase Architecture",
      reason:
        "Leverages Cynbit's multi-tenant SaaS foundation for rapid, high-concurrency delivery.",
    },
    baseWeeks: 8,
    baseHoursSaved: 120,
    baseRoi: 240,
    stack: {
      frontend: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS"],
      backend: ["NestJS", "TypeScript", "REST / GraphQL"],
      aiAndData: ["Structured Analytics", "Event Pipelines"],
      cloudAndDb: ["PostgreSQL", "Prisma", "Supabase", "Vercel / AWS"],
    },
    roadmap: [
      {
        phase: "1. System Design",
        duration: "Weeks 1–2",
        deliverable: "Multi-tenant schema, auth & API contracts",
      },
      {
        phase: "2. Core Product Build",
        duration: "Weeks 3–6",
        deliverable: "Interactive UI, role-based access & billing",
      },
      {
        phase: "3. QA & Launch",
        duration: "Weeks 7–8",
        deliverable: "Load testing, SEO & zero-downtime release",
      },
    ],
  },
  "cloud-devops": {
    title: "Cloud Architecture & DevOps",
    productFit: {
      name: "Cynbit 99.9% Uptime Blueprint",
      reason:
        "Hardens your infrastructure with automated CI/CD, containerization, and observability.",
    },
    baseWeeks: 4,
    baseHoursSaved: 95,
    baseRoi: 215,
    stack: {
      frontend: ["Observability Dashboards", "Next.js"],
      backend: ["Go / Rust Microservices", "Node.js"],
      aiAndData: ["Real-time Telemetry", "Log Anomaly Detection"],
      cloudAndDb: ["AWS / Azure", "Kubernetes", "Terraform", "Docker"],
    },
    roadmap: [
      {
        phase: "1. Infra Audit",
        duration: "Week 1",
        deliverable: "Cost, security & latency bottleneck report",
      },
      {
        phase: "2. IaC & Containers",
        duration: "Weeks 2–3",
        deliverable: "Terraform modules, Docker & Kubernetes setup",
      },
      {
        phase: "3. CI/CD & Alerts",
        duration: "Week 4",
        deliverable: "Automated rollbacks & 99.9% SLA monitoring",
      },
    ],
  },
  "growth-infra": {
    title: "Growth & Digital Infrastructure",
    productFit: {
      name: "Revio + CRM Automation",
      reason:
        "Unifies technical SEO, high-conversion funnels, and automated lead nurturing.",
    },
    baseWeeks: 4,
    baseHoursSaved: 110,
    baseRoi: 275,
    stack: {
      frontend: ["Next.js (SSR/ISR)", "Tailwind CSS", "Core Web Vitals"],
      backend: ["FastAPI", "Webhook Pipelines"],
      aiAndData: ["Sentiment Intelligence", "Behavior Analytics"],
      cloudAndDb: ["PostgreSQL", "Redis", "Edge CDN"],
    },
    roadmap: [
      {
        phase: "1. Funnel & SEO Audit",
        duration: "Week 1",
        deliverable: "Technical SEO fixes & conversion tracking",
      },
      {
        phase: "2. Automation Build",
        duration: "Weeks 2–3",
        deliverable: "CRM pipelines & AI lead qualification",
      },
      {
        phase: "3. Scale & Optimize",
        duration: "Week 4",
        deliverable: "A/B testing & performance ad attribution",
      },
    ],
  },
};

const SCALE_MULTIPLIER: Record<CompanyScale, { weeks: number; hours: number; roi: number }> = {
  startup: { weeks: 1, hours: 1, roi: 1 },
  growth: { weeks: 1.25, hours: 1.6, roi: 1.15 },
  enterprise: { weeks: 1.5, hours: 2.5, roi: 1.3 },
};

const TIMELINE_MULTIPLIER: Record<TimelinePreference, number> = {
  "fast-track": 0.75,
  standard: 1,
  flexible: 1.15,
};

export function generateEstimate(input: EstimateRequest): EstimateResponse {
  const service = SERVICE_CATALOG[input.goal];
  const scaleMod = SCALE_MULTIPLIER[input.scale];
  const timeMod = TIMELINE_MULTIPLIER[input.timeline];

  const estimatedWeeks = Math.max(
    2,
    Math.round(service.baseWeeks * scaleMod.weeks * timeMod)
  );
  const hoursSavedPerMonth = Math.round(service.baseHoursSaved * scaleMod.hours);
  const projectedRoiPercent = Math.round(service.baseRoi * scaleMod.roi);

  const companyLabel = input.companyName?.trim()
    ? input.companyName.trim()
    : "your organization";

  return {
    id: `cyn-${Date.now().toString(36)}`,
    generatedAt: new Date().toISOString(),
    serviceTitle: service.title,
    productFit: service.productFit,
    estimatedWeeks,
    hoursSavedPerMonth,
    projectedRoiPercent,
    recommendedStack: service.stack,
    roadmap: service.roadmap,
    summary: `Tailored ${service.title} blueprint for ${companyLabel} (${input.scale} tier) — estimated ${estimatedWeeks}-week delivery saving ~${hoursSavedPerMonth} hrs/month.`,
  };
}
