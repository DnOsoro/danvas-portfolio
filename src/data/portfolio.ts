export const siteConfig = {
  name: "Danvas Osoro",
  shortRole: "Data Engineer · Data Analyst · Industrial Mathematics",
  headline: "Engineering reliable data systems. Turning complexity into intelligence.",
  bio: "I build data pipelines, analytical platforms and intelligent applications that transform fragmented operational data into trusted datasets and actionable business insights.",
  bioSecondary:
    "My work spans data engineering, analytics, business intelligence and applied AI, using Python, SQL, modern data architectures and LLM-powered applications.",
  availabilityLabel: "Open to remote opportunities",
  availabilityDetail:
    "in Data Engineering, Analytics Engineering, Business Intelligence and Applied AI.",
  location: "Nairobi, Kenya · EAT (UTC+3)",
  url: "https://auspify-internship-de.vercel.app",
  email: "mailto:dnosoro98@gmail.com",
  emailDisplay: "dnosoro98@gmail.com",
  phone: "+254 797 878535",
  github: "https://github.com/DnOsoro",
  linkedin: "https://www.linkedin.com/",
  copyrightYear: 2026,
};

export const navLinks = [
  { label: "About", href: "/about" },
  { label: "Experience", href: "/experience" },
  { label: "Projects", href: "/work" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export const cvFormats = [
  {
    group: "Data Engineering & Analytics CV",
    items: [
      { label: "PDF", badge: "Primary", ext: ".pdf", href: "/cv/Danvas-Osoro-CV.pdf" },
    ],
  },
];

export type Project = {
  slug: string;
  title: string;
  status: "Live" | "In Progress" | "Completed" | "Architecture";
  featured?: boolean;
  summary: string;
  metrics: string;
  highlights: string[];
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
};

export const projects: Project[] = [
  {
    slug: "bata-sustainability-intelligence",
    title: "Bata Sustainability Intelligence",
    status: "Live",
    featured: true,
    summary:
      "An end-to-end AI-powered sustainability analytics, data engineering, and reporting platform consolidating environmental emissions, supplier audits, CAPs, and occupational safety (LTIFR) into interactive dashboards with natural-language and voice-enabled AI.",
    metrics: "Python · FastAPI · Next.js · NVIDIA Nemotron · MsingiAI Voices · Vercel",
    highlights: [
      "Data engineering pipeline in Python/Pandas/Parquet handling supplier ID normalisation, audit revision deduplication, score validation, and Scope 1 & 2 emissions intensity calculations.",
      "Supplier sustainability intelligence classifying high-risk suppliers (latest valid score < 60 or zero-tolerance findings) and tracking CAP closure rates, overdue actions, and root causes.",
      "Occupational health & safety monitoring including Lost Time Injury Frequency Rate (LTIFR) across production sites and countries.",
      "Interactive Recharts dashboards paired with an NVIDIA Nemotron AI assistant and MsingiAI Voices (ASR/TTS) for accessible, natural-language exploration.",
    ],
    stack: ["Python", "Pandas", "Parquet", "FastAPI", "Next.js", "TypeScript", "Tailwind CSS", "Recharts", "NVIDIA Nemotron", "MsingiAI Voices", "Vercel"],
    liveUrl: "https://bata-sustainability-intelligence.vercel.app/",
    repoUrl: "https://github.com/DnOsoro/bata-sustainability-intelligence",
  },
  {
    slug: "auspify-internship-de",
    title: "Auspify — Netflix Catalogue Intelligence",
    status: "Live",
    summary:
      "End-to-end analytics platform: raw CSV → SeaweedFS Parquet data lake → PostgreSQL warehouse (Neon) → dbt Core marts → Next.js analytics API → grounded NVIDIA Nemotron AI analyst, deployed on Vercel.",
    metrics: "8,786 titles · 17 dbt models · 88 tests · 8 sources · 98-min median runtime",
    highlights: [
      "Cleaned and validated 8,790 raw records down to 8,786 unique titles (6,123 Movies, 2,663 TV Shows), storing Parquet outputs in a SeaweedFS data lake and PostgreSQL warehouse.",
      "Built a versioned dbt Core 1.12.5 layer (staging → intermediate → marts) with 17 models, 88 tests, and 8 sources; peak complete year for additions was 2019 (2,013 titles).",
      "Kept all SQL server-side behind Next.js API routes (/api/kpis, /api/analytics, /api/trends, /api/ai) so the browser never touches database credentials.",
      "Grounded the NVIDIA Nemotron AI analyst in verified analytical context (no arbitrary SQL execution) with input-size limits, timeouts, and reasoning-text stripping.",
    ],
    stack: ["Python", "Pandas", "Parquet", "SeaweedFS", "PostgreSQL", "Neon", "dbt Core", "Next.js", "TypeScript", "Tailwind CSS", "NVIDIA Nemotron", "Docker", "Vercel"],
    liveUrl: "https://auspify-internship-de.vercel.app/",
    repoUrl: "https://github.com/DnOsoro/auspify-internship_DE",
  },
  {
    slug: "openstore-ai-analytics",
    title: "OpenStore AI Analytics",
    status: "Live",
    summary:
      "An end-to-end analytics project combining a layered PostgreSQL data engineering pipeline (SeaweedFS → raw → staging → core → analytics) with a natural-language AI query layer that generates guarded, read-only SQL, results tables, and charts.",
    metrics: "PostgreSQL 15 · Pandera · FastAPI · SQL Guardrails · Gemini (OpenRouter) · Vercel",
    highlights: [
      "Built a layered pipeline on the Olist Brazilian E-Commerce dataset: SeaweedFS S3-compatible data lake, raw/staging/core schemas (dim_customers, fct_orders), and business-ready analytics views.",
      "Validated raw tables with Pandera before transformation (non-null keys, valid order statuses, positive prices, non-negative freight values, valid item numbers).",
      "Enforced strict SQL guardrails (src/api/guardrails.py): rejects multi-statement queries, allows SELECT only, blocks DDL/DML and pg_* system objects, and appends LIMIT 100 when omitted.",
      "Displays the validated SQL alongside the results table and Recharts bar chart so users can inspect exactly what ran.",
    ],
    stack: ["Python", "FastAPI", "PostgreSQL 15", "SeaweedFS", "Pandas", "Pandera", "SQLAlchemy", "Gemini (OpenRouter)", "Next.js", "TypeScript", "Tailwind CSS", "Recharts", "Docker", "Vercel"],
    liveUrl: "https://openstore-delta.vercel.app",
    repoUrl: "https://github.com/dnosoro/openstore",
  },
  {
    slug: "rag-research-assistant",
    title: "RAG Research Assistant",
    status: "Live",
    summary:
      "A hybrid RAG-based research assistant that lets users upload scientific papers, ask questions in plain English, and get grounded, cited answers backed by ChromaDB semantic search, BM25 lexical search, and Reciprocal Rank Fusion.",
    metrics: "PyPDF · FastAPI · ChromaDB · BM25 + RRF · Gemini API · Streamlit",
    highlights: [
      "Document ingestion with PyPDF parsing uploaded scientific papers into overlapping text chunks for dynamic indexing.",
      "Decoupled FastAPI backend separating ingestion, retrieval, and inference routes from the Streamlit UI.",
      "Hybrid retrieval combining vector embeddings and cosine similarity in ChromaDB with BM25 sparse retrieval, fused and re-ranked via Reciprocal Rank Fusion (RRF).",
      "Strict Gemini API grounding instructions to eliminate hallucinations and cite precise sources back to the uploaded paper.",
    ],
    stack: ["Python", "FastAPI", "PyPDF", "ChromaDB", "BM25", "Reciprocal Rank Fusion", "Gemini API", "Streamlit", "RAG"],
    liveUrl: "https://lnkd.in/dTrHsn-z",
  },
];

export const experience = [
  {
    role: "Data Engineer",
    company: "MsingiAI · Internship",
    location: "Nairobi County, Kenya · Remote",
    period: "Oct 2026 – Present · 3 mos",
    summary:
      "Building ingestion, hybrid retrieval, and data-quality pipelines for MsingiAI’s production knowledge systems.",
    bullets: [
      "Build and maintain Python and SQL ingestion pipelines that normalize schemas, extract metadata, and deduplicate multi-source records into canonical datasets.",
      "Implement hybrid lexical (BM25) and vector retrieval pipelines using Reciprocal Rank Fusion (RRF), enforcing metadata partition filters prior to ranking to prevent cross-entity scope leakage.",
      "Write automated regression and boundary tests alongside DVC dataset versioning to catch schema drift, fallback errors, and edge-case regressions before deployment.",
      "Maintain pipeline documentation and data lineage, working directly with engineering and non-technical stakeholders to clarify data contracts and resolve upstream quality issues.",
    ],
    tools: ["Python", "SQL", "BM25", "Vector Retrieval", "RRF", "DVC", "Regression Testing", "Data Lineage"],
  },
  {
    role: "Data Analyst, Business Analyst & BI Consultant",
    company: "Freelance — Remote Consulting Project",
    location: "Nairobi, Kenya (U.S. Client)",
    period: "Aug 2022 – Dec 2025",
    summary:
      "Turned fragmented patient-care and nursing records into structured statistical analysis and decision-support reports for a U.S.-based nursing professional.",
    bullets: [
      "Cleaned and structured historical patient-care records in Python and SQL covering characteristics, nursing interventions, observation frequency, medication schedules, length of stay, and outcomes.",
      "Identified intervention patterns showing that higher monitoring frequency did not necessarily align with poorer outcomes—surfacing opportunities to review care intensity and timing.",
      "Built statistical and regression models to identify operational factors consistently associated with longer stays and repeated interventions.",
      "Used scenario analysis to evaluate how monitoring frequency, intervention timing, and nursing workload affected operational requirements, presenting assumptions and recommendations clearly alongside clinical judgement.",
    ],
    tools: ["Python", "SQL", "Pandas", "Excel", "Statistical Analysis", "Regression", "Scenario Analysis", "BI"],
  },
];

export const educationAndCerts = [
  { title: "BSc Industrial Mathematics", issuer: "JKUAT", year: "2022" },
  { title: "AWS Certified Cloud Practitioner", issuer: "AWS", year: "2025" },
  { title: "Databricks Lakehouse Fundamentals", issuer: "Databricks", year: "2025" },
  { title: "Data Science & Data Analytics Programme", issuer: "ALX", year: "2024" },
  { title: "Google Data Analytics Professional Certificate", issuer: "Google", year: "2024" },
];

export const principles = [
  {
    number: "01",
    title: "Understand the workflow",
    description:
      "Identify operational bottlenecks, data sources and business requirements before designing solutions.",
  },
  {
    number: "02",
    title: "Engineer reliable foundations",
    description:
      "Build structured, reproducible pipelines with consistent transformations and validated datasets.",
  },
  {
    number: "03",
    title: "Prioritise evidence over assumptions",
    description:
      "Use quantitative analysis, trustworthy metrics and grounded AI to support decisions.",
  },
  {
    number: "04",
    title: "Design for reliability",
    description:
      "Emphasise data integrity, reconciliation, testing, traceability and maintainability.",
  },
];

export const stackGroups = [
  {
    title: "Data Engineering & Lakehouse",
    items: [
      "Python",
      "SQL",
      "Pandas",
      "NumPy",
      "DuckDB",
      "PySpark",
      "Delta Lake",
      "Airflow",
      "ETL/ELT",
      "Parquet",
    ],
  },
  {
    title: "Analytics & Business Intelligence",
    items: [
      "Power BI",
      "DAX",
      "Tableau",
      "Excel",
      "Power Query",
      "Statistical Analysis",
      "EDA",
    ],
  },
  {
    title: "Databases & Data Modelling",
    items: [
      "PostgreSQL",
      "MongoDB Atlas",
      "Star Schema",
      "Dimensional Modelling",
      "Data Quality",
    ],
  },
  {
    title: "Applied AI & Systems",
    items: [
      "LLMs",
      "RAG",
      "Text-to-SQL",
      "Semantic Search",
      "Vector Retrieval",
      "FastAPI",
    ],
  },
  {
    title: "Cloud & Engineering Ops",
    items: [
      "AWS",
      "Docker",
      "Linux",
      "Git",
      "GitHub",
      "REST APIs",
      "Next.js",
      "TypeScript",
    ],
  },
];

export const aboutContent = {
  heading: "About",
  name: "Danvas Osoro",
  rolesLine: "Data Engineer | Analytics Engineer | AI Engineer",
  tagline: "Engineering reliable data systems. Delivering intelligence that drives decisions.",
  paragraphs: [
    "I am a Data Engineer and Data Analyst specialising in building reliable data systems, developing analytical solutions and turning complex information into meaningful business insights. With a BSc in Industrial Mathematics and 3+ years of experience across data engineering, analytics and business intelligence, I combine strong technical expertise with quantitative thinking and practical problem-solving.",
    "I work across the entire data lifecycle, from extracting and integrating data from multiple sources to building automated pipelines, managing databases, ensuring data quality and delivering insightful dashboards and reports.",
    "My technical expertise spans Python, SQL, Pandas, PostgreSQL, DuckDB, Power BI, Tableau, Databricks, Apache Spark, PySpark, Delta Lake, Apache Airflow and AWS. I also engineer AI-powered applications using large language models, Retrieval-Augmented Generation (RAG), semantic search and Text-to-SQL.",
    "I believe great data solutions should do more than process information. They should make data trustworthy, simplify complex operations, uncover opportunities and give businesses the clarity to make better decisions.",
  ],
  philosophy: {
    heading: "My Engineering Philosophy",
    paragraphs: [
      "Good data engineering is not simply about moving data from one system to another. It is about building systems that people can trust.",
      "I prioritise data accuracy, reproducibility, scalability, maintainability and measurable business value. Every pipeline, analytical model and reporting solution should serve a clear purpose and make the next stage of decision-making more reliable.",
    ],
    goal: "My goal is simple: engineer better data foundations, develop meaningful intelligence and turn information into measurable impact.",
  },
};

export const detailedCompetencies = [
  {
    number: "01",
    title: "Data Engineering & Architecture",
    summary:
      "ETL/ELT, Python, SQL, data pipelines, PostgreSQL, DuckDB, Databricks, PySpark, Delta Lake, Apache Airflow.",
    items: [],
  },
  {
    number: "02",
    title: "Data Quality & Reliability",
    summary:
      "Data validation, reconciliation, profiling, anomaly detection, integrity controls and automated testing.",
    items: [],
  },
  {
    number: "03",
    title: "Analytics & Quantitative Modelling",
    summary:
      "Statistical analysis, regression, forecasting, trend analysis, segmentation and optimisation.",
    items: [],
  },
  {
    number: "04",
    title: "Business Intelligence & Reporting",
    summary:
      "Power BI, DAX, Tableau, Excel, Google Sheets, KPI frameworks, interactive dashboards and reporting automation.",
    items: [],
  },
  {
    number: "05",
    title: "AI & Intelligent Applications",
    summary:
      "LLM applications, RAG, Text-to-SQL, semantic search, vector retrieval and AI-assisted analytics.",
    items: [],
  },
  {
    number: "06",
    title: "Technical Delivery",
    summary:
      "Solution design, requirements analysis, stakeholder collaboration, documentation and analytical storytelling.",
    items: [],
  },
];

export const coreCompetencies = [
  {
    group: "Data Engineering & Pipeline Development",
    detail: "ETL/ELT, data pipeline development, ingestion, transformation, dataset integration, analytical dataset preparation, Python-based workflows, Apache Spark, Databricks, DuckDB.",
  },
  {
    group: "Data Quality & Reliability",
    detail: "Data validation, quality assurance, reconciliation, missing-data and duplicate detection, anomaly identification, automated validation, root-cause analysis, data integrity.",
  },
  {
    group: "Quantitative & Statistical Analysis",
    detail: "Descriptive statistics, regression, quantitative modelling, forecasting, trend analysis, segmentation, performance analysis, A/B testing, optimisation.",
  },
  {
    group: "Business Intelligence & Reporting",
    detail: "Power BI, Tableau, Excel, dashboard and KPI development, analytical reporting, reporting automation, data visualisation.",
  },
  {
    group: "AI & Data Applications",
    detail: "LLM applications, natural-language data analysis, Text-to-SQL, RAG, semantic search, vector retrieval, AI-assisted analytics.",
  },
  {
    group: "Stakeholder & Delivery",
    detail: "Requirements gathering, cross-functional collaboration, analytical storytelling, technical-to-non-technical communication, documentation.",
  },
];
