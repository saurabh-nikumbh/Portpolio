import type { Project, Experience } from "@/types/database";

export const profile = {
  name: "Saurabh K. Nikumbh",
  role: "Consultant – Business Intelligence & Data Analytics",
  location: "Pune, India",
  intro: "I turn complex data into clear business decisions.",
  summary: "Data and Business Intelligence professional focused on analytical reporting, KPI standardization, data quality and decision-support solutions.",
  email: "saurabh.nikumbh10@gmail.com",
  linkedin: "https://www.linkedin.com/in/saurabh-nikumbh-b04b9b20b/",
  github: "https://github.com/saurabh-nikumbh",
  resume: "/resume/Saurabh_Nikumbh_Resume.pdf"
};

export const skills = [
  { name: "SQL & PostgreSQL", group: "Data" },
  { name: "Power BI", group: "Business Intelligence" },
  { name: "Microsoft Fabric", group: "Data Platform" },
  { name: "Python", group: "Programming" },
  { name: "Data Modeling", group: "Data Engineering" },
  { name: "ETL & Data Pipelines", group: "Data Engineering" },
  { name: "Generative AI", group: "AI" },
  { name: "Prompt Engineering & RAG", group: "AI" },
  { name: "Excel", group: "Analytics" }
];

export const experience: Experience[] = [
  { id: "1", role: "Consultant – Business Intelligence & Data Analytics", company: "EY", period: "Sep 2026 – Present", description: "Developing reporting and analytics solutions using SQL, Microsoft Fabric and Power BI.", sort_order: 1 },
  { id: "2", role: "Associate Consultant – Business Risk Consulting", company: "EY", period: "Aug 2025 – Sep 2026", description: "Supported business risk, reporting, governance and analytics initiatives.", sort_order: 2 },
  { id: "3", role: "Senior Analyst", company: "EY", period: "Jul 2024 – Aug 2025", description: "Contributed to consulting delivery, reporting and process improvement activities.", sort_order: 3 }
];

export const projects: Project[] = [
  { id: "1", title: "Revenue Anomaly Monitoring", slug: "revenue-anomaly-monitoring", summary: "An analytics workflow to identify unusual revenue patterns and support faster investigation.", description: "Illustrative portfolio project concept. Replace this with your implementation details, screenshots and verified outcomes.", category: "Data Analytics", technologies: ["PostgreSQL", "Python", "FastAPI"], image_url: null, github_url: null, demo_url: null, published: true, created_at: "" },
  { id: "2", title: "Executive KPI Cockpit", slug: "executive-kpi-cockpit", summary: "A management reporting experience for schedule, risk, financial and delivery KPIs.", description: "Illustrative portfolio project concept. Add sanitized screenshots and describe your actual contribution.", category: "Business Intelligence", technologies: ["Power BI", "Microsoft Fabric", "SQL"], image_url: null, github_url: null, demo_url: null, published: true, created_at: "" },
  { id: "3", title: "AI Scheduling Assistant", slug: "ai-scheduling-assistant", summary: "An AI-assisted concept for exploring project schedules, WBS structures and delivery risks.", description: "Illustrative portfolio project concept. Clearly label prototype work and add only capabilities you have built.", category: "Generative AI", technologies: ["Python", "LLMs", "RAG"], image_url: null, github_url: null, demo_url: null, published: true, created_at: "" }
];
