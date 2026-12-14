export const profile = {
  name: "Pranit Deshpande",
  role: "AI engineer, software and forward deployed",
  location: "Dallas, Texas",
  email: "pranitvijaydeshpande@gmail.com",
  github: "https://github.com/pranitdeshpande98",
  linkedin: "https://www.linkedin.com/in/pranitdeshpande-jan98",
};

export const navItems = [
  { name: "Trace", link: "#top" },
  { name: "How I build", link: "#evals" },
  { name: "Projects", link: "#projects" },
  { name: "Principles", link: "#principles" },
  { name: "At work", link: "#systems" },
  { name: "Ask", link: "#ask" },
];

/* Production systems I own, framed as constraint, decision, outcome. */
export type System = {
  name: string;
  tag: string;
  metric: string;
  metricLabel: string;
  constraint: string;
  decision: string;
  outcome: string;
  stack: string[];
};

export const systems: System[] = [
  {
    name: "AI HR assistant",
    tag: "LLM agent in production",
    metric: "~4,500",
    metricLabel: "employees use it",
    constraint: "A food producer with plant-floor staff and a small HR team answering the same handbook, leave and payday questions every day.",
    decision: "Retrieval over the official handbook on open-source models (gpt-oss-120b with a Qwen fallback), so answers cite policy instead of guessing.",
    outcome: "In production for every employee and the HR team since 09/2026.",
    stack: ["Python", "LLMs", "RAG", "pgvector"],
  },
  {
    name: "Enterprise integration platform",
    tag: "Integration engineering",
    metric: "50,000",
    metricLabel: "records a day",
    constraint: "60 trading partners ran through a custom database outside the ERP. Every format change broke something.",
    decision: "Rebuilt every partner on standard interfaces with validation at ingestion, then onboarded 7 new customers on the new path.",
    outcome: "Errors fell from about 100 a month to under 10.",
    stack: ["REST/SOAP", "EDI X12", "Data mapping", "SQL"],
  },
  {
    name: "Finance data pipelines",
    tag: "Data engineering",
    metric: "400K+",
    metricLabel: "rows every weekly run",
    constraint: "Accounts Receivable and sales needed one trusted view of orders, deliveries, invoices and prices.",
    decision: "15+ dbt models on Databricks, a weekly credit report, and a SQL price check on 100–200 purchase orders a day.",
    outcome: "Price mismatches reach sales the same day, before a credit memo is needed.",
    stack: ["dbt", "Databricks", "SQL Server", "Power BI"],
  },
  {
    name: "Payroll integrations",
    tag: "Cost and reliability",
    metric: "$80K",
    metricLabel: "saved every year",
    constraint: "A licensed integration platform (Boomi) moved employee data to payroll on a schedule.",
    decision: "Rewrote the 4 interfaces in-house in SSIS and T-SQL, running 5 nights a week, with SFTP file delivery.",
    outcome: "All 4,000 employee records sync nightly with no license, about 1M records a year.",
    stack: ["SSIS", "T-SQL", "SFTP", "Scheduling"],
  },
];

export type Project = {
  name: string;
  summary: string;
  proof: string;
  stack: string[];
  /** Public repo. Leave out for private work; the card then says "demo on request". */
  link?: string;
  /** Where and how it runs in the cloud. */
  deploy?: string;
  status?: string;
  kind: ProjectKind;
};

export const projectKinds = {
  agents: "Agents and LLMs",
  ml: "ML and data",
  systems: "Systems and infrastructure",
} as const;
export type ProjectKind = keyof typeof projectKinds;

/* The flagship: built end to end in Dec 2026. Numbers are measured on synthetic data (the repo says how). */
export const featured = {
  name: "Price Compliance Agents",
  summary:
    "A multi-agent system that checks every customer order against our own prices before it ships or bills, explains each difference with the agreement or notice that proves it, and leaves every decision to a person.",
  stats: [
    { value: "97.8%", label: "root cause right on held-out cases" },
    { value: "134/134", label: "attacks blocked in the adversarial suite" },
    { value: "100%", label: "over-billed lines caught before billing" },
    { value: "$0.015", label: "model cost per case" },
  ],
  points: [
    "The model never does the math. Every number must match a tool result, or the case goes to a person.",
    "Customers are kept apart by the database itself: row-level security, one role per component, forged-token and cross-customer probes in CI.",
    "332 automated and browser tests on every change, including an attack suite that found and closed 39 gaps.",
  ],
  stack: ["Python", "LangGraph", "FastAPI", "PostgreSQL", "pgvector", "Keycloak", "Next.js", "Playwright", "OpenTelemetry"],
  link: "https://github.com/pranitdeshpande98/EDI-Complaince-Validator",
  note: "Built on synthetic data, with the parser checked against published samples from 17 retailers.",
};

