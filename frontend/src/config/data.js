// =============================================================================
// PORTFOLIO CONFIG
// Edit everything here. No component code needs to change when you update
// your info — just edit these objects/arrays and rebuild.
// =============================================================================

export const personal_details = {
  name: "Arun Meena",
  handle: "@arunmeena",
  title: "Software Engineer - AI",
  tagline: "Building AI agents, RAG systems, and scalable backend workflows that solve real business problems.",
  bio: "Software Engineer specializing in AI/ML, LLM-based agents, RAG systems, and backend development, with experience building production-oriented AI solutions and scalable data processing pipelines. I build full-stack AI applications that automate complex workflows and deliver measurable business value.",
  location: "Bengaluru, India",
  email: "arunmeena.mca@gmail.com",
  avatar: "",
  resumeAvailable: true,
  // Shown as "Core stack" in the Resume section: main skills only.
  coreStack: ["AI Agents", "LLMs", "RAG", "Machine Learning", "Python", "Django", "Node.js", "React.js"],
};

export const social_accounts = [
  {
    id: "github",
    label: "GitHub",
    url: "https://github.com/ArunMeena-MCA",
    icon: "FaGithub",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    url: "https://www.linkedin.com/in/arun-meena-nitk/",
    icon: "FaLinkedin",
  },
  {
    id: "leetcode",
    label: "LeetCode",
    url: "https://leetcode.com/u/Arun_Meena/",
    icon: "SiLeetcode",
  },
];

export const educational_details = [
  {
    id: "edu1",
    degree: "Master of Computer Applications (MCA)",
    institution: "National Institute of Technology Karnataka (NITK), Surathkal",
    duration: "2023 — 2026",
    score: "CGPA: 8.19/10",
    highlight: "AIR 150 in NIMCET",
    description:
      "Postgraduate study at one of India's premier NITs, admitted through NIMCET with an All India Rank of 150. Coursework centred on machine learning and AI, distributed systems, advanced database systems, algorithms, and software engineering. Applied it in hands-on AI and full-stack projects, and completed the final semester as an Engineering Intern at OLA Electric's Battery Innovation Centre, building production data pipelines and computer-vision tools.",
  },
  {
    id: "edu2",
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "School of Computer Science and IT, DAVV, Indore",
    duration: "2020 — 2023",
    score: "CGPA: 7.29/10",
    highlight: "",
    description:
      "Undergraduate degree that built the core of computer science: programming in C, C++ and Java, data structures and algorithms, object-oriented design, database management systems, operating systems, computer networks, and web development. Started competitive programming here and built academic projects that turned these fundamentals into working software.",
  },
];

export const professional = [
  {
    id: "exp1",
    role: "Software Engineer - AI",
    company: "Profinch Solutions",
    duration: "Aug 2026 — Present",
    location: "Bengaluru, India",
    description:
      "Contribute to the AI Cell, delivering LLM-based agents, RAG solutions, and workflow automations for banking and financial services clients and internal products.",
    highlights: [
      "Built TradeEagle, an AI-powered platform that verifies Letter of Credit trade documents against the SWIFT MT700 and 63 UCP 600 / ISBP 821 rules, with every finding linked to evidence on the page.",
      "Built an HR Policy Assistant Agent using RAG with semantic search and agentic tool calling over Microsoft Teams and Zoho People, reducing employee HR query workload.",
      "Developed an MT–MX Translator for banking clients to convert between legacy SWIFT MT and ISO 20022 MX message formats.",
      "Delivered AI products and automation workflows for business-critical internal and client-facing systems.",
    ],
    tech: ["Python", "JAVA", "JavaScript", "TypeScript", "FastAPI", "Next.js", "LangChain", "RAG", "AI Agents", "ChromaDB", "Semantic Search", "LLMs", "Claude", "OpenAI GPT", "Gemini", "OCR", "REST APIs", "Django", "Spring Boot", "React.js", "Node.js", "PostgreSQL", "Celery", "Redis", "Docker", "Kubernetes", "Git", "GitHub", "CI/CD"],
  },
  {
    id: "exp2",
    role: "Engineering Intern - Battery Innovation Centre",
    company: "OLA Electric",
    duration: "Jan 2026 — Aug 2026",
    location: "Bengaluru, India",
    description:
      "Built data automation pipelines and AI-integrated applications for battery research workflows, reducing manual effort and time across lab operations.",
    highlights: [
      "Built data automation pipelines for lab data extraction, preprocessing, and visualization, cutting processing time by 75%+ across 10,000+ jobs.",
      "Developed a computer vision defect detection application using YOLO and deep learning to identify defects in lithium-ion cells from CT scans.",
      "Delivered ML and AI-integrated applications with Django and React that automated research workflows.",
    ],
    tech: ["Python", "JavaScript", "Django", "React.js", "Node.js", "YOLO", "Deep Learning", "Machine Learning", "GenAI", "LLMs", "Celery", "Redis", "PostgreSQL", "Data Automation Pipelines", "WebSockets", "Git", "GitHub", "CI/CD"],
  },
];

