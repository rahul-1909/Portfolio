// Generated portfolio data from Prismic live repository

export interface ProjectSection {
  section_title: string;
  subtitle?: string;
  body: string;
  image: string | null;
  video_url: string | null;
  mobile_video_url: string | null;
  live_url?: string | null;
  repo_url?: string | null;
  tech?: string;
  role?: string;
  timeline?: string;
  location?: string;
  badge?: string;
  responsibilities?: string[];
  stack?: string[];
}

export interface Project {
  id: string;
  title: string;
  date: string;
  websiteUrl: string | null;
  thumbnail: string;
  sections: ProjectSection[];
}

export interface DestinationPhoto {
  image: string;
  link?: any;
}

export interface Destination {
  id: string;
  airport_code: string;
  name: string;
  photos: DestinationPhoto[];
}

export interface AboutData {
  intro: string[];
  recognitionsTitle: string;
  recognitions: string[];
  final: string[];
  credits: string[];
}

export const projects: Project[] = [
  {
    id: "experience",
    title: "Experience",
    date: "Career & Roles",
    websiteUrl: null,
    thumbnail: "/images/projet01.f4282e02.png",
    sections: [
      {
        section_title: "Virtusa",
        subtitle: "Software Intern",
        badge: "Internship",
        role: "Software Intern",
        timeline: "Aug 2025 – Jun 2026",
        location: "Chennai, India",
        body: "Built full-stack features for a digital loan management web application, a project assigned by senior engineers, using Spring Boot, Maven, REST APIs and Angular. Integrated APIs, fixed bugs and improved workflows to support sprint delivery in an agile team.",
        responsibilities: [
          "Built full-stack features for a digital loan management web application, a project assigned by senior engineers, using Spring Boot, Maven, REST APIs and Angular.",
          "Integrated APIs, fixed bugs and improved workflows to support sprint delivery in an agile team."
        ],
        stack: ["Java", "Spring Boot", "Maven", "REST APIs", "Angular", "Agile"],
        image: null,
        video_url: null,
        mobile_video_url: null
      }
    ]
  },
  {
    id: "projects",
    title: "Projects",
    date: "Selected Works",
    websiteUrl: "https://multi-agent-autonomous-rag-engine.onrender.com/",
    thumbnail: "/images/projet01.f4282e02.png",
    sections: [
      {
        section_title: "NexusAI",
        subtitle: "Corrective Multi-Agent RAG Engine",
        tech: "LangGraph · Qdrant · FastAPI · Docker · Groq",
        live_url: "https://multi-agent-autonomous-rag-engine.onrender.com/",
        repo_url: "https://github.com/rahul-1909/NexusAI",
        body: "An agent graph that routes each query, grades the retrieved documents and checks the answer is grounded before returning it with citations.\n\nHIGHLIGHTS\n\n1. LangGraph router, grader, rewriter and answer agents.\n2. Qdrant vector search with FastEmbed embeddings on CPU.\n3. Rewrites weak queries and retries when retrieved documents are irrelevant.\n4. Dockerised FastAPI backend with Groq inference.",
        image: null,
        video_url: null,
        mobile_video_url: null
      },
      {
        section_title: "Faultline Simulator",
        subtitle: "Deterministic Distributed Failure Simulator",
        tech: "C++17 · Go · FastAPI · React 18 · Redpanda",
        live_url: "https://faultline-cvza.onrender.com/",
        repo_url: "https://github.com/rahul-1909/faultline-simulator",
        body: "A discrete-event simulator that reproduces distributed system failures from a fixed seed.\n\nHIGHLIGHTS\n\n1. C++17 engine with a virtual clock for repeatable runs.\n2. Models node crashes, full queues, network partitions, packet loss and retry storms.\n3. Go orchestrator, Python analytics service and React dashboard.\n4. Docker Compose stack with Redpanda, Prometheus and Grafana.",
        image: null,
        video_url: null,
        mobile_video_url: null
      },
      {
        section_title: "Star Finance",
        subtitle: "Gold Loan Management System",
        tech: "Java 17 · Spring Boot · Angular 20 · MySQL · Tailwind CSS",
        live_url: "https://github.com/rahul-1909/gold-lending-platform",
        repo_url: "https://github.com/rahul-1909/gold-lending-platform",
        body: "A full-stack loan application covering KYC, gold valuation, loan offers, disbursement and closure.\n\nHIGHLIGHTS\n\n1. 27 REST endpoints secured with JWT for three roles.\n2. 7-table MySQL schema and 42 JUnit tests.\n3. Separate customer and staff portals.\n4. BCrypt password hashing, OAuth2 login support and consistent error handling.",
        image: null,
        video_url: null,
        mobile_video_url: null
      },
      {
        section_title: "AgentAssure",
        subtitle: "Regression Testing for AI Agents",
        tech: "Python · FastAPI · SQLAlchemy · React",
        live_url: "https://agentassure.onrender.com/",
        repo_url: "https://github.com/rahul-1909/agentassure",
        body: "Turns reviewer-confirmed failures of voice and chat agents into regression tests and blocks releases that fall below quality thresholds.\n\nHIGHLIGHTS\n\n1. PII masking with a 90-day purge.\n2. Risk-based sampling and reviewer calibration.\n3. Persona simulator for stress testing.\n4. 70+ pytest tests with an 85% coverage gate in GitHub Actions.",
        image: null,
        video_url: null,
        mobile_video_url: null
      },
      {
        section_title: "RAG Under Rate Limits",
        subtitle: "LLM Pipeline Benchmarks",
        tech: "Python · Groq · Streamlit",
        live_url: "https://github.com/rahul-1909/llm-pipeline-under-rate-limits",
        repo_url: "https://github.com/rahul-1909/llm-pipeline-under-rate-limits",
        body: "A retrieval pipeline measured and hardened under strict LLM rate limits.\n\nHIGHLIGHTS\n\n1. Verifies citations before output and refuses early when evidence is weak.\n2. 59% fewer prompt tokens at the same correct-and-cited score on 20 questions.\n3. Traced a 12.7 s delay to silent SDK retries when model latency was about 438 ms.\n4. Calibrated stand-in server for burst and overload tests.",
        image: null,
        video_url: null,
        mobile_video_url: null
      },
      {
        section_title: "PayNudge",
        subtitle: "Invoicing over MCP",
        tech: "TypeScript · Next.js · Supabase",
        live_url: "https://paynudge-mcp.vercel.app",
        repo_url: "https://github.com/rahul-1909/paynudge-mcp",
        body: "Invoicing and payment follow-up that Claude or ChatGPT can operate through a stateless MCP server.\n\nHIGHLIGHTS\n\n1. 7 MCP tools to create, track and follow up on invoices.\n2. Supabase row-level security.\n3. Public invoice pages with UPI QR codes.\n4. Daily cron job that flags overdue invoices and emails reminders.",
        image: null,
        video_url: null,
        mobile_video_url: null
      },
      {
        section_title: "Splitboard",
        subtitle: "Shared House Bill Splitter",
        tech: "TypeScript · React · Hono · Cloudflare Workers · D1",
        live_url: "https://splitboard.nrahulteja19.workers.dev",
        repo_url: "https://github.com/rahul-1909/shared-home-bill-splitter/tree/live-ui",
        body: "Splits house bills between the people in a home and tracks who still owes what.\n\nHIGHLIGHTS\n\n1. Money stored as whole cents so shares always add up to the bill.\n2. Idempotency keys so a retried payment is not recorded twice.\n3. Atomic update stops two requests from paying the same share.\n4. Bill and shares saved together in one database batch.",
        image: null,
        video_url: null,
        mobile_video_url: null
      },
      {
        section_title: "QueryAI",
        subtitle: "Text-to-SQL Analytics Assistant",
        tech: "Python · LangChain · Streamlit · Plotly · MySQL",
        live_url: "https://nl2sql-analytics.streamlit.app/",
        repo_url: "https://github.com/rahul-1909/Natural-Language-to-SQL-Converter",
        body: "Turns plain English or spoken questions into SQL, runs them and charts the results.\n\nHIGHLIGHTS\n\n1. Voice input with Groq Whisper.\n2. Reads the database schema before writing SQL.\n3. Works with sample data, uploaded CSV or SQLite files and MySQL.\n4. Plotly bar and pie charts.",
        image: null,
        video_url: null,
        mobile_video_url: null
      },
      {
        section_title: "ConvoLens AI",
        subtitle: "Voice and Chat Agent QA",
        tech: "Python · FastAPI · Pydantic v2 · HDBSCAN",
        live_url: "https://convolens-ai-qa-phi.vercel.app/",
        repo_url: "https://github.com/rahul-1909/convolens-ai-qa",
        body: "Evaluates conversation transcripts, attributes each failure to a system layer and groups recurring patterns.\n\nHIGHLIGHTS\n\n1. Rule-based detectors plus an LLM judge.\n2. PII masking before any LLM call.\n3. Root-cause attribution across 7 layers.\n4. HDBSCAN clustering of recurring failures.",
        image: null,
        video_url: null,
        mobile_video_url: null
      },
      {
        section_title: "Radar-AI",
        subtitle: "Release Quality Checks",
        tech: "Next.js 16 · LangGraph · Selenium · Newman",
        live_url: "https://github.com/rahul-1909/Radar-AI",
        repo_url: "https://github.com/rahul-1909/Radar-AI",
        body: "Point it at a web app and it crawls, tests and returns an approve or block verdict for a release.\n\nHIGHLIGHTS\n\n1. Crawls up to 20 public routes.\n2. Browser checks with Selenium and API checks with Newman.\n3. TLS and security header audit.\n4. Fixed weighted risk score.",
        image: null,
        video_url: null,
        mobile_video_url: null
      },
      {
        section_title: "Explore All Repositories",
        subtitle: "20+ Public Repositories",
        tech: "GitHub · Open Source",
        live_url: "https://github.com/rahul-1909?tab=repositories",
        repo_url: "https://github.com/rahul-1909?tab=repositories",
        body: "All of Rahul Teja's public repositories: RAG and agent systems, a failure simulator, a loan management application and more.\n\nClick anywhere on this card to open GitHub.",
        image: null,
        video_url: null,
        mobile_video_url: null
      }
    ]
  },
  {
    id: "skills",
    title: "Skills",
    date: "Technical Expertise",
    websiteUrl: null,
    thumbnail: "/images/projet01.f4282e02.png",
    sections: [
      {
        section_title: "Languages & Backend",
        body: "Java, Python, SQL, TypeScript, C++, Go, Spring Boot, FastAPI, REST APIs.",
        image: null,
        video_url: null,
        mobile_video_url: null
      },
      {
        section_title: "AI & Data",
        body: "RAG, LangGraph, LangChain, Qdrant, Hugging Face, MySQL, PostgreSQL.",
        image: null,
        video_url: null,
        mobile_video_url: null
      },
      {
        section_title: "Frontend & Tooling",
        body: "Angular, React, Next.js, Tailwind CSS, Docker, Git, GitHub Actions, AWS, Azure.",
        image: null,
        video_url: null,
        mobile_video_url: null
      }
    ]
  },
  {
    id: "certifications",
    title: "Certifications",
    date: "Credentials & Honors",
    websiteUrl: "https://learn.microsoft.com/en-us/users/rahulteja-1992/credentials/351c672de3dd3551",
    thumbnail: "/images/projet01.f4282e02.png",
    sections: [
      {
        section_title: "Microsoft Certified: Machine Learning Operations Engineer Associate",
        subtitle: "Microsoft · AI / ML · Credential 01",
        badge: "Credential 01",
        role: "Microsoft",
        timeline: "2026",
        tech: "MLOps · Azure ML · Model Deployment · CI/CD Pipelines · Monitoring",
        live_url: "https://learn.microsoft.com/en-us/users/rahulteja-1992/credentials/351c672de3dd3551",
        repo_url: "https://learn.microsoft.com/en-us/users/rahulteja-1992/credentials/351c672de3dd3551",
        body: "Validates specialized capabilities in building, operating, and monitoring automated production ML pipelines, feature stores, and scalable model deployment architectures.\n\nVALIDATED CAPABILITIES\n\n1. End-to-end MLOps pipeline automation and lifecycle governance.\n2. Scalable feature store architectures and real-time model serving.\n3. Automated CI/CD integration with Azure Machine Learning workspaces.\n4. Production telemetry, model drift detection, and automated retraining triggers.",
        image: "/certificates/cert_ms_mlops_master.png",
        video_url: null,
        mobile_video_url: null
      },
      {
        section_title: "Microsoft Certified: SQL AI Developer Associate",
        subtitle: "Microsoft · Data & SQL · Credential 02",
        badge: "Credential 02",
        role: "Microsoft",
        timeline: "2026",
        tech: "SQL AI · Vector Search · Data Pipelines · T-SQL · Semantic Indexing",
        live_url: "https://learn.microsoft.com/en-us/users/rahulteja-1992/credentials/b7191aaf49134fc8",
        repo_url: "https://learn.microsoft.com/en-us/users/rahulteja-1992/credentials/b7191aaf49134fc8",
        body: "Demonstrates expertise in architecting intelligent data solutions, semantic search, vector embeddings, query optimization, and AI-augmented SQL databases.\n\nVALIDATED CAPABILITIES\n\n1. Semantic search implementation and dense vector embedding pipelines.\n2. AI-augmented T-SQL query generation, tuning, and indexing strategies.\n3. High-throughput data ingestion, transformation, and storage patterns.\n4. Integration of intelligent LLM reasoning layers with relational data stores.",
        image: "/certificates/cert_ms_sql_ai_master.png",
        video_url: null,
        mobile_video_url: null
      },
      {
        section_title: "Microsoft Certified: Azure Data Fundamentals",
        subtitle: "Microsoft · Cloud · Credential 03",
        badge: "Credential 03",
        role: "Microsoft",
        timeline: "2024",
        tech: "Azure Data · Cosmos DB · Relational SQL · Data Warehousing · ETL / ELT",
        live_url: "https://learn.microsoft.com/en-us/users/rahulteja-1992/credentials/fedb73dcfca7e3e0",
        repo_url: "https://learn.microsoft.com/en-us/users/rahulteja-1992/credentials/fedb73dcfca7e3e0",
        body: "Demonstrates foundational knowledge of core cloud data concepts, relational & non-relational database services, and enterprise analytical workloads on Azure.\n\nVALIDATED CAPABILITIES\n\n1. Relational database architectures and managed SQL instance administration.\n2. Non-relational NoSQL database modeling with Azure Cosmos DB.\n3. Enterprise analytical workloads, modern data warehousing, and lakehouses.\n4. Scalable batch and streaming ETL / ELT data movement pipelines.",
        image: "/certificates/cert_ms_azure_data_master.png",
        video_url: null,
        mobile_video_url: null
      },
      {
        section_title: "Microsoft Certified: Azure AI Fundamentals",
        subtitle: "Microsoft · AI & Cloud · Credential 04",
        badge: "Credential 04",
        role: "Microsoft",
        timeline: "Issued: July 27, 2024",
        tech: "Azure AI · Computer Vision · NLP · Conversational AI · Responsible AI",
        live_url: null,
        repo_url: null,
        body: "Validates foundational knowledge of artificial intelligence, machine learning concepts, and related Microsoft Azure services.\n\nVALIDATED CAPABILITIES\n\n1. Common AI workloads, fundamental machine learning principles, and ethical considerations.\n2. Computer vision workloads and cognitive service APIs on Azure.\n3. Natural Language Processing (NLP) and speech synthesis systems.\n4. Conversational AI architectures and Azure AI Bot Services.",
        image: "/certificates/cert_ms_azure_ai_master.png",
        video_url: null,
        mobile_video_url: null
      },
      {
        section_title: "AWS Certified Cloud Practitioner",
        subtitle: "Amazon Web Services (AWS) · Cloud · Credential 05",
        badge: "Credential 05",
        role: "Amazon Web Services (AWS)",
        timeline: "Issued: August 4, 2024",
        tech: "AWS Cloud · Core Services · IAM & Security · High Availability · Cloud Architecture",
        live_url: "https://aws.amazon.com/verification",
        repo_url: "https://aws.amazon.com/verification",
        body: "Validates overall understanding of AWS Cloud infrastructure, security architecture, core services (EC2, S3, IAM, VPC), and enterprise cloud migration strategies.\n\nVALIDATED CAPABILITIES\n\n1. AWS core compute, storage and networking services.\n2. Zero-trust security paradigms, IAM role policies, and encryption compliance.\n3. Fault-tolerant multi-AZ high availability and disaster recovery patterns.\n4. Well-Architected Framework design principles and cost optimization.",
        image: "/certificates/cert_aws_practitioner_master.png",
        video_url: null,
        mobile_video_url: null
      },
      {
        section_title: "Claude 101",
        subtitle: "Anthropic · LLM & Prompting · Credential 06",
        badge: "Credential 06",
        role: "Anthropic",
        timeline: "2026",
        tech: "Claude · Prompt Engineering · Context Windows · Function Calling · LLM Reasoning",
        live_url: "https://verify.skilljar.com/c/dsermfpyca5o",
        repo_url: "https://verify.skilljar.com/c/dsermfpyca5o",
        body: "Anthropic course covering Claude capabilities, prompt engineering principles, long-context window optimization, and structured output generation.\n\nVALIDATED CAPABILITIES\n\n1. Using Claude for everyday work.\n2. Chain-of-Thought (CoT) and few-shot prompt optimization methodologies.\n3. 200k+ token context window exploitation and needle-in-a-haystack retrieval.\n4. Strict structured JSON output schemas, tool use, and function calling.",
        image: "/certificates/cert_anthropic_claude_101.png",
        video_url: null,
        mobile_video_url: null
      },
      {
        section_title: "AI Fluency: Framework & Foundations",
        subtitle: "Anthropic · LLM & Prompting · Credential 07",
        badge: "Credential 07",
        role: "Anthropic",
        timeline: "Completed",
        tech: "Frontier Models · Agentic Systems · AI Safety · Model Evaluation · Autonomous Workflows",
        live_url: "https://verify.skilljar.com/c/g59ydrrtrryt",
        repo_url: "https://verify.skilljar.com/c/g59ydrrtrryt",
        body: "Introduction to frontier AI models, evaluation frameworks, autonomous agentic workflows, prompt alignment, and ethical AI deployment best practices.\n\nVALIDATED CAPABILITIES\n\n1. Frontier model paradigms, latent capabilities, and architectural limits.\n2. Autonomous agentic systems, tool loops, and human-in-the-loop controls.\n3. Rigorous model evaluation rubrics, benchmark interpretation, and QA.\n4. AI safety guardrails, red-teaming methodologies, and alignment protocols.",
        image: "/certificates/cert_anthropic_ai_fluency.png",
        video_url: null,
        mobile_video_url: null
      }
    ]
  }
];