export const projects: Project[] = [
  {
    kind: "agents",
    name: "Roost",
    summary:
      "A multilingual HR assistant for plant-floor kiosks. It answers handbook questions in English, Spanish and Vietnamese with section citations, and routes sensitive issues to HR.",
    proof: "102 eval cases, 98% retrieval hit@5, every prompt injection blocked on a held-out set",
    stack: ["Python", "LangGraph", "FastAPI", "PostgreSQL", "pgvector", "OpenTelemetry", "Docker", "AWS EC2"],
    link: "https://github.com/pranitdeshpande98/roost-hr-assistant",
    deploy: "AWS EC2 with Docker Compose (app, Postgres, Jaeger) behind Caddy HTTPS, with nightly backups. Live demo on request.",
    status: "Deployed on AWS",
  },
  {
    kind: "agents",
    name: "Fuse",
    summary:
      "A personal AI agent on Telegram that reads my Gmail and Calendar and drafts replies. It never sends, posts or changes anything until I approve it.",
    proof: "Approval gate with idempotency keys, so an action can never run twice",
    stack: ["Python", "LangGraph", "FastAPI", "PostgreSQL", "Docker", "AWS EC2"],
    link: "https://github.com/pranitdeshpande98/fuse",
    deploy: "AWS EC2 as a systemd service with no inbound ports, Postgres in Docker, and a fallback model for rate limits.",
    status: "Deployed on AWS",
  },
  {
    kind: "systems",
    name: "Job Alerts",
    summary:
      "Scans 160+ employer careers portals (Workday, Greenhouse, Lever, Ashby, iCIMS, Oracle) every evening and keeps the tech and SAP roles that fit, with a dashboard to tune companies and filters.",
    proof: "One scan covers 160+ portals plus the a16z job board's ~12,600 postings",
    stack: ["Python", "Flask", "Playwright", "SQLite", "Docker", "AWS ECS Fargate", "GitHub Actions"],
    deploy: "AWS ECS Fargate: image built by GitHub Actions into ECR, SQLite on EFS, logs in CloudWatch. Scales to zero between demos.",
    status: "Deployed on AWS",
  },
  {
    kind: "agents",
    name: "Drug Interaction Checker",
    summary:
      "Six agents check a drug pair across two custom MCP servers. An LLM judge and a human review step reject any claim that can't be traced to a source.",
    proof: "First verdict streams in about 3 seconds",
    stack: ["Next.js", "TypeScript", "FastAPI", "LangGraph", "MCP", "Claude"],
    link: "https://github.com/pranitdeshpande98/drug-interaction-checker",
  },
  {
    kind: "ml",
    name: "Cancer NGS Pipeline",
    summary:
      "Simulated sequencing reads for BRCA1 are aligned, variant-called and annotated against ClinVar, then served through an API to a React dashboard.",
    proof: "4 Dockerized stages run end to end, with a smoke test in CI on every push",
    stack: ["Python", "Docker", "GATK", "PostgreSQL", "Flask", "React"],
    link: "https://github.com/pranitdeshpande98/Cancer_NGS_Pipeline",
  },
  {
    kind: "systems",
    name: "Neuro Pipeline",
    summary:
      "An EEG processing platform designed around one Kubernetes Job per subject, with a reconciler that keeps run status correct even when a pod dies without reporting back.",
    proof: "Built so far: the data model, idempotent ingestion into object storage, and a stage framework that rejects a misordered pipeline",
    stack: ["Python", "Django", "PostgreSQL", "MinIO", "Kubernetes"],
    link: "https://github.com/pranitdeshpande98/Neuro-Pipeline",
    status: "In progress",
  },
];

export const moreProjects: Project[] = [
  {
    kind: "systems",
    name: "Concurrent Bank Account Manager",
    summary:
      "A multithreaded C++ TCP server that lets many clients move money between shared accounts at once without a lost update or a deadlock.",
    proof: "1,800+ transactions a second at 100 clients, p95 near 1 ms",
    stack: ["C++", "POSIX threads", "TCP sockets", "Mutexes"],
    link: "https://github.com/pranitdeshpande98/Centralized-Multi-User-Concurrent-Bank-Account-Manager",
  },
];

export const extraProject: Project = {
  kind: "ml",
    name: "Knee Osteoarthritis Grading",
  summary:
    "A fine-tuned Xception CNN grades knee X-rays into 5 severity levels and explains itself with Grad-CAM heatmaps. A Django app turns each result into a PDF report written by GPT-4o.",
  proof: "Trained on 8,260 X-rays, correcting a 13:1 class imbalance with class weights",
  stack: ["Python", "TensorFlow", "Django", "PostgreSQL", "GPT-4o"],
  link: "https://github.com/pranitdeshpande98",
};

export const experience = [
  {
    role: "Senior Software Engineer",
    org: "Bachoco",
    dates: "2025 to now",
    note: "Sole US engineer at a 4,500-employee food producer. I own the company's first AI assistant, partner integrations, finance data pipelines and payroll systems.",
  },
  {
    role: "Software Developer Intern",
    org: "VITG Corp",
    dates: "2024 to 2025",
    note: "Built a federal contract tracker on the USAspending.gov API that posts awards to Slack, with Gemini Q&A on why bids were won.",
  },
  {
    role: "Graduate Assistant",
    org: "University of Maryland, Baltimore County",
    dates: "2023 to 2024",
    note: "Wrote an autograder that catches race conditions and memory leaks for 65 Operating Systems students.",
  },
  {
    role: "Software Engineer",
    org: "Accenture",
    dates: "2019 to 2022",
    note: "Customer-facing delivery for the State of Michigan tax platform: 6 agency integrations, a call-center tool for about 6,000 calls a tax season, and 35% fewer post-release defects.",
  },
];
