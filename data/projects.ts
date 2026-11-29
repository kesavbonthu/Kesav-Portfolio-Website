export interface Project {
  slug: string;
  title: string;
  company?: string;
  summary: string;
  role: string;
  metrics: { value: string; label: string }[];
  tags: string[];
  appUrl?: string;
}

export const projects: Project[] = [
  {
    slug: "citi-trading-platform",
    title: "Integrated Trading Platform",
    company: "Citigroup",
    summary: "Launched an integrated trading platform across four global markets and reduced p90 trade booking time by 20%.",
    role: "Drove the product vision and roadmap from zero to launch and led a six-person cross-functional team. The platform supported more than $1 billion in revenue.",
    metrics: [
      { value: "20%", label: "Lower p90 trade booking time" },
      { value: "4", label: "Global markets launched" },
      { value: "$1B+", label: "Revenue supported" },
    ],
    tags: ["Product strategy", "Trading platforms", "0-to-1 launch"],
  },
  {
    slug: "endomd-ai-triage",
    title: "AI Patient Intake",
    company: "EndoMD Health",
    summary: "Automated EHR processing, clinical data extraction, and patient history summarization.",
    role: "Designed the intake solution and embedded AI-generated patient histories into physician workflows to prepare charts sooner before consultations.",
    metrics: [
      { value: "95%+", label: "Extraction accuracy" },
      { value: "40%", label: "Less administrative intake processing time" },
      { value: "10%", label: "More daily appointment capacity" },
    ],
    tags: ["Healthcare AI", "Clinical workflows", "Automation"],
  },
  {
    slug: "automated-ci-cd-pipeline",
    title: "Release Automation",
    company: "Citigroup",
    summary: "Automated releases from end to end across engineering and release management.",
    role: "Led discovery, scope refinement, team alignment, phased rollout, testing, and measurement. Drove adoption and expanded the rollout after evaluating results.",
    metrics: [
      { value: "50%", label: "Shorter deployment times" },
      { value: "1,000+", label: "Developer hours saved" },
      { value: "2×", label: "Release frequency" },
    ],
    tags: ["Developer platforms", "CI/CD", "Adoption"],
  },
  {
    slug: "dynamic-revenue-dashboard",
    title: "Self-Service Analytics",
    company: "Citigroup",
    summary: "Turned a reporting tool into a self-service analytics platform through user feedback and iteration.",
    role: "Delivered flexible data views, customizable dashboards, and tailored reporting to help users get to insights faster.",
    metrics: [{ value: "30%", label: "Faster time to insight" }],
    tags: ["Product discovery", "Analytics", "Reporting"],
  },
  {
    slug: "testing-automation",
    title: "Software Testing Automation",
    company: "Citigroup",
    summary: "Led a business-unit-wide testing automation initiative to reduce manual effort.",
    role: "Worked across more than 40 engineering and QA stakeholders to drive the initiative.",
    metrics: [
      { value: "40%", label: "Less manual testing effort" },
      { value: "$300K", label: "Annual operational capacity unlocked" },
    ],
    tags: ["QA", "Workflow automation"],
  },
  {
    slug: "revenue-splitting-automation",
    title: "Revenue Allocation Automation",
    company: "Citigroup",
    summary: "Replaced repetitive manual entries with automated revenue allocation for sales teams.",
    role: "Streamlined the sales workflow to cut processing effort and lower annual costs.",
    metrics: [
      { value: "50%", label: "Less processing effort" },
      { value: "$500K", label: "Annual cost savings" },
    ],
    tags: ["Sales workflows", "Automation"],
  },
  {
    slug: "deal-visibility",
    title: "Pre-Trade Deal Visibility",
    company: "Citigroup",
    summary: "Built an upstream pipeline connecting sales intake to trading desks.",
    role: "Gave traders visibility into deals before trade booking and reduced ad hoc status inquiries.",
    metrics: [
      { value: "80%", label: "Active trader adoption" },
      { value: "60%", label: "Fewer pre-trade status inquiries" },
    ],
    tags: ["Trading workflows", "Data pipelines"],
  },
  {
    slug: "transaction-platform-modernization",
    title: "Transaction Platform Modernization",
    company: "Citigroup",
    summary: "Redesigned a legacy transaction platform and modernized high-volume settlement services.",
    role: "Led four engineers to modularize core services and containerized settlement services processing over 10 million daily transactions, bringing production outages to near zero.",
    metrics: [
      { value: "20%", label: "Higher processing throughput" },
      { value: "$250K", label: "Annual infrastructure savings" },
      { value: "80%", label: "Less system downtime" },
    ],
    tags: ["Cloud modernization", "Platform engineering"],
  },
  {
    slug: "ai-inbox-task-list",
    title: "Inbox Assistant",
    summary: "An agentic workflow that categorizes and prioritizes email and automates tasks and reminders.",
    role: "Developed the workflow to streamline everyday inbox management.",
    metrics: [],
    tags: ["AI agents", "Workflow automation"],
    appUrl: "https://inbox-assistant-kesav.kesavb.chatgpt.site/",
  },
];

export const categories = ["All", ...new Set(projects.flatMap(({ tags }) => tags))];