export const aboutData: AboutData = {
  "intro": [
    "Software engineer and AI developer building RAG pipelines, agent workflows and full-stack applications."
  ],
  "recognitionsTitle": "Milestones:",
  "recognitions": [],
  "final": [
    "Open to full-time software and AI engineering roles."
  ],
  "credits": [
    "Designed and engineered for Rahul Teja."
  ]
};

export const destinations: Destination[] = [
  {
    "id": "jfk",
    "airport_code": "JFK",
    "name": "JFK",
    "photos": [
      {
        "image": "https://images.prismic.io/gabriel-beaugonin/ai71RY1P9HI4UdcW_JFK1.jpg?auto=format,compress",
        "link": {
          "link_type": "Any"
        }
      },
      {
        "image": "https://images.prismic.io/gabriel-beaugonin/ai71PY1P9HI4UdcR_JFK2.jpg?auto=format,compress",
        "link": {
          "link_type": "Any"
        }
      },
      {
        "image": "https://images.prismic.io/gabriel-beaugonin/ai71QY1P9HI4UdcT_JFK3.jpg?auto=format,compress",
        "link": {
          "link_type": "Any"
        }
      },
      {
        "image": "https://images.prismic.io/gabriel-beaugonin/ai71P41P9HI4UdcS_JFK4.jpg?auto=format,compress",
        "link": {
          "link_type": "Any"
        }
      },
      {
        "image": "https://images.prismic.io/gabriel-beaugonin/ai71RI1P9HI4UdcV_JFK5.jpg?auto=format,compress",
        "link": {
          "link_type": "Any"
        }
      },
      {
        "image": "https://images.prismic.io/gabriel-beaugonin/ai71R41P9HI4UdcY_JFK6.jpg?auto=format,compress",
        "link": {
          "link_type": "Any"
        }
      },
      {
        "image": "https://images.prismic.io/gabriel-beaugonin/ai71Ro1P9HI4UdcX_JFK7.jpg?auto=format,compress",
        "link": {
          "link_type": "Any"
        }
      },
      {
        "image": "https://images.prismic.io/gabriel-beaugonin/ai71PI1P9HI4UdcQ_JFK8.jpg?auto=format,compress",
        "link": {
          "link_type": "Any"
        }
      },
      {
        "image": "https://images.prismic.io/gabriel-beaugonin/ai71Qo1P9HI4UdcU_JFK9.jpg?auto=format,compress",
        "link": {
          "link_type": "Any"
        }
      }
    ]
  },
  {
    "id": "pvg",
    "airport_code": "PVG",
    "name": "PVG",
    "photos": [
      {
        "image": "https://images.prismic.io/gabriel-beaugonin/ai71Zo1P9HI4Udcj_PVG1.jpg?auto=format,compress",
        "link": {
          "link_type": "Any"
        }
      },
      {
        "image": "https://images.prismic.io/gabriel-beaugonin/ai71YY1P9HI4Udce_PVG2.jpg?auto=format,compress",
        "link": {
          "link_type": "Any"
        }
      },
      {
        "image": "https://images.prismic.io/gabriel-beaugonin/ai71W41P9HI4Udcb_PVG3.jpg?auto=format,compress",
        "link": {
          "link_type": "Any"
        }
      },
      {
        "image": "https://images.prismic.io/gabriel-beaugonin/ai71XY1P9HI4Udcc_PVG4.jpg?auto=format,compress",
        "link": {
          "link_type": "Any"
        }
      },
      {
        "image": "https://images.prismic.io/gabriel-beaugonin/ai71Yo1P9HI4Udcf_PVG5.jpg?auto=format,compress",
        "link": {
          "link_type": "Any"
        }
      },
      {
        "image": "https://images.prismic.io/gabriel-beaugonin/ai71Y41P9HI4Udcg_PVG6.jpg?auto=format,compress",
        "link": {
          "link_type": "Any"
        }
      },
      {
        "image": "https://images.prismic.io/gabriel-beaugonin/ai71X41P9HI4Udcd_PVG7.jpg?auto=format,compress",
        "link": {
          "link_type": "Any"
        }
      },
      {
        "image": "https://images.prismic.io/gabriel-beaugonin/ai71ZY1P9HI4Udci_PVG8.jpg?auto=format,compress",
        "link": {
          "link_type": "Any"
        }
      },
      {
        "image": "https://images.prismic.io/gabriel-beaugonin/ai71Wo1P9HI4Udca_PVG9.jpg?auto=format,compress",
        "link": {
          "link_type": "Any"
        }
      }
    ]
  },
  {
    "id": "tpe",
    "airport_code": "TPE",
    "name": "TPE",
    "photos": [
      {
        "image": "https://images.prismic.io/gabriel-beaugonin/ai71AI1P9HI4UdcJ_TPE6.jpg?auto=format,compress",
        "link": {
          "link_type": "Any"
        }
      },
      {
        "image": "https://images.prismic.io/gabriel-beaugonin/ai71CI1P9HI4UdcP_TPE7.jpg?auto=format,compress",
        "link": {
          "link_type": "Any"
        }
      },
      {
        "image": "https://images.prismic.io/gabriel-beaugonin/ai71AY1P9HI4UdcK_TPE1.jpg?auto=format,compress",
        "link": {
          "link_type": "Any"
        }
      },
      {
        "image": "https://images.prismic.io/gabriel-beaugonin/ai71B41P9HI4UdcO_TPE5.jpg?auto=format,compress",
        "link": {
          "link_type": "Any"
        }
      },
      {
        "image": "https://images.prismic.io/gabriel-beaugonin/ai70_o1P9HI4UdcI_TPE8.jpg?auto=format,compress",
        "link": {
          "link_type": "Any"
        }
      },
      {
        "image": "https://images.prismic.io/gabriel-beaugonin/ai71BI1P9HI4UdcM_TPE3.jpg?auto=format,compress",
        "link": {
          "link_type": "Any"
        }
      },
      {
        "image": "https://images.prismic.io/gabriel-beaugonin/ai71A41P9HI4UdcL_TPE2.jpg?auto=format,compress",
        "link": {
          "link_type": "Any"
        }
      },
      {
        "image": "https://images.prismic.io/gabriel-beaugonin/ai71Bo1P9HI4UdcN_TPE4.jpg?auto=format,compress",
        "link": {
          "link_type": "Any"
        }
      }
    ]
  },
  {
    "id": "ic",
    "airport_code": "ICN",
    "name": "ICN",
    "photos": [
      {
        "image": "https://images.prismic.io/gabriel-beaugonin/ai7z2Y1P9HI4Udbr_ICN1.jpg?auto=format,compress",
        "link": {
          "link_type": "Any"
        }
      },
      {
        "image": "https://images.prismic.io/gabriel-beaugonin/ai7z2o1P9HI4Udbs_ICN2.jpg?auto=format,compress",
        "link": {
          "link_type": "Any"
        }
      },
      {
        "image": "https://images.prismic.io/gabriel-beaugonin/ai7z141P9HI4Udbq_ICN4.jpg?auto=format,compress",
        "link": {
          "link_type": "Any"
        }
      },
      {
        "image": "https://images.prismic.io/gabriel-beaugonin/ai7z3Y1P9HI4Udbu_ICN5.jpg?auto=format,compress",
        "link": {
          "link_type": "Any"
        }
      },
      {
        "image": "https://images.prismic.io/gabriel-beaugonin/ai7z3o1P9HI4Udbv_ICN6.jpg?auto=format,compress",
        "link": {
          "link_type": "Any"
        }
      },
      {
        "image": "https://images.prismic.io/gabriel-beaugonin/ai7z4I1P9HI4Udbw_ICN7.jpg?auto=format,compress",
        "link": {
          "link_type": "Any"
        }
      }
    ]
  },
  {
    "id": "bkk",
    "airport_code": "BKK",
    "name": "BKK",
    "photos": [
      {
        "image": "https://images.prismic.io/gabriel-beaugonin/ai7zK41P9HI4Uda0_BKK1.jpg?auto=format,compress",
        "link": {
          "link_type": "Any"
        }
      },
      {
        "image": "https://images.prismic.io/gabriel-beaugonin/ai7zKY1P9HI4Udaz_BKK2.jpg?auto=format,compress",
        "link": {
          "link_type": "Any"
        }
      },
      {
        "image": "https://images.prismic.io/gabriel-beaugonin/ai7zI41P9HI4Udaw_BKK3.jpg?auto=format,compress",
        "link": {
          "link_type": "Any"
        }
      },
      {
        "image": "https://images.prismic.io/gabriel-beaugonin/ai7zKI1P9HI4Uday_BKK4.jpg?auto=format,compress",
        "link": {
          "link_type": "Any"
        }
      },
      {
        "image": "https://images.prismic.io/gabriel-beaugonin/ai7zMI1P9HI4Uda3_BKK5.jpg?auto=format,compress",
        "link": {
          "link_type": "Any"
        }
      },
      {
        "image": "https://images.prismic.io/gabriel-beaugonin/ai7zMo1P9HI4Uda4_BKK6.jpg?auto=format,compress",
        "link": {
          "link_type": "Any"
        }
      },
      {
        "image": "https://images.prismic.io/gabriel-beaugonin/ai7zJo1P9HI4Udax_BKK7.jpeg?auto=format,compress",
        "link": {
          "link_type": "Any"
        }
      },
      {
        "image": "https://images.prismic.io/gabriel-beaugonin/ai7zM41P9HI4Uda5_BKK8.jpg?auto=format,compress",
        "link": {
          "link_type": "Any"
        }
      },
      {
        "image": "https://images.prismic.io/gabriel-beaugonin/ai7zLY1P9HI4Uda1_BKK9.jpg?auto=format,compress",
        "link": {
          "link_type": "Any"
        }
      }
    ]
  },
  {
    "id": "yvr",
    "airport_code": "YVR",
    "name": "YVR",
    "photos": [
      {
        "image": "https://images.prismic.io/gabriel-beaugonin/ai70a41P9HI4UdcF_YVR1.jpg?auto=format,compress",
        "link": {
          "link_type": "Any"
        }
      },
      {
        "image": "https://images.prismic.io/gabriel-beaugonin/ai70ZY1P9HI4UdcE_YVR2.jpg?auto=format,compress",
        "link": {
          "link_type": "Any"
        }
      },
      {
        "image": "https://images.prismic.io/gabriel-beaugonin/ai70Yo1P9HI4UdcD_YVR3.jpg?auto=format,compress",
        "link": {
          "link_type": "Any"
        }
      },
      {
        "image": "https://images.prismic.io/gabriel-beaugonin/ai70X41P9HI4UdcC_YVR4.jpg?auto=format,compress",
        "link": {
          "link_type": "Any"
        }
      },
      {
        "image": "https://images.prismic.io/gabriel-beaugonin/ai70XI1P9HI4UdcB_YVR5.jpg?auto=format,compress",
        "link": {
          "link_type": "Any"
        }
      },
      {
        "image": "https://images.prismic.io/gabriel-beaugonin/ai70WY1P9HI4UdcA_YVR6.jpg?auto=format,compress",
        "link": {
          "link_type": "Any"
        }
      },
      {
        "image": "https://images.prismic.io/gabriel-beaugonin/ai70V41P9HI4Udb__YVR7.jpg?auto=format,compress",
        "link": {
          "link_type": "Any"
        }
      },
      {
        "image": "https://images.prismic.io/gabriel-beaugonin/ai70VI1P9HI4Udb-_YVR8.jpg?auto=format,compress",
        "link": {
          "link_type": "Any"
        }
      },
      {
        "image": "https://images.prismic.io/gabriel-beaugonin/ai70Uo1P9HI4Udb9_YVR9.jpg?auto=format,compress",
        "link": {
          "link_type": "Any"
        }
      }
    ]
  },
  {
    "id": "nrt",
    "airport_code": "NRT",
    "name": "NRT",
    "photos": [
      {
        "image": "https://images.prismic.io/gabriel-beaugonin/ai70II1P9HI4Udb5_NRT4.jpg?auto=format,compress",
        "link": {
          "link_type": "Any"
        }
      },
      {
        "image": "https://images.prismic.io/gabriel-beaugonin/ai70HY1P9HI4Udb2_NRT9.jpg?auto=format,compress",
        "link": {
          "link_type": "Any"
        }
      },
      {
        "image": "https://images.prismic.io/gabriel-beaugonin/ai70JI1P9HI4Udb8_NRT5.jpg?auto=format,compress",
        "link": {
          "link_type": "Any"
        }
      },
      {
        "image": "https://images.prismic.io/gabriel-beaugonin/ai70I41P9HI4Udb7_NRT6.jpg?auto=format,compress",
        "link": {
          "link_type": "Any"
        }
      },
      {
        "image": "https://images.prismic.io/gabriel-beaugonin/ai70Io1P9HI4Udb6_NRT2.jpg?auto=format,compress",
        "link": {
          "link_type": "Any"
        }
      },
      {
        "image": "https://images.prismic.io/gabriel-beaugonin/ai70H41P9HI4Udb4_NRT3.jpg?auto=format,compress",
        "link": {
          "link_type": "Any"
        }
      },
      {
        "image": "https://images.prismic.io/gabriel-beaugonin/ai70HI1P9HI4Udb1_NRT7.jpg?auto=format,compress",
        "link": {
          "link_type": "Any"
        }
      },
      {
        "image": "https://images.prismic.io/gabriel-beaugonin/ai70Ho1P9HI4Udb3_NRT1.jpg?auto=format,compress",
        "link": {
          "link_type": "Any"
        }
      }
    ]
  },
  {
    "id": "dps",
    "airport_code": "DPS",
    "name": "DPS",
    "photos": [
      {
        "image": "https://images.prismic.io/gabriel-beaugonin/ai7zbo1P9HI4UdbF_DPS3.jpg?auto=format,compress",
        "link": {
          "link_type": "Any"
        }
      },
      {
        "image": "https://images.prismic.io/gabriel-beaugonin/ai7zXY1P9HI4Uda7_DPS5.jpg?auto=format,compress",
        "link": {
          "link_type": "Any"
        }
      },
      {
        "image": "https://images.prismic.io/gabriel-beaugonin/ai7zdY1P9HI4UdbL_DPS7.jpg?auto=format,compress",
        "link": {
          "link_type": "Any"
        }
      },
      {
        "image": "https://images.prismic.io/gabriel-beaugonin/ai7zco1P9HI4UdbJ_DPS2.jpg?auto=format,compress",
        "link": {
          "link_type": "Any"
        }
      },
      {
        "image": "https://images.prismic.io/gabriel-beaugonin/ai7zaI1P9HI4UdbB_DPS6.jpg?auto=format,compress",
        "link": {
          "link_type": "Any"
        }
      },
      {
        "image": "https://images.prismic.io/gabriel-beaugonin/ai7zYI1P9HI4Uda9_DPS8.jpg?auto=format,compress",
        "link": {
          "link_type": "Any"
        }
      },
      {
        "image": "https://images.prismic.io/gabriel-beaugonin/ai7zcI1P9HI4UdbH_DPS1.jpg?auto=format,compress",
        "link": {
          "link_type": "Any"
        }
      },
      {
        "image": "https://images.prismic.io/gabriel-beaugonin/ai7zd41P9HI4UdbN_DPS4.jpg?auto=format,compress",
        "link": {
          "link_type": "Any"
        }
      },
      {
        "image": "https://images.prismic.io/gabriel-beaugonin/ai7zbI1P9HI4UdbD_DPS9.jpg?auto=format,compress",
        "link": {
          "link_type": "Any"
        }
      }
    ]
  }
];