// -----------------------------------------------------------------------------
// PROJECTS
// Sourced from Arun's resumes and de-duplicated (the same project appeared
// across multiple resume versions in some cases). github/liveLink are left
// blank where no confirmed URL was available in the resumes — add real links
// any time; the Live Demo / View Code buttons appear automatically once a
// non-empty URL is set.
// -----------------------------------------------------------------------------
export const projects = [
  {
    id: "proj-tradeeagle",
    title: "TradeEagle — AI-Powered Trade Document Verification Platform",
    builtAt: "Profinch Solutions",
    thumbnail: "/projects/tradeeagle/landing.jpg",
    shortDescription:
      "Multi-bank platform that uses AI to examine Letter of Credit documents against the SWIFT MT700 and a 63-rule UCP 600 / ISBP 821 engine, with every finding linked to evidence on the page.",
    fullDescription:
      "Multi-bank platform that automates Letter of Credit (LC) document examination for banks. It uses AI to read, classify and extract data from trade documents (invoices, bills of lading, insurance, certificates of origin), then checks them against the SWIFT MT700 LC and a 63-rule engine based on UCP 600 / ISBP 821. Examiners review only the flagged discrepancies, each linked to highlighted evidence on the document.",
    highlights: [
      "Built an end-to-end AI verification pipeline (upload → OCR → classification → extraction → rule checks → examiner review), designed to cut manual document-checking effort by an estimated ~70–80% (from 1–2 hours to about 15–20 minutes per LC set, in line with similar AI trade-finance tools).",
      "Implemented a 63-rule engine (UCP 600 / ISBP 821) that checks values within each document, compares documents with each other and treats the MT700 LC as the source of truth. It targets the 60–70% of LC presentations that the industry reports are rejected for discrepancies on first submission.",
      "Built a vendor-neutral AI layer supporting Claude, OpenAI and Gemini. It starts with a low-cost model and re-reads only poorly read documents with a stronger one, at about $0.005 per page, a fraction of the cost of an examiner's time.",
      "Added evidence grounding: every extracted value is matched to its location on the PDF page, so examiners can click a finding and see the source text highlighted. This reduces AI-invented values and supports audit-ready decisions.",
      "Built an admin AI-configuration module where each bank chooses its AI vendor and model and stores its own API keys, encrypted with AES-256-GCM. Changes take effect without redeploying.",
      "Engineered bank-grade security: OIDC single sign-on with role-based access, each bank's data kept separate by Postgres row-level security, encryption at rest, a tamper-evident hash-chained audit log, sanctions screening, document-authenticity checks and per-call AI cost tracking.",
      "Set up CI/CD with about 412 automated tests, lint and type checks, a test run against real Postgres, dependency auditing, Docker images and Helm deployment to Kubernetes.",
    ],
    architecture:
      "A Next.js web app talks to a FastAPI service, and Celery workers run the processing pipeline. All AI calls go through one gateway that handles model routing, fallback, retries and cost tracking, with PostgreSQL for each bank's separate data and the audit trail.",
    tech: [
      "Python",
      "FastAPI",
      "Next.js 15",
      "React",
      "TypeScript",
      "PostgreSQL",
      "Celery",
      "Redis",
      "Docker",
      "Anthropic Claude",
      "OCR",
    ],
    github: "",
    liveLink: "",
    images: [
      "/projects/tradeeagle/landing.jpg",
      "/projects/tradeeagle/login.jpg",
      "/projects/tradeeagle/dashboard.jpg",
      "/projects/tradeeagle/document-review.jpg",
      "/projects/tradeeagle/evidence-viewer.jpg",
    ],
  },
  {
    id: "proj1",
    title: "HR Assistant Agent",
    builtAt: "Profinch Solutions",
    thumbnail: "/projects/HRAssistant.svg",
    shortDescription:
      "AI-powered HR support system using RAG and agentic tool calling over internal employee systems.",
    fullDescription:
      "Built an AI-powered HR assistant using Retrieval-Augmented Generation (RAG) with LangChain, storing organizational HR documents as vector embeddings in ChromaDB for semantic retrieval. The solution uses Cohere Command A for grounded reasoning over retrieved context and integrates agentic tool calling with Microsoft Teams and Zoho People to support conversational access to HR information and employee services.",
    tech: ["Python", "LangChain", "ChromaDB", "RAG", "AI Agents", "Cohere"],
    github: "",
    liveLink: "",
    images: ["/projects/HRAssistant.svg"],
  },
  {
    id: "proj2",
    title: "MT <-> MX Converter",
    builtAt: "Profinch Solutions",
    thumbnail: "/projects/MTMX.svg",
    shortDescription:
      "AI-enabled translation layer that converts between SWIFT MT messages and ISO 20022 MX format in both directions, with validation and status tracking.",
    fullDescription:
      "MT <-> MX Converter is a banking integration layer that reads MT message text files from Oracle FlexCube, applies YAML-defined MT-to-MX and MX-to-MT mapping rules, and passes the input to an LLM API for translation. The application uses YAML-driven business mapping definitions based on SWIFT standards and converts legacy MT messages into MX XML, then validates the result using YAML-defined validation rules over the generated XML before storing the final output into the FlexCube destination folder and updating the transaction status on the frontend dashboard. This project bridges legacy financial messaging with modern ISO 20022 ecosystems using LLMs, structured mapping definitions, and validation workflows.",
    tech: ["Python", "LLM APIs", "YAML", "Oracle FlexCube", "XML", "Validation Rules", "SWIFT Standards"],
    github: "",
    liveLink: "",
    images: ["/projects/MTMX.svg"],
  },
  {
    id: "proj3",
    title: "Cell Defect Detection — CT Scan Defect Analysis System",
    builtAt: "OLA Electric",
    thumbnail: "/projects/CDD.svg",
    shortDescription: "YOLO-based defect detection pipeline for lithium-ion cell CT scans.",
    fullDescription:
      "Built an automated CT scan video analysis pipeline that extracts frames and uses custom YOLO models trained on 2,000+ defect images with synthetic data augmentation, achieving 87–92% mAP. The system filters defects by inspection-zone intersection to reduce false positives and uses a WebSocket-based streaming layer to surface unique detections in real time, backed by a React interface and Django API for visualization and per-frame analysis.",
    tech: ["Python", "Django", "React.js", "YOLO", "WebSockets", "Computer Vision"],
    github: "",
    liveLink: "",
    images: ["/projects/CDD.svg"],
  },
  {
    id: "proj4",
    title: "Cell Test Pipeline — Lab Data Processing & Monitoring System",
    builtAt: "OLA Electric",
    thumbnail: "/projects/CTP_1.png",
    shortDescription: "Scalable lab data pipeline for automated ingestion, processing, and job monitoring.",
    fullDescription:
      "Built an automated lab data pipeline that scans Google Drive mounted via rclone, matches directories using regex, and extracts multi-job testing data from Excel files for lithium-ion cell testing teams. The system uses eight job-specific processors to parse raw test data, calculate key parameters, and store plot-ready datasets as Parquet files, while Celery workers and Redis queues parallelize execution across 10,000+ jobs and reduce processing time by 75%+. A React dashboard provides real-time metrics and status monitoring for different job types.",
    tech: ["Django", "Celery", "Redis", "React.js", "Python", "Parquet"],
    github: "",
    liveLink: "",
    images: ["/projects/CTP_1.png", "/projects/CTP_2.png", "/projects/CTP_3.png", "/projects/CTP_4.png", "/projects/CTP_5.png"],
  },
  {
    id: "proj5",
    title: "Patent Scope Analyzer",
    builtAt: "OLA Electric",
    thumbnail: "/projects/patent-analyzer.svg",
    shortDescription:
      "Multi-agent system that analyzes R&D reports and assesses patentability against existing filings.",
    fullDescription:
      "A multi-agent system, built as a prototype during the internship, that analyzes R&D reports to assess patentability scope — identifying novel, already-filed, and improvement-ready candidates. A summarization agent condenses lengthy R&D reports before downstream analysis, backed by a structured prior-art dataset scraped and cleaned from four major patent databases including USPTO and Lens. The design adds a vector-embedding similarity search to retrieve relevant prior art as context, feeding a final LLM agent that synthesizes the report summary, extracted patentable elements, and similar patents into a patentability readiness score.",
    tech: ["Python", "LangChain", "LLM Agents", "Vector Embeddings", "NLP"],
    github: "",
    liveLink: "",
    images: ["/projects/patent-analyzer.svg"],
  },
  {
    id: "proj6",
    title: "Coating Parameter Optimization using Machine Learning",
    builtAt: "OLA Electric",
    thumbnail: "/projects/coating-optimization.svg",
    shortDescription: "ML system that predicts optimal electrode-coating parameters to cut material wastage.",
    fullDescription:
      "A machine-learning optimization system that predicts optimal pump speed and gap height for electrode coating from slurry properties and target mass loading. Random Forest and XGBoost regression models were trained and compared, with XGBoost selected for its superior predictive accuracy and generalization. Pairing the trained model with Differential Evolution optimization minimized operator trial iterations, achieving nearly a 3x reduction in electrode wastage and meaningfully improving coating process efficiency.",
    tech: ["Python", "Scikit-learn", "XGBoost", "Random Forest"],
    github: "",
    liveLink: "",
    images: ["/projects/coating-optimization.svg"],
  },
  {
    id: "proj7",
    title: "EduVerse — Full-Stack Digital Learning Platform",
    builtAt: "Personal Project",
    thumbnail: "/projects/EduVerse_1.png",
    shortDescription: "MERN-stack platform for structured video lectures with secure uploads and student discussions.",
    fullDescription:
      "A digital learning platform built around structured video lectures — supporting secure uploads, student discussions and subscriptions, and an ad-free, distraction-free viewing experience. The backend is a modular Express.js + MongoDB service with REST APIs, Mongoose models, Multer for video metadata handling, and JWT + Bcrypt authentication. The frontend is a responsive React/Redux app styled with Tailwind CSS for seamless state management across devices.",
    tech: ["React.js", "Redux", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "JWT"],
    github: "https://github.com/ArunMeena-MCA/EduVerse",
    liveLink: "https://eduverse-learn.vercel.app/",
    images: ["/projects/EduVerse_1.png", "/projects/EduVerse_2.png", "/projects/EduVerse_3.png", "/projects/EduVerse_4.png", "/projects/EduVerse_5.png", "/projects/EduVerse_6.png", "/projects/EduVerse_7.png"],
  },
  {
    id: "proj8",
    title: "Campus Trade",
    builtAt: "Personal Project",
    thumbnail: "/projects/CampusTrade_1.png",
    shortDescription: "MERN platform for students to buy, sell, and exchange items on campus.",
    fullDescription:
      "A full-stack web platform for buying, selling, and exchanging used goods within a college campus. Features secure authentication for registration and login with personalized profiles and transaction history, real-time messaging between buyers and sellers, and search/filter by category, title, and description — all backed by REST APIs built with Node.js, Express.js, and MongoDB/Mongoose.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
    github: "https://github.com/ArunMeena-MCA/Campus-Trade",
    liveLink: "https://campustrade-frontend.onrender.com/",
    images: ["/projects/CampusTrade_1.png", "/projects/CampusTrade_2.png", "/projects/CampusTrade_3.png", "/projects/CampusTrade_4.png", "/projects/CampusTrade_5.png", "/projects/CampusTrade_6.png"],
  },
  {
    id: "proj9",
    title: "Duplicate Question Detector",
    builtAt: "Personal Project",
    thumbnail: "/projects/duplicate-question-detector.svg",
    shortDescription: "NLP system that detects duplicate question pairs using engineered similarity features.",
    fullDescription:
      "An NLP-based duplicate-question detection system built on the Quora Question Pairs dataset. Engineered 20+ linguistic and semantic features — token overlap, fuzzy string matching, longest common substring, and bag-of-words — to capture question-pair similarity, then trained and tuned Random Forest, XGBoost, and Logistic Regression models with RandomizedSearchCV, reaching 79% accuracy on unseen question pairs, with a reusable data-processing and model-training pipeline.",
    tech: ["Python", "Scikit-learn", "XGBoost", "NLP"],
    github: "https://github.com/ArunMeena-MCA/Duplicate-Question-Detector",
    liveLink: "",
    images: ["/projects/duplicate-question-detector.svg"],
  },
];

export const leetcode_manual_stats = {
  // Shown only when the live LeetCode fetch fails. Leave the "total" fields at 0
  // unless you fill in LeetCode's real question counts: with 0, each bar shows
  // that difficulty's share of the problems you solved.
  totalSolved: 535,
  totalQuestions: 0,
  ranking: null,
  easy: { solved: 213, total: 0 },
  medium: { solved: 289, total: 0 },
  hard: { solved: 33, total: 0 },
};

export const gfg_profile_url = "https://www.geeksforgeeks.org/profile/arunmee7ucl?tab=activity";

export const gfg_manual_stats = {
  totalSolved: 155,
  codingScore: 504,
  // instituteRank: 488,
  // school: 0,
  basic: 17,
  easy: 45,
  medium: 74,
  hard: 19,
};
